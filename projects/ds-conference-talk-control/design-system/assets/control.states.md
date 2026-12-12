# Talk control — states

Files: `control.dc.html` (presenter page), `video.dc.html` (video window that is shared in Teams).

## Directions considered

| Direction | Layout idea | What the presenter sees first | Verdict |
|---|---|---|---|
| A. Bar + teleprompter column (chosen) | Fixed control bar on top; centered 46em script column below that scrolls so the current line sits at about 35 % of the height. | The large Play/Pause button and the video clock, then the highlighted current line. | Chosen. It keeps the spirit of the current prompter, puts every control in one band, and leaves the full width for text readable from 1 m. |
| B. Side rail + script | Vertical control rail on the left (Play, clocks, speed stacked), script fills the rest. | Play button top-left, script to the right. | Rejected. The rail takes width from the script on a 1280 px laptop and collapses badly at 375 px. |
| C. Script first, floating transport | Script full screen; a small floating transport capsule at the bottom shows on hover. | Only the script. | Rejected. In a dark room with Teams in front the presenter must see status (pause card, missing window) without hovering; hidden controls make that risky. |

## Page tokens

The project has no linked design system. The `:root` block at the top of `control.dc.html` is the token set for this page: colours (dark default, light via `[data-theme="light"]` and `prefers-color-scheme`), the `system-ui` / Segoe UI type stack, type sizes, weights, spacing (4–48 px), radii, borders and hit sizes. Every rule uses these tokens. No external font, image or script is loaded.

Named size tokens (round 2, replacing the last literals in rules):

| Token | Value | Purpose |
|---|---|---|
| `--hit-sm` | 32px | Scene-index and back links |
| `--w-pp` | 10.5rem | Play/Pause minimum width (wide bar) |
| `--w-seg` | 3.6rem | Speed segment minimum width |
| `--w-track` | 8rem | Progress track width |
| `--w-t` / `--w-t-narrow` | 4.2rem / 3.4rem | Timestamp column (wide / ≤720 px) |
| `--w-num` | 2.25rem | Intro step number circle |
| `--w-card` | 40rem | Intro card maximum width |
| `--lh-body` `--lh-line` `--lh-step` `--lh-clock` | 1.5 / 1.45 / 1.4 / 1.1 | Line heights |
| `--lh-t` / `--lh-t-now` | 2.1 / 2.6 | Timestamp line height (normal / current line) |
| `--h-status` / `--h-hint` | 2rem / 3em | Reserved status row and intro hint height |
| `--h-state-narrow` | 6em | Fixed height of `#state` at ≤720 px: the longest message (the missing-file message, small text) fits in four lines, so the bar keeps one height in `playing`, `video-window-missing` and `missing` (round 3) |
| `--h-state-wide` / `--h-state-mid` | 3em / 4.5em | Fixed height of `#state` above 720 px: two lines from 960 px, three lines from 721 to 959 px. It fits the longest EN and DE message (the German missing-file message), so the bar keeps one height in every scene and language (round 4) |
| `--pad-tail` | 40vh | Space under the last line so it can reach the reading position |
| `--o-pulse` / `--dur-pulse` | .55 / 900ms | Progress fill pulse |
| `--r-round` | 50% | Step number circle |

Page CSS additions (all page-owned): `#bar`, `.row1`, `.row2`, `.ctl` (speed + seek group, a row of its own at ≤720 px), `.cv`/`.ct` (clock placement), `.clock`, `.spd`, `.btn` (+ `.warn`, `.primary`), `.grp`, `.scene-wrap`, `#help` key list, `.prog`/`.track`/`.fill` progress, `#toc` scene index, `.totop`, `.l` lines (`.sp`, `.sc`, `.past`, `.now`), `.t`, `.pz` (+ `.now`), `.l.now:focus-visible` / `.pz.now:focus-visible` (a second ring in the foreground colour with an offset, so keyboard focus differs from the current-line outline), `#pp .bars` (the pause mark: two `<i>` bars, each `--s-1` wide and `--t-md` high in `currentColor`, hidden from assistive technology), `.sr` (screen-reader text), `#start` overlay, `.card`, `.acts`, `.hint`.

## Ids and classes the logic attaches to (kept unchanged)

Ids: `start`, `open`, `vstate`, `close-intro`, `bar`, `pp`, `vt`, `tt`, `spd` (buttons with `data-r="1|0.75|0.5"`), `back`, `fwd`, `reopen`, `scene`, `state`, `help`, `scroll`, `list`, `toc`, `iprog`, `bprog`, `ihint`.
Classes: `.l`, `.l.sp`, `.l.sc`, `.l.past`, `.l.now`, `.t`, `h2`, `.pz`, `.pz.now`, `#pp.paused`, `.spd button.on`.

