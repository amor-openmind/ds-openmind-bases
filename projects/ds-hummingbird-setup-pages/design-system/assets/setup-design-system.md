# Hummingbird Setup Design System

The visual language of the Hummingbird installer and updater setup page (by OPEN MIND).
It is derived from the OPEN MIND brand and tuned for one job: a calm, trustworthy
setup flow that an operator runs on a customer server. Tokens live in `tokens.css`;
components are implemented in `setup.css`.

## Principles

1. **Calm over loud.** Neutral surfaces, one amber accent, no gradients or decoration.
2. **Honest state.** Show only what the setup program reports. Unknown is never drawn as passed, zero or empty.
3. **Never colour alone.** Every status carries a text label, an icon shape and a tone.
4. **One accent, used sparingly.** Amber marks the current stage and the single primary action on a screen. Amber is a fill, never text on white.
5. **Machine codes stay verbatim.** Codes such as `setup_singleton_conflict` are shown exactly, in a mono chip.

## Tokens

### Brand primitives

| Token | Value | Use |
|---|---|---|
| `--om-ink` | `#0F1418` | Text, dark fill |
| `--om-white` | `#FFFFFF` | Surface |
| `--om-warm` | `#F7F8F9` | Page background |
| `--om-line` | `#E4E7EA` | Borders |
| `--om-amber` | `#F59E0B` | Accent fill |
| `--om-amber-hover` | `#D97706` | Accent hover |
| `--om-success` | `#15803D` | Passed |
| `--om-warn` | `#B45309` | Unknown, focus ring |
| `--om-danger` | `#B91C1C` | Refused |
| `--om-slate` | `#5B6F7C` | Secondary text, not-run, skipped |

### Semantic tokens (light / dark)

| Token | Light | Dark |
|---|---|---|
| `--hs-bg` | `#F7F8F9` | `#0B0F12` |
| `--hs-surface` | `#FFFFFF` | `#12181D` |
| `--hs-surface-2` | `#F1F3F5` | `#182027` |
| `--hs-fg` | `#0F1418` | `#E8ECEF` |
| `--hs-muted` | `#5B6F7C` | `#9AABB6` |
| `--hs-border` | `#E4E7EA` | `#25303A` |
| `--hs-border-strong` | `#CBD2D8` | `#34424E` |
| `--hs-accent` | `#F59E0B` | `#F59E0B` |
| `--hs-accent-hover` | `#D97706` | `#FBBF24` |
| `--hs-on-accent` | `#0F1418` | `#0F1418` |
| `--hs-focus` | `#B45309` | `#FBBF24` |

Dark theme switches automatically with `prefers-color-scheme: dark`.

Contrast: ink on amber is 9.4:1; slate `#5B6F7C` on white is 5.3:1; every status
foreground meets 4.5:1 on its own status background in both themes.

### Type

