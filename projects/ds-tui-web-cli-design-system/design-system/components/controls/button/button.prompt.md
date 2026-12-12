# Button — primary · secondary · small

```html
<button class="tui-btn tui-btn--primary">New session</button>
<button class="tui-btn">End session</button>
<button class="tui-btn tui-btn--sm">Reconnect</button>
<a class="tui-btn tui-btn--sm" href="…">unarchive</a>
```

Modifier `--sm` = micro size, caps. Works on `<button>` and `<a>` alike.

## Rules an implementer must not "improve" away
- **One primary per view.** It is the accent fill and means "start something" — on this page that is
  New session, and nothing else, ever. Banner actions are primary-*sm* only because they start a session.
- Secondary is the default: hairline on the raised ground. There is no "danger button"; ending a session
  asks in its own confirm, and the button itself does not wear red.
- Disabled is **unmade, not faded**: no fill, hairline border, faint ink. A faded accent still reads as
  "real" and invites the click.
- Radius is `--tui-r-1` (4px). An implementer who rounds buttons to pills has changed the instrument into
  a toy.
- Every control reaches `--tui-tap-min` on touch via `pointer: coarse`.