Notes for integration:
- Script lines (`.l`) and PAUSE boxes (`.pz`) are `<button type="button">` elements. Their accessible name starts with "Jump to 07:07" (hidden `.sr` text plus the visible time), so a click, Enter or Space jumps to that time. On a line button Space still means play/pause, as the key help says; Enter jumps.
- Scene headings carry their start time as a `.t` span at the right.
- `#scene` holds two spans (number, name); set its content with the same markup. `#help` is a `<ul>` of `<kbd>` + action pairs.
- The page simulates opening the window (progress 0–100 %, fill width via the `--pct` custom property). The real logic replaces it with the `video-ready` message that `video.dc.html` posts to its opener, and sends `play`, `pause`, `seek`, `rate` messages to it. `video.dc.html` loads `talk.mp4` next to it, or `?src=`.
- The rows on the page are an excerpt of the real script at their real video times, plus the final PAUSE 05 (recap and questions) at the video end, 21:45. The product page loads the full script at run time.
- Shipped file names: the delivered video window is `video.html` and the video file is `1-VIDEO-share-this.mp4`. The missing-file message names these shipped files, not the design file names.
- Warning messages are tied to their recovery button: `#state` has `aria-controls="reopen"` and `#reopen` / `#pp` have `aria-describedby="state"`; in the intro, `#vstate` has `aria-controls="open"` and `#open` has `aria-describedby="vstate ihint"`.
- Focus and inert: in the `intro` scene focus starts on `#open`. While `#start` is shown, `#bar` and `#scroll` carry `inert`; Continue (and every scene that closes the intro) removes it, then focus goes to `#pp`.

## Wide widths (above 720 px)

The status row (`.row2`) is a grid of two lines: the status line `#state` comes first, with a fixed height (`--h-state-wide` from 960 px, `--h-state-mid` from 721 to 959 px), and the key help `#help` always sits on its own line below it. A long message wraps inside the fixed `#state` box and never pushes the key help or grows the bar. This replaces the round-3 `min-height` row, where `?scene=missing` and the longer German texts wrapped and added about 21 px to the bar.

## Narrow widths (≤720 px)

The bar packs into four short rows: Play/Pause with the VIDEO and TALK clocks; speed (1× / 0.75× / 0.5×) with −5 s / +5 s; the scene name with the video-window button; then the status line. The status line has a fixed height (`--h-state-narrow`), so the bar does not grow when a longer warning appears. Each speed label stays on one line (`white-space:nowrap`, also for "✓ 0.75×"). Both clock blocks align their content to the bottom, so the VIDEO and TALK values share one baseline even when the TALK label wraps to two lines. The key help is hidden (keys do not exist on a phone). The bar is a normal block in the page column, so the script area (`#scroll`) always starts below it at every width and the current line is never covered.

## Scenes (`?scene=`)

| Scene | What renders |
|---|---|
| `intro` (default) | Intro overlay, status "video window: not open", Continue disabled with its reason. |
| `opening` | Intro overlay while the video window opens: animated progress bar with percentage, held at 60 %, status "video window: opening". |
| `playing` | Overlay closed, playing at 07:32 in scene 05; current line "The architectural test fails.", button shows the two-bar pause mark and the word Pause. |
| `paused-at-pause-card` | Video stopped at PAUSE 02 (09:02); amber box outlined as now; status "PAUSE 02 (~00:50) — press Play to continue". |
| `slow-speed` | Playing at 0.75×, the 0.75× segment selected with a check mark, status "speed 0.75×". |
| `video-window-missing` | Overlay closed, video window closed: the bar button reads "Open video window" in warning style, status names the fix. |
| `missing` | Overlay closed, the video window found no video file: status names the file and where to put it, bar button "Open video window" in warning style. |
| `ended` | Overlay closed, the video ended at 21:45: the final PAUSE 05 box ("Recap and questions") is outlined as now and the status reads "Video ended at 21:45. PAUSE 05: recap, then take questions." |
| `dark` | `playing` in the dark theme, forced (the default theme, captured as its own scene). |
| `light` | `playing` in the light theme. |
| `popup-blocked` | Intro overlay after Edge blocked the pop-up: status "video window: blocked — allow pop-ups" and the steps to allow it. |

Every scene also renders with `?lang=de`. `video.dc.html?scene=missing` shows the missing-file message inside the video window.

