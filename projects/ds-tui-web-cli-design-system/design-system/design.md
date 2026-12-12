# TUI Web CLI Design System

The visual system of the browser-served CLI sessions, made explicit — **one UI for Claude and Codex**.
Direction: **desk and terminal** (chosen 2026-09-16): a light desk of chrome carrying a dark-framed
instrument, with the terminal's own ground inside it. Either appearance — **System, Light or Dark** —
changes only the ground and ink; the layout never changes with mode. The page carries a real CLI;
everything here exists to keep that terminal first, and the one accent means one thing.

**The harness shows in exactly two places** — the start target (Claude · gateway / Claude · ali.m /
Claude · alireza.morabbi / Codex · alireza.morabbi) and the session list's **one merged list**, where
the harness rides the chips *and* the row's own source ground (rule 13).

There is no JavaScript, no web font and no framework. The system is one stylesheet plus HTML specimens. Link it once:

```html
<link rel="stylesheet" href="styles.css">
```

Every class is prefixed `tui-`; every token is prefixed `--tui-`. Nothing from any other design system belongs
on these surfaces — `_adherence.oxlintrc.json` flags foreign tokens, fonts and raw hex.

## Where things are

- `styles.css` — the single entry. It `@import`s `tokens/*.css`, `base.css`, and one `.css` per component.
- `tokens/color.css`, `tokens/type.css`, `tokens/layout.css` — every custom property, with its meaning.
- `tokens/ansi.css` — the terminal's 16-colour palette. The xterm theme is **generated** from this table.
- `base.css` — reset, the app frame (ground, body flex box, the main column), shared primitives
  (`.tui-note`, `.tui-cap`, `.tui-code`), and the scrollbar technique.
- `foundations.html` — grounds, ink, the one accent, state colours, the ANSI table, the type scale, spacing,
  and the rules that travel with every component.
- `components/<group>/<Name>/<Name>.css` (the rules) · `<Name>.html` (specimen; first line carries
  `<!-- @dsCard group="…" -->`) · `<Name>.prompt.md` (markup, variants, and **the rules an implementer must
  not "improve" away**). Seventeen components in four groups: **Shell** (Sidebar, Appearance, Resizer,
  StatusBar, TerminalFrame, EmptyState, DropOverlay, Popover), **Notices** (Banner), **Controls** (Button,
  Field, NewSession, Filter, Tags), **Data Display** (SessionItem, SectionHead, MetadataChip).
- `specimen.css` — chrome for the specimen pages only. Never linked or injected into a product surface.
- `pages/` — **moved out, 2026-09-16.** The page canvases live in their own project now: *TUI Web CLI
  Pages* (`2c7084db-37fb-40af-8467-c37c23f3253c`), **at its root** (`app.dc.html`, `app-codex.dc.html`,
  `states.dc.html` — the design system UI lists root-level `.dc.html` pages, never a subfolder), with
  this system carried as the `_ds/` copy the UI materializes when a project is created using it. One
  direction only: change the system **here** first, then re-copy the changed files into that project's
  `_ds/`; the two must never differ. Page work continues there.
- `_ds_manifest.json`, `_adherence.oxlintrc.json` — inventory and lint rules.

## Rules that travel with every component

1. **The chrome is a desk; the terminal is an instrument on it.** The terminal keeps its own ground
   (`--tui-term-bg`, per mode) inside a framed panel; the chrome paints the mode's tokens around it.
   In dark appearance the desk darkens with the terminal — the layout is identical in both modes.
2. **The chrome stays quieter than the terminal.** No gradients; no coloured fills except the one accent,
   the primary button and the notice tints; exactly one shadow, and only on raised frames (`--tui-shadow`).
3. **Labels and sentences speak sans; data speaks mono.** Titles, buttons, status, toggle labels:
   `--tui-sans`. cwd, ages, sizes, ids, paths, chips, and everything the terminal prints: `--tui-mono`.
   A sentence is never mono; a path is never sans.
