# Field — the mono input

```html
<input class="tui-field" placeholder="working directory (default C:/om/Codes)" spellcheck="false">
```

## Rules an implementer must not "improve" away
- Fields are **recesses**: ground `--tui-field` is darker than the panel. Never raise a field onto the
  raised ground — an input is an opening in the surface, not a chip on top of it.
- Mono at 12px, `spellcheck="false"` on every field: these carry paths and ids, not prose.
- The default cwd lives in the **placeholder**, never as pre-filled text (pre-filled text gets submitted
  by accident; a placeholder cannot).
- Focus = accent hairline + soft glow, defined once here. Pages do not add their own focus styles.