The intended per-scene change of the script area is auto-scroll: in every playing or paused scene the script scrolls so the current line (or the active PAUSE box) sits at about 35 % of the script area's height. This is the purpose of the teleprompter, not a layout shift; the bar and every element after it keep their size and place.

## Messages

| Message | Recovery control | Severity |
|---|---|---|
| video window: not open | Open video window | blocks Continue to the script |
| video window: blocked — allow pop-ups | Open video window | blocks Continue to the script |
| Video window is closed — press Open video window, then share it again in Teams. | Open video window | blocks Play |
| The video window found no video file. Put 1-VIDEO-share-this.mp4 next to video.html, then press Open video window. | Open video window | blocks Play |
| PAUSE 02 (~00:50) — press Play to continue | ▶ Play | note |
| Video ended at 21:45. PAUSE 05: recap, then take questions. | Back to scene list | note |
| speed 0.75× | 1× | note |

## Kept from the current screen

- `▶ Play`
- `Pause`
- `VIDEO`
- `TALK (PLANNED 27:45)`
- `1×`
- `0.75×`
- `0.5×`
- `−5 s`
- `+5 s`
- `video window ✓`
- `Open video window`
- `Continue to the script`

## Glossary (same in German)

Beyond Coding Agents, Teams, Edge, PAUSE, VIDEO, `1-VIDEO-share-this.mp4`, `video.html`, `talk.mp4`, `video.dc.html`, `make verify`.

The talk script itself (scene titles, spoken lines, screen cues and the PAUSE topics) stays in English under `?lang=de`, because the talk is given in English. Only the page chrome (bar, intro, status lines, key help, PAUSE instructions) is translated.

## Click feedback

Play/Pause changes label and colour plus the status line; speed buttons move the check mark and update status; −5 s / +5 s and clicking a line update clocks, current line and status ("jumped to 07:07"); Open video window shows a progress bar with percentage, then the ready status; T updates the theme and status.

## Fix rounds

- Round 1: first version.
- Round 2 (review findings): added `dark`, `opening` and a real `missing` scene; four-row bar at ≤720 px with the scene name in the status row; real script rows at real video times; lines and PAUSE boxes are buttons named "Jump to mm:ss"; remaining literals moved into named tokens; recovery control labelled "Open video window" in messages and on the bar button; glossary note on the English script; auto-scroll recorded as the intended per-scene change.
- Round 3 (second review): fixed `#state` height at ≤720 px (`--h-state-narrow`); speed labels never wrap; clock values share one baseline at ≤720 px; the "⏸︎" glyph (shown as a square by the system font) removed, the word PAUSE stays; full stop added before "Then press Play."; warning messages linked to their recovery buttons; missing-file message names `video.html` and `1-VIDEO-share-this.mp4`; intro focus on `#open` with `#bar` and `#scroll` inert until Continue; distinct focus ring on the current line and the current PAUSE box; new `ended` scene with PAUSE 05.
- Round 4 (third review): the Pause label "❚❚ Pause" could render as one solid square, which reads as Stop. It is now the word "Pause" (EN and DE) plus a pause mark drawn from two inline `<i>` bars (`#pp .bars`, token sizes, `currentColor`, `aria-hidden`), so the mark shows as two bars on Edge/Windows and macOS whatever the font. The wide status row (above 720 px) now gives `#state` a fixed height (`--h-state-wide` / `--h-state-mid`) with the key help on its own line, so a long EN or DE message never grows the bar (see "Wide widths").

## Self-critique

| Check | Result |
|---|---|
| Breathing room | Pass — bar and lines use 8–24 px token padding; no text on an edge. |
| Hierarchy | Pass — Play/Pause is the one solid control in the bar; current line is the largest text in the script. |
| Alignment | Pass — timestamps in one mono column; clocks use tabular numbers. |
| Density | Pass — wide bar has two rows; at ≤720 px it packs into four short rows and the current line stays below it. |
| Clarity | Pass — each problem names the window or file and the button that fixes it, with the same words as the button. |
| Consistency | Pass with note — no project design system exists; page token block documented above. |
| States and language | Pass — 11 scenes by URL (`ended` added in round 3), EN and DE; the opening scene shows an animated bar with a percentage. |
| Not generated-looking | Pass — no gradients, glow, emoji icons or eyebrow labels. |

Not verified: no browser render and no measuring tool (lint, compose, stability, progress, ux-checks) was run in round 3 either. The bar height at 375 px, the `--h-state-narrow` fit of the longest German message and the shared clock baseline are reasoned from the layout, not measured.
