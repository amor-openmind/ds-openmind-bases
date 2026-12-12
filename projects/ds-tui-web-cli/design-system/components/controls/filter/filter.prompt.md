# Filter — list narrowing

Shipped layout — the row form (2026-09-16, `popup.dc.html`, direction A: the block is drawn only while
it holds something — a query word, a `#tag` predicate, the archived toggle — or while its door holds
focus; the page owns that fold, the component has no folded state):

```html
<div class="tui-filter tui-filter--row">
  <!-- the field with its own reset: the wrapper + the clear, drawn only while the field has content -->
  <div class="tui-find">
    <input class="tui-field" placeholder="filter — title / path / id / #tag" spellcheck="false">
    <button class="tui-find-x" type="button" title="clear the filter (Esc)">×</button>
  </div>
  <label class="tui-check on"><input type="checkbox" checked><span>show archived · 3</span></label>
</div>

<!-- with the tag index present, the strip takes its own line under the row (the `Tags` component);
     in the plain column form it sits between the field and the toggle -->

```

## Rules an implementer must not "improve" away
- **The shipped layout is the row form** (`tui-filter--row`, 2026-09-16, `popup.dc.html` direction A): the
  archived toggle shares the field's row. The block's **presence is its state** — drawn exactly while it
  holds something or was just opened at its door; clearing the last thing it holds (or leaving it with the
  pointer/keyboard, when empty) folds it away, and the door wears the hidden-archived count at rest
  (`filter · 3`) so a short list stays explained while the block is not drawn. The toggle keeps its own
  show/hide words, its count, its brightened on-state and its persistence — the row moves it, it never
  leaves the filter. The tag index, when one exists, takes its own line under the row.
- **The field carries its own reset** (2026-09-16, the filters canvas). `.tui-find` wraps the field;
  `.tui-find-x` is the clear — `×` U+00D7, the desk's `·` U+00B7 neighbour, never an icon — drawn **only
  while the field has content** (it cannot act otherwise) and **only inside the recess**, at the trailing
  edge. It clears **the whole query**: every word and every `#tag` at once, because the field is where
  that state lives. `Esc`, while the field has focus and content, is the same exit — both live or neither
  does. `mousedown` on the clear is prevented so the click never moves the caret out of the field, and
  focus returns to the field after clearing. A per-tag remove rides the tag index instead (the `Tags`
  component): the token owns its tag, the field owns the query.
- The archived toggle's label **carries the count** ("show archived · 3" / "hide archived · 3" — the verb
  flips with the state, so the label always says what the click does) and brightens (`tui-check.on`) when
  it is on. A hidden-rows toggle must always be able to explain a list that looks short.
- The filter matches **title, path and id**, plus `#tag` predicates (whitespace-split; every `#tag` word
  must match) — say so in the placeholder (`filter — title / path / id / #tag`); do not shorten it to "Search".
- The toggle state persists (localStorage) — the machine's operator expects their view to survive a reload.
- The filter is client-side and instant; it never issues a request per keystroke.
