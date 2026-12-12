<!-- @dsCard group="Pages" -->
# ASK: report.dc.html — the page canvas this project is missing

> **Paste the block below into design system on this project to author the canvas.** Everything under
> it is the evidence the ask rests on: what was measured, what Jev decided and why, and what the
> served page does today. The lane composed the served page from this system's components; nobody has
> authored the PAGE. Jev ranked this first over three alternatives
> (`cliweb.fleet-report.next-action.round3` → `canvas_from_design`): *"every further change widens a
> design the lane composed rather than one Design authored."*

```
Author report.dc.html for this project — the fleet request report served at /report on macmini's
cli-web. It is the one page here with no terminal on it: a status board over every request submitted
to every cli-web, on every machine, in every harness.

Use this system only. The page is two columns, as app.dc.html is: the sidebar and the main column,
with the resizer between them.

SIDEBAR, top to bottom
  · the head: mark, "Fleet requests", a pause/resume button, the machine pill
  · FleetLine, four facts in fixed order: 4705 requests · 99 live · 58 blocked (raising its voice) ·
    0 unreachable
  · the Filter block in its row form: the field (placeholder "filter" — measured, it holds 13
    characters), the archived door ("show archived · 2251"), and the Tags index below them carrying
    THREE axes, wrapped over four lines:
        machine:macmini 1222   machine:om-26 846   machine:om-23 386
        harness:codex 1952     harness:claude 502
        state:stuck 31         state:blocked 12    state:running 3
    A lit token wears its × and its click removes it. This is the page's one design system question —
    see (A) below.
  · a scrolling list of fact sections, each head-first: cli-webs (3) · decisions (82) ·
    provenance (4) · tickets (24) · projects (24) · seats (5) · lifecycle (6).
    These STATE and never act; the index above is the only surface that narrows.

MAIN COLUMN
  · the StatusBar: the posture word ("degraded", in warn ink), then "4705 requests · 3 cli-webs ·
    3 harnesses · every 10s", then the appearance group and "refresh now"
  · the Banner, drawn only when it can act
  · one scrolling list: a SectionHead per machine × harness cell ("macmini · claude", "53 of 780"),
    a group label row inside it ("live · 16"), then SessionItem rows carrying the source wash, the
    dot, the title, the harness/seat/machine chips, and the split meta line whose state word never
    truncates — "· live" here, "· live on om-23" for another machine's request, "· last known" for a
    machine that has stopped answering.
  · under a judged row, a SupervisionLine: "running · jev" then "· fresh · dec_5bf4be89 · code said
    running". No line where there is no reading.
  · the last row explains itself: "+ 2214 more match — narrow further".

THE FIVE POSTURES, which are the page's conditional design. Jev judges one per pass; it chooses the
section order and the cadence, and nothing else:
  CALM 60s — live, then what was touched today, and nothing else
  ACTIVE 10s — live first, then what needs a person
  BLOCKED 30s — held first, then silent, then live
  DEGRADED 10s — the capability that cannot be read, stated once; live; the rest
  UNREACHABLE 10s — the machine that went dark first, its rows carrying no reading

Draw the canvas as this project draws them: numbered sections, each with the frame on the left and
the rules an implementer must not improve away on the right, and a closing note on where the data
comes from.
```

# Request report — every request, every cli-web, every machine, every harness

