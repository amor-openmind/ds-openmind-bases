# Banner — session-level notices

```html
<div class="tui-banner tui-banner--shown">This session has <b>exited</b>. Typing goes nowhere.
  <button class="tui-btn tui-btn--primary tui-btn--sm">Start a new session in C:/om/Codes</button></div>
<div class="tui-banner tui-banner--shown tui-banner--error">This server needs its token. …</div>
```

## Rules an implementer must not "improve" away
- **A banner that cannot say something actionable is not drawn.** Every banner either explains why input
  will not arrive (exited, refused, unauthorized) or carries the one button that resolves it.
- Amber (`--warn`) = state the user must know; danger (`--danger`) = the server refused, or auth is missing.
  Never decorative, never a success notice — success is visible in the list and the terminal.
- The resolving action is pinned to the right edge and stays specific ("Start a new session in <cwd>"),
  never a generic "OK" or "Dismiss".
- Text is mono 12px; `<b>` and `<code>` inside inherit the banner's ink. One banner at a time — a newer
  notice replaces the older, and reattaching the same live session clears it.
