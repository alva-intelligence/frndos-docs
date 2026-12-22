---
version: v3
name: frndOS Help Center (frndUI v3)
description: Help Center skin for Docusaurus 3.3.2, translated from the frndUI v3 library to plain CSS.
sources:
  doop-canvas: cCjT3ep0oK
  doop-library: xx0jybmRzy
  app-rules: frnd-web/DESIGN.md, section "frndUI v3: read this first"
themes:
  daylight: ':root, html[data-theme="light"]'
  midnight: 'html[data-theme="dark"]'
---

# frndOS Help Center design guide

The Help Center is a Docusaurus skin, not a copy of frnd-web. It uses no Tailwind and no Base UI, and it imports no frnd-web component. frndUI v3 is expressed as CSS custom properties and rules on top of Docusaurus markup.

## Source of truth

1. Doop canvas `cCjT3ep0oK` (all frames are Draft) and Doop Library `xx0jybmRzy` (147 tokens). When code and a frame disagree, the frame wins.
2. If no frame answers the question, `frnd-web/DESIGN.md` section "frndUI v3: read this first" applies.
3. `src/css/tokens.css` is the only place that holds token values. Do not copy values into `custom.css`; read the property.

Frames used by the implementation plan (Daylight / Midnight where both exist):

| Surface | Frame IDs |
| --- | --- |
| Article, desktop | `VklQQGYYph` / `39J5dsF7Qx` |
| What's New list | `4AyR7prlpw` / `VCLQw2eh_r` |
| One news post | `ve2VMHr9jd` / `oigpdtINcu` |
| Search dropdown | `NAeLoV_bdy` / `mK3DjWX4hK` |
| Search, no result | `dG3eszTC8-` / `L5_tWhdmqC` |
| `/search` with results | `hTduhOsZNo` / `7N4k0ex4F7` |
| `/search` empty | `3vfqQoGM3w` / `HK4FtKoCDg` |
| Mobile article, 390px | `0SW5aTPz4d` / `22-nG0UH7d` |
| Mobile drawer | `4BYFCQwVwn` / `XZF6GyKlLq` |
| Mobile What's New | `DFG1n3Hwo3` / `45yqSFEQ78` |
| Mobile search dropdown (Daylight only) | `0RFDLSdH79` |
| Mobile `/search` (Daylight only) | `DegO3DcJ15` |

The implementation used Library tokens and plan geometry. Direct visual comparison against these frames is still pending.

## Themes

`colorMode.defaultMode` is `"light"` and `respectPrefersColorScheme` is `false`. A first visit is always Daylight, even with a dark OS. `data-theme="light"` is Daylight and `data-theme="dark"` is Midnight. The choice persists in `localStorage` under the Docusaurus key `theme`.

The Infima variables (`--ifm-*`) are mapped from the v3 tokens in one block at the top of `custom.css`. Component rules read tokens and need no per-theme branch.

## Tokens

Values are copied from Library `xx0jybmRzy`. Names are the semantic ones used in CSS.

| Token | Daylight | Midnight |
| --- | --- | --- |
| `--background-shell` | `#F4F6FB` | `#111111` |
| `--background-default` | `#FFFFFF` | `#161616` |
| `--background-sunken` | `#ECEFF5` | `#0E0E0E` |
| `--background-floating` | `#FFFFFF` | `#262626` |
| `--text-primary` | `#0B0B0F` | `#FAFAFA` |
| `--text-secondary` | `#5B6070` | `#B4B4B4` |
| `--text-tertiary` | `#666B79` | `#919191` |
| `--stroke-subtle` | `#E6E8EE` | `rgba(255,255,255,0.06)` |
| `--stroke-default` | `#E3E6EE` | `rgba(255,255,255,0.09)` |
| `--stroke-strong` | `#C9CDD7` | `rgba(255,255,255,0.16)` |
| `--primary-500` | `#0A6CFF` | `#0A6CFF` |
| `--stroke-focus` | `#0A6CFF` | `#1E8BFF` |
| `--shadow-floating` | `0 16px 32px rgb(0 0 0 / 0.12)` | `0 16px 32px rgb(0 0 0 / 0.6)` |

Also defined: status tokens (`--text-positive`, `--text-negative`, `--text-warning` and their `--background-*-subtle`), `--background-overlay`, `--text-on-solid`, radii `--radius-4/6/8/12/16/20/full`, motion `--motion-fast` (150ms), `--motion-slow` (220ms), `--ease-out`.

Contrast, measured with WCAG relative luminance on the token values:

| Text token | Daylight vs default / shell | Midnight vs default / shell |
| --- | --- | --- |
| `--text-primary` | 19.64 / 18.17 | 17.34 / 18.09 |
| `--text-secondary` | 6.27 / 5.79 | 8.73 / 9.11 |
| `--text-tertiary` | 5.32 / 4.92 | 5.74 / 5.99 |

All pairs pass AA (4.5:1).

## Blue is rationed

Blue (`--primary-500`, `--stroke-focus`) appears only on:

- the active topbar tab (2px bottom border),
- the focus ring,
- primary actions.

Everything else that is "active" or "selected" uses ink (`--text-primary`): prose links, the active sidebar row, the active TOC link, and search match highlights. Do not add blue to a new component for emphasis.

Shadows (`--shadow-floating`) appear only on the search dropdown, the llms.txt menu, and the mobile drawer. Cards, the shell, and the footer are flat with 1px strokes.

## Typography

