# Sidebar — session column

```html
<aside class="tui-side">
  <header class="tui-side-head"><span class="tui-mark">&gt;_</span><span class="tui-brand">CLI sessions</span>
    <button class="tui-btn tui-btn--sm" type="button">New</button>
    <button class="tui-btn tui-btn--sm" type="button">filter</button>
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
- **The two doors sit in the head** (popup.dc.html, direction A, 2026-09-16): **New** opens the start
  block's `Popover`, **filter** unfolds the Filter block. Both are secondary `--sm` buttons — the page's
  one primary lives in the start form and nowhere else — and both are always drawn: a door is never
  hover-only, and no glyph stands in for its word.
- **The head is the Popover's positioning context** (`position: relative`); the popover is nested in it
  and the column's own `overflow: hidden` clips the frame inside the sidebar, which is the intent.
- **The brand yields first**: `min-width: 0` + ellipsis, so dragged narrow the product's name truncates
  before any door or the machine pill ever moves or wraps.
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
