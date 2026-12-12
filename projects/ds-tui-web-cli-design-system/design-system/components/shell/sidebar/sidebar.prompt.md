# Sidebar — session column

```html
<aside class="tui-side">
  <header class="tui-side-head"><span class="tui-mark">&gt;_</span><span class="tui-brand">CLI sessions</span>
    <button class="tui-btn tui-btn--sm" type="button">New</button>
    <button class="tui-btn tui-btn--sm" type="button">filter</button>
    <button class="tui-btn tui-btn--sm" type="button">refresh</button>
    <span class="tui-host">om-23</span>
    <div class="tui-pop tui-pop--head" hidden>…</div>   <!-- Popover: the start block's home -->
  </header>
  <div class="tui-filter tui-filter--row" hidden>…</div>   <!-- Filter: drawn only while it holds something -->
  <div class="tui-list">…</div>     <!-- SectionHead + SessionItem, one merged list -->
</aside>
```

## Rules an implementer must not "improve" away
- The header carries the **mark, the product, the machine pill** — the machine is the fact that makes
  this machine's list this machine's list, and it is the same label the rows carry (`MetadataChip --host`).
- **The three doors sit in the head** (popup.dc.html, direction A, 2026-09-16; **refresh** added
  2026-09-22): **New** opens the start block's `Popover`, **filter** unfolds the Filter block,
  **refresh** asks for the list again. All three are secondary `--sm` buttons — the page's one primary
  lives in the start form and nowhere else — and all three are always drawn: a door is never
  hover-only, and no glyph stands in for its word. ⛔ **`refresh` is a word, never a ↻.**
- **`refresh` is the operator's own act, and it is the door out of a stale column.** It asks the
  daemon for the whole list again — the same ask every row action already pays for. It exists because
  the column's automatic half can stop: the daemon sheds a frame for a viewer that has fallen behind,
  and a viewer whose list answer was shed has nothing on screen that is still true. The operator asked
  for it in those words on 2026-09-22 (*"sidebar is not responsive and auto refreshed … add a refresh
  button for it too"*), after exactly that.
- **Door order is New · filter · refresh**, left to right, and it is the order of how far each one
  reaches: **New** makes a session, **filter** shapes which of them are drawn, **refresh** re-reads the
  set they are drawn from. The machine pill stays last and never moves.
- **`refresh` takes the disabled state only while there is nothing to ask.** Disconnected, the column
  has no daemon to re-read from, and the control that applies is the StatusBar's **Reconnect** — so the
  door is drawn disabled rather than removed, the same way **filter** is drawn disabled before the
  filter block exists. The design forbids a dead affordance; it does not forbid a stated one.
  ⚠ The door does not report freshness. Whether the list is behind is the StatusBar's sentence, where
  `disconnected` and `Reconnect` already live, and a door that also said it would be a second place to
  read one fact.
- **The head is the Popover's positioning context** (`position: relative`); the popover is nested in it
  and the column's own `overflow: hidden` clips the frame inside the sidebar, which is the intent.
- **The brand yields first**: `min-width: 0` + ellipsis, so dragged narrow the product's name truncates
  before any door or the machine pill ever moves or wraps. ⚠ A third door spends the brand's room, and
  at the 312px default with `filter` wearing a count the brand truncates early. That is the stated
  precedence working, not a defect: the doors and the pill are facts and controls, the product's name
  is the one label that may go.
- **One merged list** (direction B, Ali 2026-09-16): no Claude section and Codex section — one list ordered
  by last change, harness on the chips. The only exception is the **Pinned** group head above it.
- **At rest nothing sits between the head and the list**: the start block lives in its popover and the
  filter block is drawn only while it holds something or is opened from its door — the ~320px stack the
  column used to carry is gone (measured: header 49 + start 192 + filter 79).
- The list scrolls; the head does not, and neither does an opened filter block (it is not part of the list).
- Width is `--tui-side` (as flex-basis, so the Resizer can adjust it inline); below `--tui-side-min` is a
  bug, not a breakpoint.
- No shadows on the column: it is flush on the desk, separated by one hairline. (The popover's shadow is
  the Popover component's, not the column's.)