4. **One signal accent** (`--tui-accent`): the active row's edge, focus, the drop target. The primary
   button takes `--tui-primary-bg` (dark ink on the light desk, the accent in the dark). Nowhere else.
5. **State is triple-encoded**: dot + word + weight, never colour alone. Filled dot = attached here ·
   ringed dot = live elsewhere · hollow dot = exited or gone; the meta line always carries the word too.
6. **Nothing is interactive until it can act.** Controls appear (`hidden`) only when they would do something;
   a banner that cannot say something actionable is not drawn; a start target the server cannot spawn is
   not offered.
7. **A row is a title line, an optional origin-chips line, and a meta line.** Recency (`4m`) and size (`512KB`)
   are suffix tokens in the meta line, never columns. Every line is single-line ellipsis; a row with no chips
   is two lines, not a row with an empty line.
8. **The terminal is never styled** beyond its generated theme: colours are the ANSI tables (one per mode),
   size is `--tui-term-size`. Nothing in the page picks a terminal colour by hand.
9. **System · Light · Dark** (the Appearance component): `data-tui-appearance` on `<html>`, System
   following the OS, the choice persisting; the terminal theme switches with the mode.
10. **A pin is one state on both surfaces, not a badge.** The pin shown is the desktop app's own
   (`isStarred` on its roster entry): pinning here pins the session in the app — every roster copy it
   holds, the bar says how many — and a session pinned in the app arrives here already pinned. An unpin
   is a tombstone event, never a deletion, and the newest event is the pin; the two machines' services
   exchange the events, so a pin holds the row on every page within about a second. Codex rows have no
   desktop side: their pin lives with the list alone. The drawing is unchanged — a pinned session moves
   into the **Pinned** group at the top of the list (it appears exactly once), says `pinned` in its meta
   line immediately before the state word, and offers `pin`/`unpin` as a row action beside archive — no
   glyph, no chip, no extra colour, and no sort by pin time: one ordering rule (last change, newest
   first) holds everywhere.
11. **One UI, one list.** Claude and Codex share every surface; the harness rides the row itself — its
   chips and its source ground (rule 13) — and the start block, never a separate page, column or section.