- Text and numbers: Geist 400, 500, 600, self-hosted in `static/fonts/geist/`.
- Code: JetBrains Mono 400, self-hosted in `static/fonts/jetbrains-mono/` with `OFL.txt`.
- The text token is `--font-text: "PP Mori", "Geist", system-ui, ...`. PP Mori is not loaded and not committed (the repo is public; webfont licence is unchecked). There is no PP Mori `@font-face`. If a machine has PP Mori installed locally, the browser may use it; that is accepted and does not apply to users. Follow-up: add the source in `fonts.css` after the licence is cleared. No component rule needs to change.
- Scale (size/line): 12/18, 13/18, 14/20, 16/24, 18/28, 20/30, 24/32. Nothing above 24px. Article H1 is 24/32.
- Tracking per size: 12px `+0.02em`, 13 to 14px `+0.01em`, 16px `0`, 18 to 20px `-0.005em`, 24px `-0.02em` (`--tracking-*` tokens).
- Sentence case. No all-caps labels. Numbers in tables, dates, and reading time use `font-variant-numeric: tabular-nums`.

## Layout

| Part | Desktop (>= 997px) |
| --- | --- |
| Topbar | 48px; logo left, tabs (Guides, What's New) centred, search pill + llms.txt menu + theme button right |
| Sidebar | 272px on `--background-shell`, no right border |
| Article column | 720px of content, `--background-default`, 1px `--stroke-subtle` divider, no card, no radius |
| TOC | 200px with a 1px left line |
| Search pill | 32px high, fully rounded |

Below 997px (Docusaurus breakpoint is 996): tabs hide, the sidebar becomes the drawer, "On this page" is collapsible and closed by default, the prev/next cards stack, and a focused search field opens full width below the topbar.

Sidebar rows are 32px with `--radius-8`, a 16px mask icon on the left and a 12px caret on the right. The active row is ink on `--background-sunken` at weight 500. The caret turns in 150ms; reduced motion turns it off.

## Category icons (`hc-icon-*`)

Each top-level folder in `docs/` gets one sidebar icon through the `className` key in its `_category_.json`:

```json
{ "label": "Studio", "position": 3, "className": "hc-icon-studio" }
```

- Docusaurus puts the class on the category `<li>`. In `src/css/sidebar-icons.css`, `.hc-icon-<folder>` sets `--hc-cat-icon` and a shared rule masks that image onto the row.
- A category without the class (for example one a TinaCMS author just created) falls back to `--hc-cat-icon-default` (book). It never shows an empty gap.
- Icons are Phosphor Regular (MIT). The licence text is at the top of `sidebar-icons.css`. No AppIcon asset is committed; the repo is public and permission is not given.
- New module folder checklist: add the folder and `_category_.json`, add the `frndOS Module` option in `tina/config.jsx`, then add `.hc-icon-<folder>` to `sidebar-icons.css` (optional; the default icon works).
- Changing a `_category_.json` is a `docs/` change and needs a new row in `DOCS_BASELINE.md`.

## Components

- Prose links: ink, underlined (`text-underline-offset: 2px`, `--stroke-strong`), hover to full ink.
- Inline code: `--background-sunken`, no pink. Code blocks use v3 token colours in both themes.
- Admonitions: neutral ring, status tint from the status tokens, no accent blue icon.
- Cards and blockquotes: default or sunken surface, 1px stroke, hover strengthens the stroke, no shadow.
- Buttons: `.button--secondary` is the v3 secondary button treatment.
- Tags: pills on `--background-sunken`.
- Footer: flat, `--background-shell`, `--text-secondary` links. `config/docusaurus/index.json` keeps `footer.style: "dark"`, so the skin overrides `.footer.footer--dark`; do not change the JSON.
- Search: the plugin's CSS variables (`--search-local-*`) are mapped to tokens; the dropdown is `--background-floating` with `--shadow-floating`. Matches are ink, weight 600, no fill. Do not swizzle `SearchBar` or `SearchPage`.
- MediaEmbed: black frame with a 1px stroke.

## Swizzled components

Only swizzle when CSS cannot do it. Current swizzles:

| Component | Why |
| --- | --- |
| `PaginatorNavLink` | Phosphor caret instead of the `«` and `»` glyphs |
| `Navbar/Content` | Three-column grid so the tabs sit in the centre (`navbar__tabs`) |
| `Navbar/MobileSidebar/Layout` | One scrolling list in the drawer: links on top, Guides tree below. The stock drawer slides between two panels |
| `Icon/*` | Existing Phosphor replacements for stock theme icons |

No `BlogPostItem/Footer` swizzle exists. No news post has a truncate marker (it breaks the Tina parser), so the "Read more" button is styled but never shown.

## Motion

Transitions use 150–220ms with `--ease-out`. Under `prefers-reduced-motion: reduce`, motion tokens and the drawer and caret transitions are set to `0ms`. Other animation and transition durations have a `0.01ms` cap. Use `--motion-fast` or `--motion-slow` for new transitions.

## Translations

`i18n/en/code.json` holds only the two paginator labels ("Older entries", "Newer entries"). The site is English-only. Search text keeps the plugin defaults. Do not run `write-translations` and commit its other output; it overrides navbar and footer labels that TinaCMS edits through JSON.

## Do

- Read colours, radii, and motion from tokens.
- Keep prose width at 720px and text at 24px or smaller.
- Check both themes, 1440px and 390px, before declaring a UI change done.
- Run `npx docusaurus build` after CSS changes; `onBrokenLinks: "throw"` fails on broken links.

## Don't

- Don't add blue for emphasis, or a shadow on a card.
- Don't add a PP Mori file or `@font-face`, or an AppIcon asset.
- Don't change `docusaurus.config.js` feed items, `plugins/llms-txt.js`, `config/docusaurus/index.json` shape, or the search plugin options for styling reasons.
- Don't restore the old `--frnd-*` and `--app-*` token names.
