# NewSession — the start block

```html
<div class="tui-new">
  <span class="tui-cap">Start a session on</span>
  <select class="tui-select">
    <option>Claude · gateway</option><option>Claude · ali.m</option>
    <option>Claude · alireza.morabbi</option><option>Codex · alireza.morabbi</option>
  </select>
  <input class="tui-field" placeholder="working directory — default C:/om/Codes">
  <button class="tui-btn tui-btn--primary">Start session</button>
  <div class="tui-note tui-new-note">resuming 17cbee…</div>
</div>
```

## Rules an implementer must not "improve" away
- **The target is the ONLY harness difference in the UI** (direction B, Ali 2026-09-16). One select, the
  four fixed entries in this order; no per-harness blocks, no separate pages. The entries are built from
  what the server advertises (`/api/config` targets) — a target it cannot spawn is not offered, because
  a control that cannot act is not drawn.
- The note line is **always rendered** (empty when quiet); it never causes the block to jump when it fills.
- One field, one button. No options this block does not honour (no model picker, no name field).
- The button takes `--tui-primary-bg`: dark ink on the light desk, the accent in the dark — the mode owns
  the primary, the component never hard-codes a colour.
