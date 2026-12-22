#!/usr/bin/env node
/**
 * Baseline guard: a change in docs/ or blog/ needs a new history row in
 * DOCS_BASELINE.md. The rules live in that file.
 *
 *   node scripts/check-baseline.mjs                             working tree vs origin/main
 *   node scripts/check-baseline.mjs --base <ref> --head <ref>   two commits (CI)
 *   node scripts/check-baseline.mjs --pre-push                  reads git's pre-push stdin
 *
 * Node built-ins only, so CI can run it without `npm ci`.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const BASELINE_FILE = "DOCS_BASELINE.md";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIRS = { docs: "docs/", news: "blog/" };
const KINDS = Object.keys(DIRS);
const REPOS = ["frnd-web", "frnd-api-php", "frnd-ai-services"];
const MAIN_REF = "refs/heads/main";

function git(args, cwd = ROOT) {
  const r = spawnSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return { ok: r.status === 0, out: (r.stdout || "").trimEnd(), err: (r.stderr || "").trim() };
}

const cellsOf = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Parse the SHA table and the history table. */
export function parseBaseline(text) {
  const repos = {};
  const rows = [];
  const errors = [];
  for (const line of (text || "").split(/\r?\n/)) {
    if (!line.trim().startsWith("|")) continue;
    const cells = cellsOf(line);
    const name = cells[0].replace(/`/g, "");
    if (REPOS.includes(name)) {
      const sha = (cell) => (cell || "").match(/`([0-9a-f]{40})`/)?.[1];
      const entry = { branch: (cells[1] || "").replace(/`/g, ""), docs: sha(cells[2]), news: sha(cells[3]) };
      if (repos[name]) errors.push(`${name}: baris repo ganda.`);
      if (!/^origin\/\S+$/.test(entry.branch)) errors.push(`${name}: branch harus berbentuk \`origin/<branch>\`.`);
      for (const kind of KINDS) {
        if (!entry[kind]) errors.push(`${name}: kolom ${kind} harus berisi SHA penuh 40 karakter dalam backtick.`);
      }
      repos[name] = entry;
    } else if (/^\d/.test(name)) {
      const [date, kind, result, ...rest] = cells;
      const detail = rest.join("|").trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) errors.push(`Riwayat "${date}": tanggal harus YYYY-MM-DD.`);
      if (!KINDS.includes(kind)) errors.push(`Riwayat ${date}: jenis harus docs atau news.`);
      if (!["maju", "tetap"].includes(result)) errors.push(`Riwayat ${date}: hasil harus maju atau tetap.`);
      if (!/[a-z0-9]/i.test(detail)) errors.push(`Riwayat ${date} ${kind}: rentang / alasan wajib diisi.`);
      rows.push({ date, kind, result, detail });
    }
  }
  for (const name of REPOS) if (!repos[name]) errors.push(`${name}: baris repo tidak ditemukan.`);
  return { repos, rows, errors };
}

/** Rows in `now` that are not in `before`, counting duplicates. */
function newRows(before, now) {
  const left = before.map((r) => JSON.stringify(r));
  return now.filter((r) => {
    const i = left.indexOf(JSON.stringify(r));
    if (i === -1) return true;
    left.splice(i, 1);
    return false;
  });
}

/** Sibling repos sit next to the main checkout, also when run from a worktree. */
function siblingDir(repo) {
  const common = git(["rev-parse", "--path-format=absolute", "--git-common-dir"]).out;
  const dir = path.join(path.dirname(path.dirname(common)), repo);
  return fs.existsSync(path.join(dir, ".git")) ? dir : null;
}

/**
 * Compare `base` with `head` (a commit, or null for the working tree).
 * `missing` lists the kinds that changed without a history row.
 */