**A page requirement sent to design system, 2026-09-19.** The page exists and is served at `/report`
on macmini's cli-web, composed from this system's own components only. Nothing in it was authored by
the implementation lane: this file is the ask for the page-level canvas that does not exist yet. Ali named the live pages
project on 2026-09-19: **TUI Web CLI Pages `95b5de11-2b4c-4189-bf43-3ba10099acf0`** (the id the
system's README still carries, `2c7084db-…`, answers 404 under `ali.m`). The same ask is filed there.

⚠ **A drift worth one look before authoring.** The pages project's `_ds/` copy carries **17**
components; the repository checkout `~/Codes/claude-cli-web-repo/design` carries **20** — it has
`FleetLine` and `SupervisionLine`, and a `supervision.dc.html` canvas (TKT-10188, 2026-09-19) that the
pages project does not. This page is composed from those two components, so either they belong in the
system here, or this page's fleet line and per-row reading need an authored home.

## What it is for

Ali's words: *"status of the requests to all cli webs in all the machines in all the harnesses, it
should be informative as possible"*, *"reactive html format autoupdate in interval"*, *"conditional
design and be dynamic using jev"*.

A **request** is a work request — a session lane submitted to a cli-web — not an HTTP call. No
cli-web counts HTTP calls and none was given one (Jev `dec_55c4d8652ace42ad8ed4790029af`).

## What the page holds, and the measurement behind each part

| part | measured basis (2026-09-19, macmini) |
| --- | --- |
| requests, deduplicated | 7507 rows returned by three cli-webs carry 4710 distinct ids: 37% are mirrors of each other |
| machine × harness spine | 6 of 9 cells hold requests; at a 240-row page that is 5 headings, one per 48 rows |
| a harness hosted nowhere | opencode is governed on every harness and hosted by no cli-web: one line, never a heading |
| services | three builds differ (`9b1b4616b494` / `f3fd0f92cf99` / `a74bfcb7a2b9`); om-23 refuses a query-parameter token; two of three answer 404 for `/api/system-one` |
| decision records | 81 lanes on macmini (19 decided, 15 unresolved, 47 unavailable); **unreadable** on the peers, which is not the same as none |
| rollups | 24 tickets, 24 projects, 12 seats, 5 lifecycle words |
| unclassified | 173 of macmini's 778 claude requests: not live, not archived, untagged, under 7 days — nothing on disk says how they ended |
| archived | about half of every machine's rows |

## The conditional part — what Jev decides and what the page does with it

Jev is asked, server-side and throttled (one `decide-batch` process measured at 9.37 s wall, ~$0.00004
a decision), for **one fleet posture** and **a state for each live-or-recent request**. The page is
arranged by the posture; it never computes one of its own.

| posture | what the page leads with | cadence |
| --- | --- | --- |
| `CALM` | live, then what was touched today; nothing else | 60 s |
| `ACTIVE` | live first, then what needs a person | 10 s |
| `BLOCKED` | held first, then silent, then live | 30 s |
| `DEGRADED` | the capability that cannot be read, stated once; live; the rest | 10 s |
| `UNREACHABLE` | the machine that stopped answering first, its rows carrying no reading | 10 s |

`STRAINED` was refused: nothing on this fleet measures strain (no cpu, memory, queue depth or account
window), so its variant could never be chosen on evidence.

Row states: `RUNNING`, `WAITING_ON_HUMAN`, `BLOCKED`, `STUCK`, `DONE`, `ABANDONED`. `LOOPING` was
refused — no endpoint exposes a size-over-time series, so it could not be told from `RUNNING`.

## What the implementation bound, and to which of this system's parts

* **FleetLine** — four facts, fixed order: `requests · live · blocked · unreachable`, the blocked count
  raising its voice while it is not empty; `--down` with the failure's own words when the report route
  itself stops answering.
* **SectionHead** — one heading per machine × harness cell, `machine · harness` with the count of what
  is shown.
* **SessionItem** — the row: dot (filled attached · ringed live elsewhere · hollow not live), the title,
  the harness/seat/machine chips, and the split meta line whose state word never truncates.
* **SupervisionLine** — the judged reading: head `<state> · jev`, circumstances `fresh|cached ·
  <decision id> · code said <label>` — so Jev's reading and the deterministic one disagree in public,
  which is this system's own stated point. **No line at all** where there is no reading, and every row
  of an unreachable machine loses its line in the same refresh.
* **Banner** — one statement, only when it can act: the unjudged posture and its reason, or the machine
  that stopped answering, each carrying `read the fleet again now`.
* **Filter** (row form) with the archived door — `show archived · n`, drawn only while something is
  hidden behind it.
* **StatusBar** — the posture word (`--warn` for blocked and degraded, `--error` for unreachable,
  `--dead` for calm), the totals, and the cadence the posture chose.

## What this ask needs from design system

1. **The page-level canvas** — this composition as a `.dc.html` in the pages project, so the
   arrangement stops being a lane's reading of `app.dc.html` and becomes an authored page.
2. **The five posture variants, drawn.** They are implemented as section order and membership plus one
   notice line (Jev `order_plus_statement`). If the system wants a sixth expression for any of them,
   it belongs here, not in the page's script.
3. **The unclassified group.** Its word is `unclassified` and it states its own explanation line. Is a
   group with no dot and no reading the right shape for "nothing says how these ended"?
4. **The provenance section** in the sidebar — read age, judged age, the cadence table, the mirror ages
   behind every figure. It is currently four plain rows; it has no authored form.
5. **Whether a second page-level fact line is owed.** FleetLine's four facts cannot carry the
   deduplication (2690 copies removed), the judged-rows-per-pass (12), or the unreadable-capability
   count. They sit in the sidebar today.

Refused on purpose, and not to be "improved" back in: no tiles, no charts, no meters, no sparklines,
no second badge family, no colour outside the accent and the notice tints, no glyphs, and no number
kept from a document that has stopped being true.


---

# Round two — what Ali rejected, what was measured, and what this now asks of design system

**Ali, 2026-09-19, verbatim:** *"design is not from design system, ideas and design not satisfying,
loop more contexts, more classifications and better jav decisions and ides. left side list ae not
functional, no filter prompt existing for sessions, many other problems"*.

Every item below was measured on the rendered page, put to Jev as a nested classification, and
re-measured until it decided. The page now behaves as stated; the **ask** is the two items in §D.

## A · The filter was answering 18% of its own question

Measured in the browser: the query `hbdev-3087` matches **11** requests across the fleet. The page
answered **2** — it filtered in the browser over the 240 rows it had been sent — and then printed
*"filter to narrow"* underneath. Jev (`dec_695c65d58703471db09df4f6d0fd`, chosen over four
alternatives including "send everything" and "just fix the sentence") moved filtering to the server:
one grammar — bare words, `#tag`, and `machine:`, `harness:`, `state:`, `seat:`, `ticket:`,
`archived:` — applied over all 4699 requests in one 21 ms pass, answering with the matching rows, the
**true match count**, and the index recomputed under the same query.

## B · The left column: what acts, and what does not

| part | verdict | why |
| --- | --- | --- |
| machine · harness · state | **act** — index tokens under the filter field | the page's spine; "every stuck request on om-23" was unanswerable by any route |
| tickets · projects · seats · lifecycle | **state**, never act | two surfaces that both narrow would be two filter states |
| cli-webs · decisions · provenance | **state**, never act | FleetLine's rule: a fact line is not a toolbar |

The index is the authored **Tags** index applied to three axes: word · count · `×`, one button,
clicking writes its predicate into the same field, the lit token wears its remove, focus returns to
the field, and a token whose count is zero is never drawn. Its count is *what the list would hold if
this token were added* — measured: under `state:stuck` the machine tokens read 12 / 6 / 13 against
1642 / 1197 / 1860 fleet-wide, and five of the six state tokens would lead nowhere.

Of the states, only **work still in play** gets a token — `running`, `stuck`, `blocked`,
`waiting_on_human`. Count-descending order would otherwise put `abandoned 1850` and `unclassified 517`
first: on this page a big count means old work, not important work.

## C · The other measured defects, now fixed

- **`live elsewhere` on the machine's own page.** All 33 live macmini rows read "elsewhere" — the
  session list's word for "not in this tab's terminal", and a report has no terminal. Now `live`, or
  `live on om-23`.
- **Every left-column line was cut** at the 312px default ("build d8bbf76533af · 322…"). Jev: the
  lines were the problem, not the column. Each row is now head-first, with the circumstances on the
  annotation line that is built to yield.
- **The placeholder never survived.** Measured: the field renders ~120px and holds **13 characters**.
  It now says `filter`, and the grammar teaches itself — the first token click writes
  `machine:macmini` into the field in front of the reader.
- **A machine that stopped answering dropped its requests from the fleet.** Now each machine's last
  good answer is carried, its rows say **`last known`**, and they lose their Jev reading in the same
  refresh.

## D · What this asks design system for

1. **The page canvas itself** — `report.dc.html` in this project. Everything above is composed from
   this system's components under its fifteen rules, but the composition has no authored canvas.
2. **The index that serves more than one axis.** The `Tags` index was authored for one axis of tag
   tokens, where three or four was the whole strip. Measured here: 8 tokens totalling 806px inside a
   287px strip — **3 visible, 65% behind the scrollbar the component deliberately hides**. Wrapping
   costs 73px in a column that already scrolls, so the page sets `flex-wrap: wrap` on
   `.tui-filter--row .tui-tagbar` — **the one composition rule it sets over a component, and it sets
   no other.** Either the component should wrap when it serves several axes, or this page needs a
   different index; that call is design system's, not the lane's.
