# Empty state — the idle screen

```html
<div class="tui-empty">
  <div class="tui-empty-rule"></div>
  <p class="tui-empty-t">no session attached</p>
  <p>Pick a session, or start one. New sessions run in <code class="tui-code">C:/om/Codes</code> on the router's DeepSeek model.</p>
  <p class="tui-empty-hint">Attach a file by <b>dragging it onto this page</b> …</p>
</div>
```

## Rules an implementer must not "improve" away
- It answers three questions in order: **what is this** (title), **where do new sessions run** (cwd + route),
  **how do files get in** (hint). Copy for other machines (Codex) changes only the middle sentence.
- The engine prose is **sans at 13px**; only the title line is mono caps. This is the one surface where the
  system speaks in sentences, and sentences are not set in caps.
- It is swapped with the terminal frame via `hidden` — never stacked above it, never an overlay.
- No illustration, no logo, no big CTA. The page's primary button lives in the sidebar; the idle screen
  only says where it is.
