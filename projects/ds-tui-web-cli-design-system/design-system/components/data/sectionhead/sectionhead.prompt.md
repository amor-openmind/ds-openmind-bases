# SectionHead — the list's group label

```html
<div class="tui-sect">Claude sessions · 4</div>
```

## Rules an implementer must not "improve" away
- Label = **group name · count of what is shown**, mono caps at the micro size. A filtered list that
  cannot state its own size is a list you cannot trust.
- It is **sticky** inside the scrolling list: the group stays named while its rows pass under it.
- Groups appear only when non-empty; an empty group is not a heading over nothing.
- The empty-result row ("nothing matches “x”", "+ 12 older — filter to narrow") is a `.tui-item` with no
  dot and no meta — an explanation, not a session. It is never clickable.
