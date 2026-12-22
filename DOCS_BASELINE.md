# Docs Baseline

Titik mulai membaca commit di repo sumber saat memperbarui `docs/` atau `blog/`. Commit setelah SHA di bawah belum diperiksa untuk kolom itu.

| Repo | Branch | Docs sampai | News sampai |
|---|---|---|---|
| `frnd-web` | `origin/production` | `7ff97996e343f90512a267b7ce0cd528fc3ad69d` (2026-12-21) | `7ff97996e343f90512a267b7ce0cd528fc3ad69d` (2026-12-21) |
| `frnd-api-php` | `origin/production` | `714f6f606a2c5682640c20488de02f7be16d1d25` (2026-12-21) | `714f6f606a2c5682640c20488de02f7be16d1d25` (2026-12-21) |
| `frnd-ai-services` | `origin/frndos-main` | `fac36c5779475b5d1fff481240bde94852396f87` (2026-12-21) | `fac36c5779475b5d1fff481240bde94852396f87` (2026-12-21) |

## Mulai kerja

1. Fetch branch di tabel, lalu catat SHA ujungnya. SHA ini yang nanti menjadi baseline baru.
2. Baca rentangnya. Pakai kolom **Docs** untuk `docs/`, kolom **News** untuk `blog/`:

   ```bash
   git -C ../frnd-web fetch -q origin production
   git -C ../frnd-web rev-parse origin/production
   git -C ../frnd-web log --no-merges --format='%h %cs %s' <baseline>..<SHA ujung>
   ```

3. Kalau baseline bukan ancestor branch (`git merge-base --is-ancestor <baseline> <branch>` gagal), berhenti dan lapor. Jangan menebak titik mulai.

## Selesai kerja

Setiap perubahan `docs/` atau `blog/` wajib menambah satu baris di akhir tabel Riwayat. Jenis `docs` untuk `docs/`, `news` untuk `blog/`.

- **`maju`**: seluruh commit user-facing dalam rentang sudah ditulis, atau dilewati dengan alasan di `DOCS_TODO.md`. Ganti SHA kolom itu dengan SHA yang dicatat di awal, bukan ujung branch terbaru. Isi baris dengan `<repo> <lama>..<baru>` untuk setiap repo yang maju. Hanya repo yang selesai diperiksa yang boleh maju.
- **`tetap`**: kerja satu fitur, sebagian release note, atau perbaikan kecil. SHA tidak berubah. Isi baris dengan alasannya.
- Rentang yang diperiksa tanpa ada yang perlu ditulis tetap dicatat sebagai `maju`.
- Fitur di balik flag yang belum menyala dicatat di `DOCS_TODO.md`, karena flag bisa menyala tanpa commit baru.

Jangan memilih `maju` hanya supaya pengecekan lolos: commit yang belum dibaca akan terlewat. Baris `tetap` juga lolos.

`scripts/check-baseline.mjs` memaksa pencatatan ini lewat `verify.mjs`, hook `pre-push`, dan CI di pull request. Script tidak bisa menilai apakah commit benar-benar sudah dibaca.

## Asal nilai awal

Nilai awal adalah titik mulai, bukan bukti bahwa semua commit sebelumnya sudah terdokumentasi.

- **`frnd-web` dan `frnd-api-php`**: SHA yang tercatat dibaca saat docs akhir Desember 2026 ditulis. Kolom News disamakan karena post Desember terbit di hari yang sama.
- **`frnd-ai-services`**: perkiraan. Sesi itu membaca `development`. `frndos-main` menerima merge rilis, tetapi belum terkonfirmasi sebagai branch deploy production.

## Riwayat

| Tanggal | Jenis | Hasil | Rentang / alasan |
|---|---|---|---|
| 2026-12-22 | docs | tetap | Hanya menambah className ikon pada _category_.json; tidak ada konten dan tidak ada commit sumber yang dibaca. |
| 2026-12-22 | docs | tetap | hanya memindahkan kategori Growth ke bawah Publish di sidebar; tidak ada konten dan tidak ada commit sumber yang dibaca |
| 2026-12-22 | docs | tetap | mengubah position kategori Growth menjadi 7.6 (di bawah Publish); tidak ada konten dan tidak ada commit sumber yang dibaca |
