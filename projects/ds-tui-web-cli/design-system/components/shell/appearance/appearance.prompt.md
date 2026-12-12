# Appearance — System · Light · Dark

```html
<span class="tui-appear" role="group" aria-label="Appearance">
  <button type="button">System</button>
  <button type="button" class="on">Light</button>
  <button type="button">Dark</button>
</span>
```

The page sets `data-tui-appearance="light" | "dark"` on `<html>`; **absent or `system` follows the OS**
(`prefers-color-scheme`). The choice persists in localStorage and the terminal theme switches with it
(the injector generates both themes from the two ANSI tables).

## Rules an implementer must not "improve" away
- Three segments, always in this order: **System · Light · Dark**. System is the default and is a real
  mode, not a label for one of the others.
- One control, one place: the bar. No second switcher in the sidebar, no per-page override.
- The active segment is filled with the primary ground; the others are hairlines on the panel. No
  icons, no sun/moon glyphs — the words are shorter than any icon and cannot be misread.
- Switching is instant and complete: every surface (chrome, list, terminal) changes together; nothing
  waits for a reload.
