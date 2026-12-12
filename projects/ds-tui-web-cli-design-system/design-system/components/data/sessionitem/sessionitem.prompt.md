# SessionItem — one session row

```html
<div class="tui-item tui-item--src-6 tui-item--active">
  <div class="tui-item-row"><span class="tui-dot tui-dot--alive"></span><span class="tui-name">Real Claude/Codex CLI sessions in TUI</span></div>
  <div class="tui-chips"><span class="tui-chip tui-chip--claude">claude</span><span class="tui-chip tui-chip--host">om-23</span></div>
  <div class="tui-meta">C:/om/Codes · 4m · 512KB · pinned · attached</div>
</div>
```

Dot modifiers: `tui-dot--alive` (attached here, filled + halo) · `tui-dot--live` (live elsewhere, ringed) ·
no modifier (exited/gone, hollow). Row modifiers: `tui-item--src-0…11` (the source ground) ·
`tui-item--active` · `tui-item--archived`.
Actions: `<button class="tui-item-btn">` buttons appended to `.tui-item-row`, in this order —
`pin` | `unpin` (only when the server serves pins and the row is not archived), then
`archive` | `unarchive` (Claude rows, when the server serves archive), then `split` (not drawn while
four panes are already open — the TerminalFrame's own law), then `desktop` | `take back` (a Claude row
whose host can change — the handoff rule below). All are the one `.tui-item-btn`
style; no action adds a new control, a colour or a glyph. While an act is in flight, that action
reads its verb + `…` and is `disabled` (the busy rule below).

**`split` (2026-09-18) opens the session beside the open ones**: a new pane in the TerminalFrame grid
(up to four), leaving the focused pane untouched — the plain click still opens *into* the focused pane,
which is what it always did. It is a view act, not a state act: nothing in the row's own drawing changes,
the session is not opened twice (a session already in a pane is focused, not duplicated), and the new
pane takes the keyboard. With four panes open the button is not drawn at all.

**`desktop` | `take back` (2026-09-18) changes which process HOSTS the lane** — this page's service, or
the desktop app on the same machine — because two hosts on one id is the failure this whole surface
exists to prevent. `desktop` is drawn where this service hosts the lane (its PTY stops first) and where
the lane is stopped; `take back` is drawn on the row the app itself holds — **hosting it, or merely
having adopted it**: the app keeps one roster entry per account/org it imported, and that entry is what
says the lane is its even when no process of its is running (2026-09-18, measured on om-26: the app had
adopted the lane, was not hosting it, and the row still offered `desktop`). **Handing a lane over does
not take it out of this list**: the row stays, and opening it shows a read-only view of the lane — a
viewer of this page's service following the transcript the other host writes — so the row keeps its
socket and whoever is watching keeps receiving. Nothing typed into that view reaches the lane; the
view's own words are terminal output, not page chrome. `take back` is the act that makes the lane
interactive here again, and it **leaves the app's list**: its roster copies are archived with the
release, so the row goes back to offering `desktop`. While the app holds it
the meta line's state word is **`in the desktop app`** — one more word in the set that ends the line,
beside `attached`, `on <machine>` and `live elsewhere` — and the dot is unchanged (`tui-dot--live`, a
lane live in another process). A lane a terminal owns, a lane outside the home store the app reads, an
archived row and another machine's row draw neither action: no act a control cannot perform. Neither
refusal guesses — one names the running turn, the other names the app that still holds it and the single
act that can end it.
Origin chips: the `MetadataChip` component, between the title line and the meta line.

## Rules an implementer must not "improve" away
- **State is triple-encoded**: dot + the meta line's word ("attached", "live elsewhere", "in the desktop app", "archived") +
  the row's own weight/tint. An implementer who reduces it to a coloured dot alone has removed two thirds
  of the signal for anyone with a colour deficiency — or in a screenshot.
- **Origin treatment, decided 2026-09-16** (the page's own behaviour lane asked for it; the answer is
  recorded here so it is not re-litigated): origin — harness · profile · machine — is its **own line**
  between the title line and the meta line, rendered with `MetadataChip`. It is *not* a meta-line prefix
  (the cwd and the state word already own that line, and a prefix would push the cwd past the ellipsis)
  and it is *not* per-section-head (one list carries several machines and profiles, so only a per-row
  line can say which). A row with no origin at all drops the line rather than showing it empty.
- The row is **title line, optional chips line, meta line** — every line single-line ellipsis. A row with
  no chips is two lines, not a row with an empty line. No dates as columns, no thumbnails; **the origin
  chips are the row's only badge vocabulary** — a second badge family (counts, status pills) is refused —
  and recency and size stay suffix tokens inside the meta line.
- The meta line always starts with the **cwd** and always ends with the state word when there is one.
  The operator's `#tags` (Tags component) sit immediately after the cwd on **every** row the page draws —
  store rows, the fallback list's live rows and a `(starting…)` session alike — whenever the store holds
  them for that row; a row whose tags are not known is the same line without tokens, never a placeholder.
- The action button appears on hover and stays on archived rows — unarchiving must not require a hover hunt.
- **An action in flight says its verb and goes unmade** (decided 2026-09-16, canvas `inflight.dc.html` —
  Direction A): while the server works an act, that row's action reads its verb + `…` — `pinning…`,
  `unpinning…`, `archiving…`, `unarchiving…` — and is `disabled`: the Button's own law (hairline, faint,
  no fill), kept **visible while busy** since the pointer may have left the row. The same word rides the
  meta line **in the slot its outcome will land** — `pinning…` exactly where `pinned` sits, `archiving…`
  last where `archived` sits — so the row still speaks after the pointer leaves; an attaching row says
  `attaching…` in the state word's place. The row itself never moves while its act runs — the group
  counts never run ahead of the fact — and the other action stays drawn as it was. No spinner, no
  colour, no new control: the word is the state.