12. **A tag is the operator's own word, not a badge.** It rides the meta line as a `#token` right after
   the cwd — never a chip (chips are origin: harness · profile · machine), never coloured, never a glyph —
   at most two plus `+n` — the filter's own tags first, then ticket-key-shaped tags, then the rest,
   alphabetical within each group — and every row the page draws wears them, live and `(starting…)` rows
   included, whenever the store holds them (matched by the CLI session id); it never moves a row
   between groups. The row action `tag` edits in place (a field in the meta line's place, Enter commits)
   and the index under the filter is the one surface that acts, absent entirely while no tag exists.
   **Every narrowing shows its own undo** (2026-09-16, `filters.dc.html`): a lit index token carries `×`
   (word · count · ×, one button — clicking anywhere removes that predicate) and the filter field carries
   its own clear (`Filter` component, `.tui-find-x`) for the whole query, with `Esc` as the keyboard twin.
   Two scopes, two surfaces: the token owns its tag, the field owns the query — an idle token adds, a lit
   token removes, and nothing is drawn until it can act.
13. **A row wears its source ground** (decided 2026-09-16, canvas `sources.dc.html` — Direction A):
   machine · harness · seat (profile) · cwd hash (FNV-1a 32-bit, `% 12`) to one of twelve washes —
   `tui-item--src-0…11` on `--tui-src-*`, both modes — computed in the page as the row is built, never
   stored. The ground is **matching, not vocabulary**: the chips keep the words, and a collision (two
   sources, one wash) is admitted and harmless. Hover and active are **veils over the wash**
   (`--tui-src-veil-hover`, `--tui-accent-tint`), archived keeps its wash under the 0.62, pinned keeps
   it in the Pinned group, and nothing moves a row. The washes are the one fill family beyond the
   accent, the primary button and the notice tints — rule 2 amended for the list rows alone;
   `--tui-active` retired with the change.
14. **The terminal is the instrument and there can be up to four of it** (decided 2026-09-18, canvas
   `split.dc.html`; maximize added 2026-09-19): one session per pane, panes in a grid — two split into
   columns, three keep the two columns with the third spanning the second row, four make the 2×2 — one
   focused pane wears the accent edge and takes the keyboard, each strip speaks its own state (the bar's
   dot + word + weight), the × detaches that pane without ending its session, and the ⤢ beside it (⧉
   while maximized) fills the grid with that pane while the others stay open, hidden behind it. The
   three dots stay the frame's ornament and are never controls. The plain
   click opens *into* the focused pane; the row action `split` opens *beside* it, and is not drawn while
   four panes are open. Details and the refusals: `components/shell/TerminalFrame/TerminalFrame.prompt.md`.
15. **The active lane speaks** (decided 2026-09-18, CLD-10199, canvas `active.dc.html` — Direction A+B):
   rule 5 applied to the one state that lacked it. The focused pane's session says **`on screen`** in the
   state slot, a session open in another pane says **`in a pane`** (both follow the panes the page holds,
   not the PTY's liveness), and a held session no pane claims keeps `attached`; the active row's title
   takes the 700 weight and its meta line `--tui-text`, on top of the accent edge and veil it already
   wore. And the meta line is a **lead, a middle and the state word** — lead (cwd · #tags) yields to
   the ellipsis first, then the middle (age · size · pinned); the state word never truncates — so the
   word survives a narrow column, which is the design's own "the line always ends with the state word"
   finally enforced. Refused: no second colour, no badge, no glyph; the list never scrolls itself to
   reveal the active row (a separate behaviour ask). Details:
   `components/data/SessionItem/SessionItem.prompt.md`.

## How the pages are produced (injection)

The served page is a **single HTML file** (server.cjs serves it per request), so the system is *inlined*, not linked:

- The design system project is the source of truth. The repo's `design/` directory is a **byte-identical copy**.
- `scripts/inject-design.cjs` resolves `design/styles.css` and stamps the bundle between the
  `<!-- DESIGN:STYLE:BEGIN -->` / `END` markers in `public/index.html` and `deploy/codex-mac/index.html`,
  and generates the xterm theme object between the `/* DESIGN:TERM-THEME:BEGIN */` / `END` markers
  from `tokens/ansi.css` + `tokens/type.css`.
- **Never let a served page rest with an empty marker region.** The page is read from disk per request and
  has no staging step: a skeleton written first with the regions empty and the injector run afterwards
  leaves a window in which a reload gets an unstyled page and a dead script (measured 2026-09-16: a
  33-second window between a skeleton write and its injection, `session-artifact.html` §06). Write the
  skeleton and run the injector in the same step — and treat any page served with empty regions as
  half-written, not as styled by defaults.
- **The injected regions are not hand-edited.** Change the design here (or in design system and re-copy),
  then run the injector. `base.css` and the component files are the only place `tui-` styles exist.

| page | composition |
| --- | --- |
| `public/index.html` | `pages/app.dc.html` — Claude + Codex sessions, archive controls |
| `deploy/codex-mac/index.html` | `pages/app-codex.dc.html` — Codex only, no archive controls |

The canvases named above live in the **pages project** (`2c7084db-37fb-40af-8467-c37c23f3253c`), linked to
this system through its `_ds/` copy; `public/` and `deploy/` are the served compositions with real data bound.

## The migration (2026-09-16)

The pages once carried their own inline `<style>` with page-local classes. That block was replaced by the
generated bundle and the class mapping below; nothing on the left survives on any page.
The markup hooks the page's script needs (`#list`, `#status`, `#banner`, `#term`, `#drop`, `#empty`, `#note`,
`#cwd`, `#create`, `#filter`, `#showarch`, `#reattach`, `#kill`, `#defcwd`) are **ids only** — styling never
keys off an id.

| page class / style | design-system class |
| --- | --- |
| `:root --bg --panel --line --text --dim --accent --ok --dead --warn` | `--tui-bg --tui-panel --tui-line --tui-text --tui-dim --tui-accent --tui-ok --tui-dead --tui-warn` |
| `aside` | `.tui-side` |
| `#split` (+ `body.dragging`) | `.tui-split` (+ `body.tui-dragging`) |
| `.meta` + `.chip` + `.chip.claude/.codex/.prof/.host` (row origins) | `.tui-chips` + `.tui-chip--claude/--codex/--prof/--host` |
| `#mach` (header machine chip) | `.tui-chip.tui-chip--host` |
| `aside header` + `#prov` | `.tui-side-head` + `.tui-brand` + `.tui-host` |
| `#new`, `#new input`, `#new button` | `.tui-new`, `.tui-field`, `.tui-btn.tui-btn--primary` |
| `#find`, `#find input` | `.tui-filter`, `.tui-field` |
| `#arch`, `#arch.on`, `#arch input` | `.tui-check`, `.tui-check.on`, `accent-color` |
| `#list` | `.tui-list` |
| `.sect` | `.tui-sect` |
| `.item`, `.item.active`, `.item.archived`, `.item:hover` | `.tui-item`, `.tui-item--active`, `.tui-item--archived` |
| `.item .row1`, `.item .nm`, `.item .cwd` | `.tui-item-row`, `.tui-name`, `.tui-meta` |
| `.dot`, `.dot.alive`, `.dot.live` | `.tui-dot`, `.tui-dot--alive`, `.tui-dot--live` |
| `.item .act` | `.tui-item-btn` |
| `main` | `.tui-main` |
| `#bar`, `#bar button` | `.tui-bar`, `.tui-btn.tui-btn--sm` |
| `#status` (+ `setStatus` inline colour) | `.tui-status` + `.tui-status--dead/--warn/--error` (class toggles, no inline colour) |
| `#banner` (+ `style.display`) | `.tui-banner` + `.tui-banner--shown` / `--error` |
| `#term` | `.tui-term` |
| `#empty`, `#empty code` | `.tui-empty`, `.tui-empty-t`, `.tui-empty-hint`, `.tui-code` |
| `#drop` (+ `style.display`) | `.tui-drop` + `.tui-drop--shown`, `.tui-drop-in`, `.tui-drop-t`, `.tui-drop-d` |
| xterm theme object in the page script | generated from `tokens/ansi.css` |

## Aesthetic assumption, stated

No owner-picked brand exists for this tool. The direction is derived from what the tool is — a real terminal
served in a tab, on a machine fleet — and from the existing page, not invented beyond it. If a brand later
arrives, `--tui-accent` and `.tui-brand` are the two places it lands.

---

## Color Palette

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| background | Web Cli Design System Background | `#FBFAF7` | --tui-web-cli-design-system-background |
| surface | Web Cli Design System Surface | `#FFFFFF` | --tui-web-cli-design-system-surface |
| surface | Web Cli Design System Surface Muted | `#F4F1EC` | --tui-web-cli-design-system-surface-muted |
| foreground | Web Cli Design System Foreground | `#1F1D1B` | --tui-web-cli-design-system-foreground |
| muted | Web Cli Design System Muted | `#706B65` | --tui-web-cli-design-system-muted |
| border | Web Cli Design System Border | `#DDD8D0` | --tui-web-cli-design-system-border |
| accent | Web Cli Design System Accent | `#D66F4D` | --tui-web-cli-design-system-accent |
| success | Web Cli Design System Success | `#5D8F5A` | --tui-web-cli-design-system-success |

## Typography

- **Body:** Inter — fallbacks: ui-sans-serif, system-ui, -apple-system
- **Mono:** SFMono-Regular — fallbacks: Consolas, Liberation Mono, monospace