- Sans: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` (Inter only if installed; nothing is downloaded).
- Mono: `ui-monospace, "SF Mono", SFMono-Regular, Consolas, "Liberation Mono", monospace`.
- Scale: 12 / 13 / 15 (body) / 17 / 22 / 28 px. Headings use weight 650 and -0.01 to -0.02em tracking.

### Shape, space, motion

- Radii: `--hs-r-sm` 8px (buttons, fields), `--hs-r-md` 12px (rows, banners), `--hs-r-lg` 16px (cards). Pills: 999px.
- Spacing on a 4px grid: `--hs-1` 4 … `--hs-12` 48.
- Motion: `--hs-fast` 150ms, `--hs-base` 200ms, easing `--hs-ease: cubic-bezier(0.2, 0, 0, 1)`.
- Reduced motion: all animation and transitions are off under `prefers-reduced-motion: reduce`, and also when the setup state sets `respectReducedMotion: true`.

### Layout tokens

Defined in `setup.css` `:root` (every page that loads `setup.css` has them; `tokens.css` keeps the brand, colour, type, radius, spacing and motion tokens).

| Token | Value | Use |
|---|---|---|
| `--hs-header-h` | one-row header height | Offset that clears the sticky header (`scroll-padding-top`, sticky rail) |
| `--hs-col-trail` | `240px` | Trailing column of a card row (tags, values, actions, path field) and the shortest width a status line or footer reason wraps to |
| `--hs-dialog-w` | `720px` | Widest modal dialog |
| `--hs-control` | `var(--hs-5)` (20px) | Check box, radio, and the empty cell that stands in for one |
| `--hs-hit` | `var(--hs-10)` (40px) | Minimum interactive target height (buttons, fields, pills) |
| `--hs-hit-touch` | `calc(var(--hs-10) + var(--hs-1))` (44px) | Minimum touch target height for stage marks on narrow viewports |
| `--hs-row-h` | `calc(var(--hs-12) + var(--hs-2))` (56px) | Minimum height of an install-scope row |
| `--hs-dialog-list-h` | `calc(var(--hs-12) * 6 + var(--hs-8))` (320px) | Fixed height of the scrollable repository list inside the component dialog |
| `--hs-scrim` | `--hs-fg` at 30 % | Page behind a modal dialog |
| `--hs-page-max` | `1200px` | Widest page content shared by `.hs-layout` and `.hs-footer` so their edges line up |
| `--hs-rail-w` | `calc(var(--hs-col-trail) + var(--hs-6))` (264px) | Width of the vertical stage rail on desktop viewports |

### Focus

`--hs-focus-ring`: a 2px surface gap plus a 2px ring in `--hs-focus`. Applied through `:focus-visible` to every interactive element. Never remove it.

## Status palette

Every state is text + icon shape + tone. The shape alone tells the states apart in greyscale.

| State | Label | Icon shape | Tone token | Border |
|---|---|---|---|---|
| passed | Passed | circle with check | `--st-passed-*` (green) | solid |
| refused | Refused | octagon with cross | `--st-refused-*` (red) | solid |
| unknown | Unknown | diamond with question mark | `--st-unknown-*` (amber-brown) | solid |
| not run | Not run | dashed circle | `--st-notrun-*` (slate) | solid |
| skipped | Skipped | double chevron | `--st-skipped-*` (slate, no fill) | dashed |

Server spellings such as `not-run`, `notRun` or `NOT_RUN` map to the same state. Any
unrecognised value is shown as **Unknown** with the raw value in brackets, never as passed.

## Components

### Stepper
Seven stages in fixed order: Access & context, Prerequisites, Docker readiness, Singleton
ownership, Release evidence, Services, Admin setup.
- Desktop (900px and wider): vertical rail with a 32px numbered mark, stage name and a one-word summary.
- Below 900px: a horizontal row of seven marks; the current stage name appears under the row.
- The selected stage button carries `aria-current="step"`, an amber halo and a short amber bar.
- A stage mark uses the status icon when the stage has a result (refused marks also turn square-ish), otherwise its number.

### Status badge (`.hs-badge[data-state]`)
Pill, 12px bold text, 14px icon. Never shorten the label.

### Step row (`.hs-step`)
Number, step name, an optional detail line, status badge on the right (below the name on phones).
The detail line gives a known step code in operator words; an unknown code is shown verbatim after
"Code:" in a mono chip; a code that only repeats the badge (`setup_step_not_run` beside Not run) is not shown.
Only the first step that did not pass is highlighted (`data-first="true"`): inset 3px left rule in
the state tone plus a flag line "First refusing step", or "First step not passed" when its state is Unknown.

### Card (`.hs-card`)
White surface, 1px border, 16px radius, 24px padding (16px on phones), faint shadow.

### Button (`.hs-btn`)
40px high, 8px radius. Variants: default (outline), `--primary` (amber fill, ink text). Disabled
buttons use the muted surface and muted text; the Install button is additionally dashed so it
can never look enabled. One primary button per screen.

### Field (`.hs-field`, `.hs-input`, `.hs-textarea`)
Visible label above, optional hint (`aria-describedby`), 40px minimum height. Paths, readbacks and
codes use the mono stack.

### Segmented control (`.hs-seg`) — native | docker
A `fieldset` of two radio inputs with a visually hidden legend. The checked option is a raised
surface. Keyboard: arrow keys move between options (native radio behaviour).

### Code chip (`.hs-code`)
Mono 12px on the muted surface with a 1px border. A code stays on one line (`white-space: nowrap`)
and never breaks inside a word; a code wider than its container scrolls sideways inside its own chip
(`overflow-x: auto`, `max-width: 100%`), so the page itself never scrolls sideways.

### Progress meter (`.hs-meter__track`, `.hs-meter__fill`, `.hs-meter__row`, `.hs-meter__phase`, `.hs-meter__pct`)
Determinate only: every wait shows a percentage. The track carries `role="progressbar"`,
`aria-valuenow` and `aria-valuetext`; the row under it shows the phase name and a visible
percentage. The fill width comes from `--hs-pct`. A light band moves along the fill while work
runs; it is timed by `--hs-base`, so under reduced motion the band stops and the fill and the
percentage stay. The percentage is the program's own count when it reports one (steps done,
checks done, install percent), otherwise the share of the request's wait limit that has passed,
and 100 % when the answer arrives. The indeterminate `.hs-sweep` is retired.

### Banner (`.hs-banner[data-tone]`)
Tones: `refused` (a request was refused; the server `code` is shown verbatim), `unknown` (the
result of a request is not known, for example the setup program stopped answering), `info`.
Lives in a `role="alert"` slot; can be dismissed.

### Empty state (`.hs-empty`)
Dashed circle glyph, title "Not evaluated yet", one short sentence. Used when the plan is idle and has no steps.

## Usage rules

- Do not show success that the state does not report. Missing fields are omitted or say "Not observed".
- Codes (`readbackCode`, `refusalCode`, `errorCode`, step codes) are always mono and verbatim.
- Status lines that change on their own use `aria-live="polite"`.
- Hit targets are at least 40px (44px for stage marks on touch layouts).
- The page must not scroll sideways from 360px to 1440px.
- No external fonts, images, scripts or CDNs. The page is served with CSP `default-src 'self'`; all script lives in `setup.js`.
- Copy is short, plain English, sentence case.
