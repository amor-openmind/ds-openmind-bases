# Popover — a raised frame anchored to its door

```html
<!-- the door (a secondary --sm button) opens it; the popover is nested in the positioned anchor -->
<header class="tui-side-head">
  ··· <button class="tui-btn tui-btn--sm" type="button" aria-expanded="false" aria-controls="newpop">New</button> ···
  <div id="newpop" class="tui-pop tui-pop--head" hidden>
    <div class="tui-new">…</div>     <!-- the block that lives here -->
  </div>
</header>
```

Shown by removing the `hidden` attribute; the anchor carries `position: relative`. One anchor rule
exists, `--head` — below the head, between the head's own insets.

## Rules an implementer must not "improve" away
- **Raised frame, nothing new.** `--tui-card` ground, one `--tui-hair`, `--tui-shadow` (the system's
  one shadow — rule 2 permits it on raised frames exactly here), radius `--tui-r-2`, padding `--tui-s-3`.
  No new colour, no new token.
- **Anchored to the door that opened it** — never centered, never draggable, never resizable. The frame
  spans the column between the head's insets; the sidebar's own `overflow: hidden` clips it inside,
  which is the intent.
- **Non-modal: no scrim.** The desk is not dimmed and the terminal is never covered by a veil; the
  DropOverlay (`z-index: 10`) draws above every popover and stays the page's only claimed-window surface.
- **Escape and click-out dismiss it** — `pointerdown` outside the popover and outside its door. Focus
  moves into the popover on open (the block's first control) and **returns to the door on Escape**, so
  tabbing never falls to the document.
- **One at a time** (the page's law): opening a door closes the other's surface. No entrance motion —
  the chrome stays quieter than the terminal.
- **A start in flight holds it** (the page's law): while the block's act is busy, dismissal is deferred —
  the block's own reporting line inside is the act's seat (the in-flight law). Success closes the
  popover; a failure keeps it until dismissed.
- **A door is never hover-only and never a glyph**: it reads `New`, the way row actions read `pin`.
- Accessibility: the door is a real button with `aria-expanded`; the popover takes no dialog role — it
  is a non-modal disclosure, entered by pointer or keyboard alike.
