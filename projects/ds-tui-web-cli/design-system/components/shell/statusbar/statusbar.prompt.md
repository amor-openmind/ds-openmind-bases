# Status bar — the session's state line

```html
<div class="tui-bar">
  <span class="tui-status tui-status--dead">session exited (code 1)</span>
  <span class="tui-bar-sp"></span>
  <button class="tui-btn tui-btn--sm">Reconnect</button>
  <button class="tui-btn tui-btn--sm">End session</button>
</div>
```

Modifiers on the status text: `tui-status--dead` · `tui-status--warn` · `tui-status--error`; no modifier = running/idle.
The page toggles classes — it never sets `style.color`.

## Rules an implementer must not "improve" away
- State lives at the **left edge**, always in the same place, and is a word ("running", "exited (code 1)").
- Controls at the right edge exist only when they can act: Reconnect is hidden while connected, End session
  is hidden before a session exists (`hidden` attribute, not opacity).
- A transient message (input-not-sent flash) uses `--warn` and returns to the previous state; it never
  replaces the state permanently.
