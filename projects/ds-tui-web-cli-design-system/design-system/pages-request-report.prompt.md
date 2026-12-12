<!-- @dsCard group="Pages" -->
# Request report — every request, every cli-web, every machine, every harness

**A page requirement sent to design system, 2026-09-19.** The page exists and is served at `/report`
on macmini's cli-web, composed from this system's own components only. Nothing in it was authored by
the implementation lane: this file is the ask for the page-level canvas that does not exist here yet
(the pages project `2c7084db-37fb-40af-8467-c37c23f3253c` answers 404 under the `ali.m` account, so
its canvases could not be read or written from the lane that built this).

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
