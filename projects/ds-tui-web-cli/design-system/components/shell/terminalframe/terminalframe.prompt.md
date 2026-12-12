# Terminal frame — the instrument, one pane or up to four

One pane (the form the page always had):

```html
<div class="tui-term-wrap">
  <div class="tui-term-strip"><i></i><i></i><i></i><span class="t">claude — C:/om/Codes — alireza.morabbi</span>
    <span class="tui-status tui-status--dead"><span class="tui-dot"></span>exited (1)</span>
    <button class="tui-term-x" type="button" title="close this pane — the session keeps running">×</button></div>
  <div class="tui-term"><!-- xterm.js mounts here --></div>
</div>
```

Several, in the grid the main column holds:

```html
<div class="tui-panes tui-panes--2">
  <div class="tui-term-wrap tui-term-wrap--focus">
    <div class="tui-term-strip"><i></i><i></i><i></i><span class="t">claude — C:/om/Codes</span>
      <span class="tui-status"><span class="tui-dot tui-dot--alive"></span>running</span>
      <button class="tui-term-max" type="button" title="maximize — this pane fills the grid">⤢</button>
      <button class="tui-term-x" type="button" title="close this pane — the session keeps running">×</button></div>
    <div class="tui-term"><!-- xterm.js mounts here --></div>
  </div>
  <div class="tui-term-wrap">…</div>
</div>
```

The xterm themes come from `tokens/ansi.css` — **one table per mode** — generated into the page by
`scripts/inject-design.cjs` (`/* DESIGN:TERM-THEME BEGIN */ … END */`, both themes). Font size is `--tui-term-size`.

## Rules an implementer must not "improve" away

- **The frame adds chrome around the terminal and never styles the terminal.** Body colours and size come
  from the generated theme; the strip names the attached session (cwd · harness · profile), which is
  information, and the three dots are the frame's only ornament — ornament only: the dots are never
  controls, and the strip's controls are the two glyphs in its trailing edge (`tui-term-max`,
  `tui-term-x`).
- `--tui-term-bg` is the terminal's ground in each mode (dark ground on the light desk; the same ground
  inverted in dark); the xterm theme's background is generated from the same token — a seam is a bug.
- The scrollbar is the only styled control inside: thin, cut into the terminal's ground.
- Switch of appearance is instant and complete: strip, ground and terminal theme change together.

### The pane form (2026-09-18)

- **Up to four.** `.tui-panes` is the grid; `tui-panes--2` splits into columns, `tui-panes--3` keeps the
  two columns and the third frame spans the whole second row, `tui-panes--4` is the 2×2. One pane needs
  no modifier. The arrangement is identical in both modes. A fifth pane does not exist: the page does not
  offer the act, and the design has no layout for it.
- **The focused pane wears the accent edge** (`tui-term-wrap--focus` on the frame, its strip label at
  full ink) — the same signal the active row wears. Exactly one pane is focused; it is the pane that
  takes the keyboard. Focus is never shown by colour alone: edge + the label's weight.
- **The strip speaks the pane's own state** — the bar's own triple encoding (dot + word + weight) at
  `--tui-t-meta`, sans, at the right edge: `running` · `attaching…` · `disconnected — retrying in 4s` ·
  `exited (1)`, with the bar's state classes (`tui-status--warn/--dead/--error`). An unfocused pane that
  dies must say so without being clicked. The strip label ellipsizes; the state and the × never do.
- **The × closes the pane, it does not end the session.** One bare × (`tui-term-x`, the Filter's own
  clear form) in the strip's trailing edge, with that sentence as its title. Ending a session stays the
  bar's own `End session`, and it acts on the focused pane only.
- **The strip carries maximize/restore (2026-09-19).** `tui-term-max`: one bare ⤢ in the ×'s own form,
  one step ahead of it in the trailing edge, its title the whole sentence — *maximize — this pane fills
  the grid*; while its pane is maximized the same control wears ⧉ and *restore — back to the split*. It
  adds `tui-panes--max` to whatever arrangement the grid carries and `tui-term-wrap--max` to its own
  frame; every other frame is hidden, never closed — each keeps its session, its socket and its
  scrollback, and is repainted where it was left when the split returns. Maximizing focuses its pane (a
  hidden pane never holds the keyboard), the maximized pane is part of the saved pane set, and the
  control is **not drawn while only one pane is open** — there is nothing to maximize to. A hidden pane
  is never refit (a 0×0 fit crushes its PTY); it is repainted when it returns.
- **The bar speaks for the focused pane**: its status line, origin and controls (Reconnect · End session ·
  Copy link) describe the pane that has the keyboard, exactly as they described the only pane before.
  A page-level notice (token, link, upload) stays the page banner's; a notice about a session is the
  focused pane's and lands in the same banner, where it always did.
- **A pane that cannot be opened is stood in for in its own cell**: the continue/fork panel (the
  `.tui-empty` form) replaces that pane's `.tui-term` — never the whole grid — so the other panes keep
  running. The empty state (`#empty`) stands in the grid's place only while no pane exists at all.
- **A pane repeats up to four times, so nothing inside it is addressed by id.** The page finds a pane's
  pieces by class within the pane element (`.tui-term`, `.tui-term-strip .t`, `.tui-status`, `.tui-term-x`,
  the fork notes), and the frame carries `data-pane`. Ids stay with page-level singletons (the bar, the
  banner, the list, the doors, the sidebar resizer `#split`).
- **Nothing is interactive until it can act**: the row action that opens a pane (`split`) is not drawn
  while four panes are open, the × is drawn on every pane because every pane has something to close, and
  the maximize control is not drawn while only one pane is open because there is nothing to maximize to.
