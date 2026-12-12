# Tags — the operator's own words on a session

```html
<!-- in the row: after the cwd, before recency; the filter's own tags first, then ticket keys, then the rest alphabetical -->
<div class="tui-meta">C:/om/Codes · <span class="tui-tag">#hbdev-2990</span> <span class="tui-tag">#design</span> <span class="tui-tag tui-tag--over" title="also tagged: gate15">+1</span> · 4m · 512KB · attached</div>

<!-- editing, in place of the meta line (the row action `tag` opens it) -->
<div class="tui-tagedit">
  <input class="tui-field" value="gate15 design" spellcheck="false" placeholder="tags — space separated">
  <span class="tui-tag tui-tag--sug" title="found in the title — click to add">#hbdev-2990</span>
</div>

<!-- the index, inside the filter block, under the field; a lit token wears its remove -->
<div class="tui-filter">
  <input class="tui-field" placeholder="filter — title / path / id / #tag" spellcheck="false">
  <div class="tui-tagbar">
    <button class="tui-tagbar-t on" type="button" title="remove #gate15 from the filter"><span>#gate15</span><span class="tui-tagbar-n">12</span><span class="tui-tagbar-x">×</span></button>
    <button class="tui-tagbar-t" type="button"><span>#design</span><span class="tui-tagbar-n">4</span></button>
  </div>
  <label class="tui-check"><input type="checkbox"><span>archived · 3</span></label>
</div>
```

Modifiers: `tui-tag--over` (the `+n` count) · `tui-tag--sug` (an unheld suggestion) · `tui-tagbar-t.on` ·
`tui-tagbar-x` (the remove on a lit token).

## Rules an implementer must not "improve" away
- **A tag is text, never a chip.** The origin chips own harness · profile · machine, and a second badge
  family was refused when origin treatment was decided (2026-09-16). No tag colour, no tag glyph, no
  icon: the sigil is the ASCII `#` and the only tint on the row stays the harness pair.
- **A tag never moves a row.** Sections stay harness-based; the pinned group stays the only relocation
  gesture. A tag is a filter and a token, not a place — one session renders in exactly one group.
- **Row tokens**: written `#tag` (lowercase, `[a-z0-9][a-z0-9._-]*`), placed after the cwd and before
  recency. **At most two plus `+n`**, in three groups: tags matching the active filter first, then
  ticket-key-shaped tags (a letter-led word ending `-NNNN`, `hbdev-3038`), then the rest —
  alphabetical within each group; the overflow token's `title` lists the ones it hides, in the same
  order. No tags on the row means no tokens at all — never an empty cluster, never a placeholder.
- **Every row the page draws wears them** (2026-09-16, `states.dc.html` §08): the store's own row,
  the live rows of the fallback list (drawn when `/api/store` does not answer — the page keeps its
  last good answer, so tags already known do not blank) and a session the store has not scanned yet
  (`(starting…)`). A live row's tags are the store rows' own, matched by the CLI session id
  (`storeId`); an id the store does not hold draws no tokens — the starting row grows them in place
  the moment the store scans it.
- **The index is the only surface that acts**, and it is absent while no tag exists (rule: nothing is
  interactive until it can act). Its count is what the row count would be if this tag were added to the
  current filter — the filter's own tag words set aside, the archived toggle applied; tags whose count
  is 0 are not drawn. Order: count descending, then alphabetical.
- **Clicking an index token toggles its `#tag` in the filter field** — it types into the same field, so
  there is exactly one filter state and one place it lives. The on-state is brightened ink + weight
  (the `.tui-check.on` pattern), never a fill and never the accent.
- **A token that is on wears its own remove** (2026-09-16, the filters canvas): the lit token reads
  **word · count · `×`** — `.tui-tagbar-x` — all inside the same one `<button>`, so the whole token is
  the target and the sign says what the click does. The `×` is drawn **on the lit token only**: an idle
  token adds, a lit token removes. At rest it is one step under the token's ink (`--tui-faint`), full ink
  on the token's hover — always drawn, never hover-only (a token that can act shows that it can; touch
  has no hover). The sign is `×` U+00D7 — Latin-1, the meta line's own `·` U+00B7 is its neighbour —
  never an icon, never an SVG, never coloured.
- **Removing a tag returns focus to the filter field** — the click (or Enter) re-renders the index, so
  focus is placed in the field explicitly rather than falling to the document. Typing continues where the
  filter lives. Removal edits the query only; it never touches a session.
- **The whole-query reset lives on the field, not here** — the field's own `×` (`Filter` component,
  `.tui-find-x`) clears every word and tag at once. Two scopes, two surfaces: the token owns its tag, the
  field owns the query; neither duplicates the other.
- **The editor is a field, not a dialog.** The row action `tag` swaps the meta line for a
  `.tui-field` (space-separated tags, spelled as stored). Enter or blur commits, Esc cancels; each
  commit persists on its own. A suggestion (a Jira-key-shaped token found in the title) is offered
  beside it as a click-to-append — offered, never written: the vocabulary is the operator's.
- **An open editor survives a list re-render.** The list refreshes on store changes; the editing row's
  id lives in page state and the editor is re-opened after a render rather than being torn down
  mid-edit.
- **Filter semantics**: whitespace-split. Words beginning `#` are tag predicates and all of them must
  match (AND); a lone `#` matches every tagged row. Other words match title / path / id as they always
  have. The placeholder says so: `filter — title / path / id / #tag`.
- **Tags survive archive** (like pins): an archived row keeps its tags, counts it only while the
  archived toggle is on, and still offers `tag` — editing a word is not a placement change.
- Tags are this service's **view state, per machine** — `tags.json` beside `archived.json`, keyed
  `<kind>:<id>`. They are never written into the CLI's stores or the desktop rosters.

## Implementation hooks — AS IMPLEMENTED (CLD-10181, 2026-09-16, commit 9374644)

Verified live on both machines (om-23 `storeTags: true` after its restart; om-26 11:21:49Z boot with a
real tag round-trip: POST → `tags:["probe"]` → the row carried `tags: probe` → cleaned). Nothing renders
when the server does not serve tags or a row has none — the row is then identical to today's.

- **Server**: `POST /api/tag {kind, id, root, tags:[…]}` — set semantics, 200 with the normalised
  array; `tags.json` beside `archived.json`, keyed `<kind>:<id>`, holding `{at, title, tags}`;
  `/api/config` → `storeTags: true`; every `/api/store` row carries `tags: []`. The codex server is the
  same, keyed `codex:<id>`.
- **Page**: `#tagbar` inside `.tui-filter` between `#filter` and the archived toggle (buttons
  `.tui-tagbar-t` / `.tui-tagbar-n`, count-desc, hidden with no tags); a leading `tag` action in the
  rows' `actions` array (before `pin|unpin`); the editor is `.tui-tagedit` in the meta line's place
  holding one `.tui-field` plus an optional `.tui-tag--sug`; row tokens are `.tui-tag` inside the meta
  line (max two + `.tui-tag--over`); the filter keeps `#filter` and its `#words` are the predicates.
- **Two additive deviations from the reserved list, both accepted**: the empty-filter message reads
  "nothing matches" when only tag predicates are present, and the editor's suggestion is derived from
  the ticket key in the title (lowercased).
