# Resizer — the sidebar grip

```html
<aside class="tui-side">…</aside>
<div id="split" class="tui-split" title="drag to widen the list — double-click to reset"></div>
<main class="tui-main">…</main>
```

Dragging state is a body class: `tui-dragging` (accent line, col-resize cursor, terminal pointer-events off).

## Rules an implementer must not "improve" away
- The grip is **6px wide and mostly transparent**: a hairline drawn where the sidebar's border would be.
  It is not a divider box and never takes a fill.
- The accent appears only while hovered or dragging — at rest the grip is the same line the sidebar edge
  used to draw, so nothing changes visually until it is used.
- Bounds are `--tui-side-min` (220) to `innerWidth − 320`: the list never collapses, and the terminal
  always keeps a usable width. Double-click resets to `--tui-side` (288).
- The chosen width persists (localStorage) — it is the operator's layout, not a transient state.
- While dragging, the terminal does not take pointer events: a drag across it must never select text.
