# Drop overlay — file drag target

```html
<div class="tui-drop"><div class="tui-drop-in">
  <div class="tui-drop-t">drop to attach</div>
  <div class="tui-drop-d">the file's path is typed into the prompt — press Enter yourself</div>
</div></div>
```

Shown by adding `tui-drop--shown` (never `style.display`).

## Rules an implementer must not "improve" away
- The accent is a **dashed boundary**, never a fill: the window is being claimed, not decorated.
- The sub-line states the contract: the path is *typed*, Enter is *yours*. Keep that sentence — it is the
  difference between an attach and an accidental send.
- Shown only while a session is attached and alive; otherwise the overlay answers a drag with the banner
  ("Attach a file after a session is running").
- Drag-leave hides it only when the pointer leaves the window (both coordinates zero), not on internal moves.