export function checkBaseline({ base = "origin/main", head = null } = {}) {
  const errors = [];
  const notes = [];
  const missing = [];
  const done = () => ({ errors, notes, missing });

  const mergeBase = git(["merge-base", base, head || "HEAD"]);
  if (!mergeBase.ok) {
    errors.push(`Tidak bisa membandingkan dengan ${base}. Jalankan \`git fetch origin\` lalu ulangi. ${mergeBase.err}`);
    return done();
  }
  const from = mergeBase.out;

  const diff = git(["diff", "--name-only", "--no-renames", from, ...(head ? [head] : []), "--", ...Object.values(DIRS)]);
  const untracked = head ? { ok: true, out: "" } : git(["ls-files", "-o", "--exclude-standard", "--", ...Object.values(DIRS)]);
  if (!diff.ok || !untracked.ok) {
    errors.push(`git gagal membaca perubahan. ${diff.err || untracked.err}`);
    return done();
  }
  const files = `${diff.out}\n${untracked.out}`.split("\n").filter(Boolean);

  const file = path.join(ROOT, BASELINE_FILE);
  const current = head
    ? git(["show", `${head}:${BASELINE_FILE}`])
    : { ok: fs.existsSync(file), out: fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "" };
  const previous = git(["show", `${from}:${BASELINE_FILE}`]);
  if (!current.ok) {
    // A branch older than the guard, with no content change, has nothing to record.
    if (files.length || previous.ok) errors.push(`${BASELINE_FILE} tidak ada. Merge origin/main ke branch ini dulu.`);
    return done();
  }

  const now = parseBaseline(current.out);
  const before = parseBaseline(previous.ok ? previous.out : "");
  errors.push(...now.errors);
  const added = newRows(before.rows, now.rows);

  for (const kind of KINDS) {
    const rows = added.filter((r) => r.kind === kind);
    if (!rows.length && files.some((f) => f.startsWith(DIRS[kind]))) {
      missing.push(kind);
      errors.push(`${DIRS[kind]} berubah, tetapi belum ada baris riwayat "${kind}" baru di ${BASELINE_FILE}.`);
    }
    if (!previous.ok) continue;

    const moved = REPOS.filter((r) => before.repos[r]?.[kind] && now.repos[r]?.[kind] && before.repos[r][kind] !== now.repos[r][kind]);
    const advances = rows.filter((r) => r.result === "maju");
    if (advances.length && !moved.length) errors.push(`Riwayat ${kind} "maju", tetapi tidak ada SHA ${kind} yang berubah.`);
    for (const repo of moved) {
      const sha = now.repos[repo][kind];
      if (!advances.some((r) => r.detail.includes(sha.slice(0, 9)))) {
        errors.push(`${repo}: SHA ${kind} berubah, tetapi tidak ada baris "maju" yang menyebut ${sha.slice(0, 10)}.`);
      }
    }
  }

  // SHA checks need the source repos, which CI does not have.
  for (const repo of REPOS) {
    const entry = now.repos[repo];
    if (!entry) continue;
    const changed = KINDS.filter((k) => entry[k] && entry[k] !== before.repos[repo]?.[k]);
    if (!changed.length) continue;
    const dir = siblingDir(repo);
    if (!dir) {
      notes.push(`${repo}: repo tidak ada di samping repo ini, SHA tidak diperiksa.`);
      continue;
    }
    for (const kind of changed) {
      const sha = entry[kind];
      const old = before.repos[repo]?.[kind];
      if (!git(["merge-base", "--is-ancestor", sha, entry.branch], dir).ok) {
        errors.push(`${repo}: ${sha.slice(0, 10)} (${kind}) tidak ada di ${entry.branch}. Fetch repo itu, atau perbaiki SHA.`);
      } else if (old && !git(["merge-base", "--is-ancestor", old, sha], dir).ok) {
        errors.push(`${repo}: SHA ${kind} mundur atau pindah jalur (${old.slice(0, 10)} ke ${sha.slice(0, 10)}).`);
      }
    }
  }
  return done();
}

/** Print the result. Returns true when the check passed. */
export function report({ errors, notes, missing }) {
  for (const n of notes) console.log(`BASELINE catatan: ${n}`);
  for (const e of errors) console.error(`BASELINE ERROR: ${e}`);
  if (missing.length) {
    const today = new Date().toLocaleDateString("sv");
    console.error(`\nTambahkan di akhir ${BASELINE_FILE}, misalnya untuk kerja sebagian:`);
    for (const kind of missing) console.error(`| ${today} | ${kind} | tetap | <alasan, misalnya: hanya fitur X> |`);
    console.error('Pakai "maju" hanya kalau seluruh rentang commit sudah diperiksa.');
  }
  console.log(`BASELINE: ${errors.length ? "GAGAL" : "ok"}`);
  return errors.length === 0;
}

function prePush() {
  let ok = true;
  for (const line of fs.readFileSync(0, "utf8").split("\n").filter(Boolean)) {
    const [, localSha, remoteRef, remoteSha] = line.split(" ");
    if (/^0+$/.test(localSha) || !remoteRef.startsWith("refs/heads/")) continue; // deletes and tags
    const known = !/^0+$/.test(remoteSha) && git(["cat-file", "-e", `${remoteSha}^{commit}`]).ok;
    const base = remoteRef === MAIN_REF && known ? remoteSha : "origin/main";
    if (!report(checkBaseline({ base, head: localSha }))) ok = false;
  }
  return ok;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const ok = args.includes("--pre-push") ? prePush() : report(checkBaseline({ base: opt("--base"), head: opt("--head") }));
  process.exit(ok ? 0 : 1);
}