- **Pinned, decided 2026-09-16** (design canvas `pinning.dc.html`): a pinned session **leaves its place in
  its harness group and lives in the Pinned group at the top of the list** — a session appears exactly once,
  and nothing is duplicated into both places. The row then says `pinned` in its meta line **immediately
  before the state word** (`… · pinned · attached`), so the line still ends with the state; the group head
  ("Pinned · N") is the second encoding and the third is its action reading `unpin`. No glyph, no chip, no
  extra colour, and no sort by pin time: **one ordering rule everywhere** — last change, newest first —
  so pinning moves a row up once and never re-flows the group again.
- An **archived row never offers pin/unpin**: pinning something you have just hidden is meaningless.
  A pinned session that gets archived keeps its pin on disk and shows inside the Pinned group only while
  the archived toggle is on, dimmed, with `unarchive` as its only action — one toggle rule for every group.
- Rows are the only place the accent tints a fill; the active row is the selected one, exactly one at a time.

## The active lane speaks (decided 2026-09-18, CLD-10199 — canvas `active.dc.html`, Direction A+B)

Ali, from the live page: *"not possible to understand which is the active session lane in the sidebar."*
The active row was colour alone (the accent edge and a 10–14% veil over its own wash), only the focused
pane's session wore it — so with up to four panes the other open lanes were indistinguishable from idle
rows — and at a narrow column the one word that could have said it was the first thing the meta line's
ellipsis ate. Three changes, one rule each:

- **The word.** The focused pane's session says **`on screen`** in the state slot; a session open in any
  other pane says **`in a pane`**; a session held here with no pane claiming it keeps `attached`. The
  words follow the panes the page holds (`paneShows(p, s)`), not the PTY's liveness — an exited session
  left on screen still says `on screen`, because the fact it states is about the view, not the process.
- **The weight and the ink** (the third leg of rule 5): the active row's title takes the 700 weight and
  its meta line `--tui-text` — the same ink the focused pane's own strip label wears.
- **The meta line is a lead, a middle and the state word.** Lead = cwd · #tags (yields first, then the
  middle) · middle = age · size · pinned (`padding-left: 1ch`, ellipsizes) · the state word
  (`padding-left: 1ch`, **never** truncates). The page emits
  `<span class="tui-meta-lead">` + `<span class="tui-meta-mid">` + `<span class="tui-meta-tail">` inside
  `.tui-meta.tui-meta--split` for every store row; a plain `.tui-meta` stays the one-run form for
  non-row uses. This is the design's own sentence — *"the line always ends with the state word"* —
  finally enforced: measured 2026-09-18, 10 of 10 drawn rows lost their state word at the 260px column
  before this rule, and a one-span tail still clipped at 220–260px (`· 14m · 17.4MB · pinned · on om-26`
  = 226px against a 182–222px box), which is why the word stands alone.
- Refused, recorded so nobody re-litigates: no second colour, no badge, no glyph, no pulsing; and the
  list never scrolls itself to reveal the active row (kept as a separate behaviour ask, never bundled).

## Source grounds (decided 2026-09-16, canvas `sources.dc.html` — Direction A)

- **Every row wears its source ground**: a wash keyed on `machine · harness · seat · cwd`, hashed
  (FNV-1a 32-bit, `% 12`) to one class `tui-item--src-0 … --src-11`, backed by
  `--tui-src-0 … --tui-src-11` (tokens/color.css, both modes). The page computes it as the row is
  built; nothing is stored, and the server needs no new field.
- **The ground is matching, not vocabulary.** Two rows with the same ground are one source; the
  *words* stay on the chips. A collision — two sources hashing to one wash — is admitted: twelve
  positions cannot promise uniqueness, and the chips still name the exact source.
- **States compose as veils, never as new colours.** Hover lays `--tui-src-veil-hover` over whatever
  ground the row has; the active row lays `--tui-accent-tint` over its wash and keeps the 3px accent
  edge; archived stays the row's own 0.62; a pinned row keeps its wash in the Pinned group.
  `--tui-active` is retired — the accent veil **is** the attached-row tint now, over the row's wash.
- **Nothing moves a row.** The ground is appearance: the filter, the groups, pin and archive behave
  exactly as before, and the chips keep their fixed harness · profile · machine order.
- The wash is the one sanctioned fill family besides the accent, the primary button and the notice
  tints (rule 2, amended for the list rows alone). It stays at row depth — a chip's chroma is the
  loudest thing on any row.

## Reserved implementation hooks

- **Page** — `sourceClass(kind, profile, cwd)` beside `provTags`: key =
  `[machine, kind, profile || '', normCwd(cwd)].join('|')`, FNV-1a 32-bit, `% 12`;
  `normCwd` = lower-case + `\` → `/` (one directory on Windows is one source). Applied to
  `itemEl`'s className for store rows, live "starting…" rows and the old-server fallback rows, from
  the same profile string the row's chips show.
- **Server** — none: `kind`, `profile` and `cwd` are already on every `/api/store` row;
  `machine` comes from `/api/config`.
- The class never rides the render signature (`sig`): it is derived from fields the signature already
  covers, so a refresh that skips a re-render also skips nothing visual.
