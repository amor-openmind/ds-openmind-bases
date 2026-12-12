# ContextPanel — what the context proxy holds for the focused lane

```html
<div class="tui-ctx">
  <div class="tui-ctx-head"><span class="tui-cap">Context</span><span class="tui-ctx-now">Current context: 12.4k / 32.0k</span></div>
  <div class="tui-ctx-sec">
    <span class="tui-cap">Mandatory <span class="tui-ctx-n">2</span></span>
    <div class="tui-ctx-row"><span class="tui-ctx-id">urn:rule:harness-governance</span><span class="tui-ctx-why">rule · MANDATORY · loaded</span><span class="tui-ctx-tok">2.4k</span></div>
  </div>
  <div class="tui-ctx-saved">Context saved: <b>19.6k</b> of the budget unused · 41 recorded load(s) through the proxy, bypass 5%</div>
</div>
```

A read-only readout of one lane's context manifest. The head is a caption plus one sentence; each
disposition is a `.tui-ctx-sec` whose caption carries its exact count; the budget line closes it.

**Sections, in order:** `Mandatory` · `Selected by Jev` · `Summarized` · `Deferred` · `Rejected`.
A section with no rows is **not drawn** — an empty `Mandatory` heading claims a fact the panel does
not have.

**Row shapes.** A loaded row is `id · why · tokens` (`.tui-ctx-tok` is pushed right by `margin-left:
auto`). A summarized row's first run is the summary id and its why-run is `N source(s), verified`.
A deferred or rejected row is `id · reason` and carries no token run — there is no cost to report.
Rows beyond the cap are one `.tui-ctx-row.tui-ctx-why` line saying `+ N more`.

## Rules an implementer must not "improve" away

- **No state is ever drawn as a number.** A lane whose manifest the proxy has not recorded, a lane
  that has not learned its durable session id, a read in flight, an unreachable server and no lane at
  all are five different sentences, and the head prints the one that is the case. `0`, `—` and an
  empty panel are none of them: a figure that means "I could not find out" is a lie the whole panel
  exists to avoid. The same law holds for coverage — an unmeasured window is printed as
  `coverage NOT MEASURED in this window`, never as `0%`.
- **The panel only reads.** There is no control that admits, evicts, summarizes or forgets context,
  here or in the routes behind it. If a future change wants one, that is a new surface with its own
  design, not a button added to this one.
- **Counts are exact; rows are bounded.** A panel is a summary. The cap is on rows drawn, never on
  the count printed beside the caption, and when rows are withheld the panel says how many with the
  one `+ N more` line rather than silently showing a shorter list.
- **The id run is mono and yields last.** `.tui-ctx-id` is `flex: none` with its own ellipsis: what a
  row *is* is the thing a reader scans for and it is never the first thing the column eats. The
  `why` run yields first.
- **A sentence is sans, a figure is mono** (README rule 3). The head's sentence and the budget line
  are `--tui-sans`; ids, counts, token figures and coverage percentages are `--tui-mono`. The
  uppercase caption is the shared `.tui-cap`, not a private one.
- **The save line is not a win.** `Context saved: … of the budget unused` reports a budget, not an
  achievement, and it is not coloured, weighted or glyphed as one. The only thing on this panel
  allowed to take the warn ink is `.tui-ctx-bad` — an unmeasured window, an unreachable server.
- **The panel takes its height from the terminals.** `.tui-ctx` is bounded (`max-height: 44vh`) and
  scrolls; whatever hosts it must refit the terminals in the same breath the panel opens or closes,
  so the two never disagree about how much room is left.
- **Styling keys off no id.** The panel's root carries `.tui-ctx`; `#ctx` and `#ctxdoor` are the
  host script's hooks only, exactly as the page's other ids are (repo rule: ids for function,
  `tui-` classes for appearance).

## Reserved implementation hooks

- **Page fragment** — `public/context-panel.html`, spliced before `</body>` by `server.cjs` on a
  machine whose config sets `contextPanel: true`. It installs its own door (`#ctxdoor`, a
  `.tui-btn.tui-btn--sm` inserted before `#link`) and container (`.tui-ctx`, inserted before
  `#panes`), and it never edits the page itself. Its styles are delivered **into the fragment** by
  `scripts/inject-design.cjs` from this component's own sheet: a flag-off page is therefore exactly
  a page with no panel in it, which is what `scripts/check-context-panel.mjs` proves.
- **Routes** — `GET /api/context-manifest?session=<storeId>`, `GET /api/context-manifest?all=1`,
  `GET /api/context-coverage`, `GET /api/system-one`. All read-only, same-origin, and answering
  honestly where no data exists: `NO_MANIFEST` is a labelled state, and a missing CLI is a 503 with
  its reason, never a manifest of zeros.
- **Refresh** — on the click, on every focus change, and every 60 s while open and visible. The
  focused pane's durable session id (`p.storeId`) is the key: the PTY id is not, because it names
  whichever lane holds that address later.
