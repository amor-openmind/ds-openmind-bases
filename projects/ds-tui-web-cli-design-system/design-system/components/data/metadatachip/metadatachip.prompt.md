# MetadataChip — origin chips on a session row

```html
<div class="tui-chips">
  <span class="tui-chip tui-chip--claude" title="design system session">claude</span>
  <span class="tui-chip tui-chip--prof" title="profile — the transcript lives in C:/Users/Ali/.claude">claude-primary-iso</span>
  <span class="tui-chip tui-chip--host" title="served by om-23 as Ali — the session runs on this machine">om-23</span>
</div>
```

Modifiers: `--claude` · `--codex` (harness, tinted) · `--prof` (neutral) · `--host` (cool blue).
Every chip may carry a `title` — the tooltip is where the long form lives.

## Rules an implementer must not "improve" away
- Order is fixed: **harness · profile · machine**. The same three positions on every row, so a column of
  rows scans vertically.
- A chip is **ink + hairline + tint** — a pill: each family is a token triple (ink, `-bg`, `-line`), one set
  per mode. The harness pair is the system's only tint outside the accent; claude is warm, codex is cool —
  that is the whole distinction.
- Chips are `--tui-t-micro` (10px) and never wrap their own text (`white-space: nowrap`); the row wraps
  instead.
- A chip that would say nothing (no profile known, machine unset) is **not rendered** — the row drops it
  rather than showing an empty chip or a "—".
- The chips line sits between the title line and the meta line; a row without chips shows two lines.
