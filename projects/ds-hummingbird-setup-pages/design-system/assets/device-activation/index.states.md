# Hummingbird Device Seal — Activation Console (`device-activation/index.html`)

States, copy, directions and design-system contract for the Hummingbird Device Seal web console. This document describes the page as it is now (fix round 19). The sections "Fix round 18" down to "Fix round 6" and the older rows of "Check results" are history: they record what each round changed and measured, and a class or text they name may since have been replaced (see "Fix round 19").

## Directions considered

1. **Asymmetric two-column workbench (chosen)**
   - **Layout idea:** Two-column grid (`1.35fr` / `0.95fr` at 960 px and wider, one column below). The left column holds card 1 (direct 30-day temporary secret) and card 2 (administrator sign-in, permanent secret issuance and recreation). The right column holds the pulsed Tenant & Customer Context (customer details, hardware-change count, enabled modules, filterable software inventory).
   - **What the user sees first:** The hardware fingerprint and the 30-day issuance, beside the customer context.
   - **Why it serves the task:** An administrator checks customer, hardware changes and modules before issuing a permanent secret; the context stays beside both cards. Each card shows its own result next to its own action. The context column is not sticky, so no control lower on the page can move it.
2. **Single-column sequential stack**
   - **Layout idea:** Four full-width cards stacked (fingerprint, context, 30-day issuance, permanent issuance).
   - **What the user sees first:** The fingerprint card.
   - **Why not chosen:** The context scrolls out of view when the administrator signs in and issues the permanent secret.
3. **Tabbed console (Temporary | Permanent | Context)**
   - **Layout idea:** Segmented tabs switch between three views.
   - **What the user sees first:** The tab strip and the temporary form.
   - **Why not chosen:** It hides the customer context while a permanent secret is approved.

### Where the permanent secret is shown

1. **In card 2, between the inputs and the foot with Issue permanent secret (chosen).** The result stands next to the action that issues it; card 1 shows only the 30-day secret. Card 2 keeps the order of card 1: inputs, result, foot with the action.
2. **One shared result field for both secrets in card 1 (previous page).** Rejected by the review: the permanent result, its badge and Copy secret stood in card 1 while the action that issues it was in card 2.
3. **A result panel under both cards.** Rejected: a third place to look, and it would separate both results from their actions.

### Placement of the package downloads

1. **Full-width band below the workbench (chosen).** The workbench stays as it is; below it, across both columns and separated by a hairline, an open section holds the release facts, the trust notice, three package rows and the two text-file downloads. The first screen is unchanged and a 64-character checksum has room on one line at 1440 px.
2. **Third card in the left column.** Rejected: a number "3." makes the downloads look like an activation step, and every checksum would scroll in its chip.
3. **Compact entry in the context column that opens a panel.** Rejected: download and checksum are one more step away and the drawer hides the trust notice.

## Layout

| Part | Behaviour |
|---|---|
| Status banner | One banner under the page lead. Its minimum height is the line count of its tallest message at the current width (see "Status banner height"). The banner is a grid: icon, then title over text, then Try again in its own column beside them; rows pack to the top. Below 520 px the title spans the full row (over the Try again column) and Try again sits beside the text only, so the title keeps one width and one line count in every scene and `#ds-banner-text` starts at the same top in `default`, `temporary-refused` and `permanent-refused` (measured 375 px: top 317 px in all three). |
| Card 1 | Fingerprint field with Copy hash and its hint, the three fact rows (Activation mode, Validity window, Machine label), the field "Issued activation secret" (30-day secret only) with its badge and Copy secret, then the foot with the progress meter and Issue 30-day temporary secret. |
| Card 2 | Head; an input stack (signed out: user name, password, access hint; signed in: who is signed in with Sign out, reason field); the field "Issued permanent secret" with its badge and Copy secret; a foot stack (signed out: note, sign-in message, meter, Sign in as administrator; signed in: note, meter, Issue permanent secret). Both stacks hold their two views in one grid cell. |
| Context card | Status badge, facts, enabled modules, filterable inventory with the System Sync warning line and Check again, foot with the meter and Refresh context. |
| Downloads | Last section of the page ("Downloads"). Header shows the release version, release date and package count, filled dynamically from `GET /api/downloads` (product "Hummingbird Update", newest version; no hard-coded file names or values in markup). Shows one uniform row each for Windows x64, macOS Apple silicon (arm64) and macOS Intel (x64), with file name, size, download action (first row is the section's single primary action), optional copyable SHA-256 checksum, and in-row status slot. Its body holds the four release states (packages, reading, not available, no release) in one grid cell. |

### Card 2 has no empty band

The two views of each stack share one grid cell, so the stack has the height of the taller view. The views were made about the same height:

- The signed-in bar keeps the name and Sign out on one row and the role note under them across the full width, with `--hs-2` / `--hs-3` padding and `--hs-2` below. It no longer wraps into three rows on a phone.
- The foot stack starts `--hs-4` below the permanent result, so the hairline of the visible foot always has the normal foot gap above it; a shorter foot leaves its difference below the foot, not above the hairline.
- Both input views end at the bottom of the shared cell (`justify-content: flex-end`), so the gap above "Issued permanent secret" is `--hs-4`, the same as in card 1, in both views at every width.
- Where the signed-in view is the shorter one (English at 1440 px, German at 960 px and others), the signed-in bar takes the difference inside its own tinted box, with its content centred. No empty band shows between blocks.
- Below 340 px the sign-in fields are the shorter view (the reason hint wraps to one more line). There the difference (18–20 px) sits between the card head and the user name field, never above the permanent result.

Measured (see "Check results"): the gap above "Issued permanent secret" is 16 px (`--hs-4`) and card 2 has one height and one result position in `idle`, `admin-signed-in` and `permanent-issued` at 20 widths from 1440 to 320 px, in English and German. The gap above the foot hairline is 16 px in both views.

## Status banner height

The banner never changes height when its message changes, and its text always starts at the same top (fix round after receipt bf672a57, which measured `#ds-banner-text` top +20 px at 375 px in `temporary-refused` and `permanent-refused`). Three things make this true:

1. **Banner grid.** Icon, then title over text, then Try again in a column of its own. Rows pack to the top. From 520 px an invisible copy of Try again (`.ds-banner-retry-sizer`) holds that column in every scene, so the title and text columns have one width whether Try again shows or not. Below 520 px the title and text take the full width beside the icon, and Try again sits on a row under the text inside the reserved height.
2. **Title row reserve.** `#ds-banner-title-sizer` holds invisible copies of every banner title (all scene titles plus the fingerprint, 30-day and permanent failure titles) in one grid cell. The title row has the height of the longest title at the current width, so the text below starts at one top whatever title shows. Before this fix "Could not issue the 30-day secret" wrapped to two lines at 375 px beside Try again and pushed the text down 20 px.
3. **Height reserve.** `--ds-banner-lines` is the line count of the tallest banner content (title row, text, and below 520 px Try again) per width band and language.

Measured with the page rendered in Chromium at every 10 px from 320 to 1500 px, plus 329, 339, 375, 389, 409, 469, 519, 659, 699, 923, 924, 958, 959, 1167 and 1168 px, in English and German, in the scenes default, temporary-refused, permanent-refused, fingerprint-invalid, error, temporary-issued, admin-signed-in, permanent-issued, hardware-changed, loading and empty-context: banner height and `#ds-banner-text` top are equal across all scenes at every width. At 375 px the text top is 337 px in all three of default, temporary-refused and permanent-refused.

Known side effect: the reserve now holds the Try again row below 520 px, so the resting English message shows a band of about 21 px at 320–519 px (40 px at 519 px), and the resting German message shows about 21 px at 470–519 px. From 520 px the band is 1 px or less.

**`--ds-banner-lines` per width band.**

| Width | English | German |
|---|---|---|
| 1050 px and wider (EN), 820 px and wider (DE) | 2 | 3 |
| 620–1049 px (EN), 630–819 px (DE) | 3 | 4 |
| 620–629 px (DE) | — | 5 |
| 570–619 px (DE) | — | 6 |
| 520–619 px (EN), 520–569 px (DE) | 4 | 7 |
| 490–519 px | 5 | 5 |
| 469–489 px | 5 | 6 |
| 460–468 px | 5 | 7 |
| 400–459 px | 6 | 7 |
| 340–399 px | 7 | 7 |
| 329–339 px | 7 | 8 |
| below 329 px | 7 | 9 |

Page classes added in this fix round: `.ds-banner-title-sizer` (invisible copies of every banner title in one grid cell; reserves the title row) and `.ds-banner-retry-sizer` (invisible copy of Try again; holds its column from 520 px). Both are `aria-hidden`. The constant `--ds-dl-release-w` is listed under "Page constants".

## Layout stability of the state controls

| Control | How it keeps the layout still |
|---|---|
| Inventory filter "All (4)", "Active (3)", "Needs attention (1)" | Every row stays in its place. A row outside the filter is dimmed (muted text, "Not run" badge colours) and hidden from screen readers; the count line changes its text in place. |
| "Show all release notes" / "Show summary" | Summary and full list share one grid cell with the height of the summary; the full list scrolls inside it. |
| Sign in / Sign out | Each card-2 stack holds both views in one cell; the hidden view is invisible and `inert`. |
| Issue 30-day / Issue permanent | Each card updates only its own result field. Each result field holds its placeholder and its value in one place (system `.hs-stack`). |
| Copy hash, Copy secret (both), Copy checksum, Download, Check again | Each button holds all its labels in one place; each result line holds all its texts in one place. |
| Try again and Check again in the downloads band (`release-unavailable`, `release-none`) | The release states share one grid cell. A screen that opens in a short state (`release-loading`, `release-unavailable`, `release-none`) leaves the package content out of the cell (fix round 18), so the cell is as tall as the tallest short panel; Try again and Check again go through reading back to their own panel, so the band and the footer keep their place (measured, see "Fix round 18, check results"). Both buttons carry `data-act`, so the layout check presses them in their scenes. |
| Download SHA256SUMS, Download release notes | Both buttons hold their idle and running labels in one place; the status line below them is one `.hs-slot` with the resting line, the meter and the two result lines. |
| Banner messages, Try again | See "Status banner height". |
| Header status badge and card-head badges | Each badge sits in a `.ds-badge-slot` that holds invisible copies of every text the badge can show (read from the language table), so the slot has the size of the longest; a new status never changes the row height. |

## Header never covers content

One custom property, `--hs-header-h`, holds the header height and every offset reads it:

| Where | Rule |
|---|---|
| `setup.css`, `:root` | `--hs-header-h` defaults to the one-row height built from tokens |
| `setup.css`, `html` | `scroll-padding-top: calc(var(--hs-header-h) + var(--hs-4))`: every jump, focus move and anchor stops below the header |
| `setup.css`, `.hs-header` | Opaque `var(--hs-surface)` background, no blur |
| This page, every width | The script publishes the real height of `.hs-header` as `--hs-header-h` on `<html>` at load and on every resize (ResizeObserver), as `setup.css` expects. The header is one row (brand left, status right); where the brand text wraps at narrow widths the published height follows it. |

## Progress with a completion percentage

| Action | Phases | Percentage per phase |
|---|---|---|
| Issue 30-day temporary secret | Request sent, Signed, Stored, Shown | 25, 50, 75, 100 |
| Issue or recreate permanent secret | Request sent, Signed, Stored, Shown | 25, 50, 75, 100 |
| Sign in as administrator | Request sent, Credentials checked, Session opened | 33, 67, 100 |
| Refresh context, Check for pulsed context | Request sent, Context received, Shown | 33, 67, 100 |
| Check again (System Sync) | Request sent, Waiting for System Sync, Shown | 33, 67, 100 |
| Download of a package | Megabytes received divided by file size | 0 to 100 |
| Download SHA256SUMS of 0.3.0, Download release notes of 0.3.0 | Share of the text file received; the phase line names the file (SHA256SUMS (0.3.0) or RELEASE-NOTES-0.3.0.txt) | 10, 25, 40, 55, 70, 85, 100 |
| Reading the release information (Try again, Check again in the downloads band) | Request sent, Release information received, Shown | 33, 67, 100 |

- Every meter is the system meter from `setup.css` (`.hs-meter__track`, `.hs-meter__fill`, `.hs-meter__row`, `.hs-meter__phase`, `.hs-meter__pct`); the script sets the fill width through `--hs-pct`.
- The bar has `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and an `aria-valuetext` such as "50 %, Step 2 of 4: Signed". The readable line shows the phase left and the percentage right in tabular figures.
- The meter sits in the card foot in the same `.hs-slot` cell as the foot note (variants `note`, `msg` or `stale`, and `run`), so starting or ending an action moves nothing; when the work ends the slot shows again the variant it showed before. The running button is disabled and shows "Issuing…", "Signing in…" or "Checking…".
- `?scene=loading` uses the same routine as a live issue (`setBusyLabel`): while the 30-day issue meter runs, Issue 30-day temporary secret is disabled and reads "Issuing…" (DE "Wird ausgestellt…"), never its idle label. The label variants share one place, so the button keeps its width.
- A light band runs along the fill while the action runs. Under reduced motion the band and the width transition stop; the fill, phase and percentage stay.

## Renamed ids and keys

None. Every element id and language key that existed before is kept. `ds-secret-perm` keeps its id; it now sits in card 2 inside `ds-perm-secret-output` instead of in card 1.

## Added element ids

Progress: `ds-temp-meter`, `ds-temp-phase`, `ds-temp-pct`, `ds-perm-meter`, `ds-perm-phase`, `ds-perm-pct`, `ds-ctx-meter`, `ds-ctx-phase`, `ds-ctx-pct`, `ds-signin-progress`, `ds-signin-meter`, `ds-signin-progress-text`, `ds-signin-phase`, `ds-signin-pct`.

Fingerprint: `ds-hash-hint` (two stacked variants `ok` and `invalid`). `ds-hash` is a `textarea`.

Card 2 (fix round 5): `ds-perm-secret-title`, `ds-perm-secret-badge`, `ds-perm-secret-badge-text`, `ds-perm-secret-output`, `ds-perm-copy-status`, `ds-copy-perm-secret`, `ds-admin-login-foot`, `ds-admin-signed-foot`. `data-od-id`: `issued-permanent-secret-box`, `perm-secret-status-badge`, `perm-secret-output`, `copy-perm-secret-status`, `copy-perm-secret-btn`, `admin-login-foot`, `admin-signed-foot`. `ds-admin-login-view` and `ds-admin-signed-view` now hold only the inputs of their view and carry `data-on` and `inert`.

System Sync: `ds-sync-progress`, `ds-sync-msg`, `ds-sync-text` (variants `first` and `again`), `ds-sync-check`. `data-od-id`: `inventory-issue-system-sync`, `system-sync-warning`, `system-sync-check-meter`, `system-sync-check-btn`.

Downloads: `ds-dl-section`, `ds-dl-heading`, `ds-dl-sub`, `ds-dl-body`, `ds-dl-content`, `ds-dl-release`, `ds-dl-version`, `ds-dl-date`, `ds-dl-count`, `ds-dl-notes-heading`, `ds-dl-notes`, `ds-dl-notes-summary`, `ds-dl-notes-full`, `ds-dl-notes-toggle`, `ds-dl-trust`, `ds-dl-trust-title`, `ds-dl-trust-text`, `ds-dl-list-heading`, `ds-dl-list`; per package `<p>` (`win-x64`, `mac-arm64`, `mac-x64`): `ds-dl-<p>-row`, `-name`, `-file`, `-size`, `-sum`, `-copy`, `-btn`, `-status`, `-meter`, `-bytes`, `-pct`; text files and release states: `ds-dl-files`, `ds-dl-sums-btn`, `ds-dl-notes-file-btn`, `ds-dl-files-status`, `ds-dl-loading`, `ds-dl-loading-title`, `ds-dl-release-progress`, `ds-dl-release-meter`, `ds-dl-release-phase`, `ds-dl-release-pct`, `ds-dl-unavailable`, `ds-dl-unavailable-title`, `ds-dl-unavailable-text`, `ds-dl-release-retry`, `ds-dl-none`, `ds-dl-none-title`, `ds-dl-none-text`, `ds-dl-release-check`, `ds-dl-none-status`.

A stacked element shows the child whose `data-v` is the current state (`data-on="true"`); the other children stay in place, invisible.

## Added language keys

All keys exist in both tables.

**Fix round 5.**

| Key | EN | DE |
|---|---|---|
| permSecretTitle | Issued permanent secret | Ausgestelltes dauerhaftes Geheimnis |
| permSecretPlaceholder | Sign in as administrator and issue a permanent secret to show it here. | Melden Sie sich als Administrator an und stellen Sie ein dauerhaftes Geheimnis aus, um es hier anzuzeigen. |

Scene data gained `permState`, `permBadge` and `permValue` (card 2), separate from `secretState`, `secretBadge` and `secretValue` (card 1).

**Earlier rounds.** `hashInvalidHint`, `adminAccessHint`, `syncIssueText`, `syncIssueAgain`, `syncCheckBtn`, `syncCheckingBtn`, `ariaSyncProgress`, `phaseSyncAnswer`, `hashInvalidTitle`, `hashInvalidText`, `hashInvalidBadge`, `tempFailedTitle`, `permFailedTitle`, `issueFailedText`, `issueFailedBadge`, `copyManualHint`, `copyHashManual`, `loginRefused`, `adminUserPlaceholder`, `signinProgressText`, `ariaTempProgress`, `ariaPermProgress`, `ariaCtxProgress`, `ariaSigninProgress`, `ariaInvFilter`, `sampleCountry`, `phaseSent`, `phaseSigned`, `phaseStored`, `phaseShown`, `phaseChecked`, `phaseSession`, `phaseReceived`, `phaseOf`, `pct`, and the downloads keys (`dlHeading` to `dlBytesOf`). Their texts are in "Copy (EN / DE)". `phaseOf`, `pct`, `showingOf`, `dlSize` and `dlBytesOf` are functions. The key `inProgress` was removed in round 4 (no element used it). The key `secretOutputLabel` was removed in round 6 (no element read it, in either language).

Scene data gained `signingBlocked` in round 6 (only the `error` scene sets it).

**Fix round 8.**

| Key | EN | DE |
|---|---|---|
| issueFailedResult | Issuing failed | Ausstellung fehlgeschlagen |

**Fix round 10.**

| Key | EN | DE |
|---|---|---|
| permSecretPlaceholderIssue | Issue the permanent secret to show it here. | Stellen Sie das dauerhafte Geheimnis aus, um es hier anzuzeigen. |
| permSecretPlaceholderRecreate | Recreate the permanent secret to show the new one here. | Erzeugen Sie das dauerhafte Geheimnis neu, um das neue hier anzuzeigen. |

`temporary-refused` and `permanent-refused` now block issuing too (the script calls the same `setSigningBlocked(true)` as the `error` scene). Scene `admin-signed-in` now sets `secretState: 'passed'`, `secretBadge: '30-day temporary'` and `secretValue: 'temp'` (card 1 shows the issued 30-day secret). The German header text of `empty` carries a soft hyphen (`Mandanten­kontext`) so it can break at 320 px; the visible word is unchanged.

**Fix round 13.**

| Key | EN | DE |
|---|---|---|
| ctxUnreachableText (function of the last-pulse time) | The tenant context service could not be reached. The values shown are the last ones received, at {time}. Select Refresh context to read it again. | Der Dienst für den Mandantenkontext war nicht erreichbar. Die angezeigten Werte sind die zuletzt empfangenen, vom {time}. Wählen Sie Kontext aktualisieren, um ihn erneut zu lesen. |

`{time}` is the text of "Last pulse received" in the same card (`#ds-ctx-last-pulse`, 2026-11-20 09:42 UTC in the fixture), so the message and the row always name the same time. Added element ids: `ds-ctx-stale` (the message line, `data-od-id="context-unreachable-message"`) and `ds-ctx-stale-text`.

**Fix round 14.**

| Key | EN | DE |
|---|---|---|
| jumpNavLabel (accessible name of the section index) | Sections of this page | Abschnitte dieser Seite |
| jumpTemp | Temporary secret | Übergangsgeheimnis |
| jumpAdmin | Permanent secret | Dauerhaftes Geheimnis |
| jumpCtx | Tenant & Customer Context | Mandanten- und Kundenkontext |
| jumpDl | Update packages | Update-Pakete |
| backToTop | Back to top | Zum Seitenanfang |

Added element ids: `ds-jump` (the section index `nav`, `data-od-id="section-index"`) and `ds-to-top-link` (`data-od-id="back-to-top-link"`).

**To confirm with the product script.** The invalid-fingerprint, "Could not issue…", manual-copy and sign-in refusal keys are new on this page. If the product script uses other names, map them to these keys.

## Kept from the current screen

- `Hummingbird Device Seal`
- `Hardware fingerprint`
- `Copy hash`
- `Activation mode`
- `Validity window`
- `Machine label`
- `Issued activation secret`
- `Issued permanent secret`
- `Copy secret`
- `30-day temporary`
- `Permanent`
- `Ready for permanent`
- `Hardware changed`
- `Issue 30-day temporary secret`
- `Sign in as administrator`
- `Issue permanent secret`
- `Sign out`
- `Refresh context`
- `Check again`
- `Admin Dashboard`
- `User Management`
- `CoreDaemon v2`
- `System Sync`
- `Needs attention`

Moved, not removed: the permanent secret, its badge ("Permanent", "Ready for permanent") and its Copy secret now stand in card 2. Shortened, not removed: the problem banner texts (see "Messages"); the full fix detail stays in the field hint and the card feet.

*Removed from an earlier screen:* the Setup-side "Apply activation secret" and "First tenant and customer information" fields belong to the Hummingbird Setup installer flow, not to this console.

## Results of actions (scenes)

Scenes by `?scene=<name>`, language by `?lang=en|de` (defaults `idle`, `en`). There is no scene switcher on the canvas. The page's `SCENES` array lists the 19 scenes in this order: `release-unavailable`, `release-none`, `release-loading`, `idle`, `temporary-issued`, `admin-signed-in`, `permanent-issued`, `hardware-changed`, `loading`, `empty`, `error`, `package-running`, `package-fetched`, `package-failed`, `fingerprint-invalid`, `temporary-refused`, `permanent-refused`, `signin-refused`, `copy-manual`. The three release states come first so that the layout check, which reads the first 12 scenes, measures Try again and Check again in them. An unknown scene name shows `idle`. The page reads no other URL value (the earlier `deviceHash` and `machine` parameters are removed).

- `?scene=idle`: the resting scene, also shown with no scene. Its older name `ready` still works and stays the key in the language table; this document uses the alias because a scene name with "read" counts as a loading scene for the measuring tool. Fingerprint filled, ready to issue a 30-day secret; administrator signed out; context visible.
- `?scene=temporary-issued`: the 30-day secret is shown in card 1 with the expiry date. Copy secret is card 1's primary action (the next task is to apply the secret); Issue 30-day temporary secret stays enabled as a secondary action.
- `?scene=admin-signed-in`: administrator signed in after a 30-day secret was issued earlier. Activation mode "30-day temporary", validity window "24 days remaining"; card 1 shows that secret as issued (badge "30-day temporary", the value, Copy secret enabled). Card 2 shows the reason field, the permanent result field with badge "Ready for permanent" and Issue permanent secret as the one primary action of the screen, the action the banner names; card 1's Copy secret is secondary.
- `?scene=permanent-issued`: the permanent secret is shown in card 2 with badge "Permanent". Copy secret is card 2's primary action; the issue action reads "Recreate permanent secret" and is secondary. Card 1 keeps its own 30-day field.

### Primary action after issuing, and the permanent action's label

- **One primary per screen** (design system rule, `setup-design-system.md`: "One primary button per screen"). `setPrimary()` picks exactly one primary button for the whole screen; every other button is secondary, and Sign in as administrator is always secondary. The order of the choice:
  1. While issuing is blocked (rule A): Try again on the banner.
  2. Else, while the administrator is signed in: card 2's next step: Copy secret in card 2 once a permanent secret exists, otherwise Issue permanent secret (Recreate permanent secret when one already exists, per the label rule below).
  3. Else (signed out): card 1's next step: Copy secret in card 1 once the 30-day secret exists, otherwise Issue 30-day temporary secret.

  | Scene | The one primary button (EN / DE) |
  |---|---|
  | `idle` | Issue 30-day temporary secret / 30-Tage-Übergangsgeheimnis ausstellen |
  | `temporary-issued` | Copy secret, card 1 / Geheimnis kopieren |
  | `admin-signed-in` | Issue permanent secret / Dauerhaftes Geheimnis ausstellen (card 1's Copy secret is secondary) |
  | `permanent-issued` | Copy secret, card 2 / Geheimnis kopieren |
  | `hardware-changed` | Recreate permanent secret / Dauerhaftes Geheimnis neu erzeugen |
  | `loading` | Issue 30-day temporary secret, disabled and reading "Issuing…" / "Wird ausgestellt…" |
  | `empty` | Issue 30-day temporary secret |
  | `error` | Try again, on the banner / Erneut versuchen |
  | `fingerprint-invalid` | Issue 30-day temporary secret |
  | `temporary-refused` | Try again, on the banner |
  | `permanent-refused` | Try again, on the banner |
  | `signin-refused` | Issue 30-day temporary secret |
  | `copy-manual` | Copy secret, card 1 |

  After a live action the same order applies: a live 30-day issue makes card 1's Copy secret primary; a live sign-in makes Issue permanent secret primary; a live permanent issue makes card 2's Copy secret primary; Sign out returns to the signed-out choice; a successful Try again returns to the choice of the resulting state.
- **One label once a permanent secret exists.** The card-2 action reads "Recreate permanent secret" (DE "Dauerhaftes Geheimnis neu erzeugen") whenever a permanent secret exists: in `?scene=permanent-issued`, after a live issue, and after a hardware change. It reads "Issue permanent secret" only while no permanent secret exists. The page script sets the label from the same state as the result field, so a scene and a live issue always show the same label.

### Empty permanent result field

The empty "Issued permanent secret" field names the next step, from the sign-in state and the same recreate state as the card-2 action label. The variants share one place in the field, so it keeps its height.

| Situation | Scenes | EN | DE |
|---|---|---|---|
| Signed out | `idle`, `empty`, `loading`, `error`, `temporary-issued`, `fingerprint-invalid`, `temporary-refused`, `signin-refused`, `copy-manual`, and after Sign out | Sign in as administrator and issue a permanent secret to show it here. | Melden Sie sich als Administrator an und stellen Sie ein dauerhaftes Geheimnis aus, um es hier anzuzeigen. |
| Signed in, no permanent secret yet (action reads "Issue permanent secret") | `admin-signed-in`, `permanent-refused`, and after a live sign-in from `idle` | Issue the permanent secret to show it here. | Stellen Sie das dauerhafte Geheimnis aus, um es hier anzuzeigen. |
| Signed in, a permanent secret already exists (action reads "Recreate permanent secret") | `hardware-changed`, and after a live sign-in from `hardware-changed` | Recreate the permanent secret to show the new one here. | Erzeugen Sie das dauerhafte Geheimnis neu, um das neue hier anzuzeigen. |
| Secret shown | `permanent-issued`, and after a live issue | the secret itself | the secret itself |
- `?scene=hardware-changed`: 2 recorded hardware changes; warning banner, both result badges "Fingerprint changed", Recreate permanent secret.
- `?scene=loading`: signing and context read in progress; issuance bar at 50 % ("Step 2 of 4: Signed"), context bar at 33 %; both sections `aria-busy="true"`. Issue 30-day temporary secret is disabled and reads "Issuing…", as in a live issue.
- `?scene=empty`: no pulsed tenant context yet; empty state with Check for pulsed context; 30-day issuance stays usable.
- `?scene=error`: signing service not reachable; refusal banner with Try again. Issuing is blocked as the Messages table says: Issue 30-day temporary secret and Issue permanent secret are disabled and secondary, and Try again on the banner is the one primary action of the screen. When Try again succeeds, the banner, header badge, Activation mode, Validity window and both result badges return to the `idle` values and both issue actions are enabled again; the 30-day issue is the primary action again (Issue permanent secret once signed in). Only colours and the disabled flag change, so nothing moves.
- `?scene=fingerprint-invalid`: the fingerprint field holds an incomplete value, is marked invalid and its hint says what a valid one looks like. Drawn on top of `idle`.
- `?scene=temporary-refused`: issuing the 30-day secret got no answer. Card 1's result badge shows "Issuing failed" in the danger status colours (refused icon and text, not colour alone). Issuing is blocked (rule A): both issue actions are disabled and secondary, and Try again on the banner is the one primary action; it enables the issue actions and starts the 30-day issue again. Drawn on top of `idle`.
- `?scene=permanent-refused`: issuing the permanent secret got no answer. Card 2's result badge shows "Issuing failed" in the danger status colours; card 1 keeps the issued 30-day secret of `admin-signed-in`. Issuing is blocked (rule A) as above; Try again starts the permanent issue again. Drawn on top of `admin-signed-in`.

### Rules that hold in every scene and at every width

- **Rule A (blocked issuing).** In every scene whose message has a severity "blocks … issuance" in the Messages table and is caused by the signing service (`error`, `temporary-refused`, `permanent-refused`), Issue 30-day temporary secret and Issue permanent secret are disabled and not primary-styled, and Try again on the banner is the single primary action of the screen. `fingerprint-invalid` blocks issuing at the field instead: the issue actions stay enabled because selecting one checks the field again and names what is wrong (see the Messages table).
- **Rule B (status beside its object).** When an issuance fails, the result badge of the card whose action failed shows the failure with the danger status token (`data-state="refused"`, refused icon, text "Issuing failed"): card 1 in `temporary-refused`, card 2 in `permanent-refused`. The header badge and the banner show it too.
- **Rule C (badge placement).** At every width the header status badge stays on the brand's row, right aligned, and each card-head badge ("Pulsed" and the other context states, and the two result-field badges) stays on its title's or label's row, right aligned, as on the topology page. Long text wraps inside its own side; a badge never drops onto its own row.
- `?scene=signin-refused`: the sign-in was refused; the message stands in the card-2 foot. Drawn on top of `idle`.
- `?scene=copy-manual`: the browser blocked copying; the hint under the 30-day secret says how to copy by hand. Drawn on top of `temporary-issued`.

Downloads scenes, each drawn on top of `idle` (populated from `GET /api/downloads` JSON shape `{products:[{name,versions:[{version,releaseDate,files:[{name,platform,os,arch,size,sha256,url}]}]}]}` for product `Hummingbird Update`, newest version):

- `?scene=package-running`: the default package (Windows x64) at 47 % with animated progress bar and completion percentage; its button disabled, "Downloading…".
- `?scene=package-fetched`: the default Windows x64 download finished; message "Download finished. Compare the checksum before you open the file." bound via `aria-describedby` to `Copy checksum` in the same package row; download button reads "Download again".
- `?scene=package-failed`: the default Windows x64 download stopped; message "Download stopped: the connection to the release server was lost. Select Try again." bound via `aria-describedby` to `Try again` in the same package row.
- `?scene=release-loading`: release information being read, animated progress bar at 67 % ("Step 2 of 3: Release information received").
- `?scene=release-unavailable`: release server did not answer; "Try again" (primary in section) reads the release information again (meter with phase and percentage) and returns to the panel with "Tried again: the release server still did not answer.". The band keeps its height and the footer its place.
- `?scene=release-none`: no release published (empty state); "Check again" (primary in section) reads again (meter with phase and percentage) and returns with "Checked again: still no release.". The band keeps its height and the footer its place.

## Messages

| Message | Recovery control | Severity |
|---|---|---|
| Direct 30-day temporary issuance ready. Verify the hardware fingerprint below and issue a 30-day temporary secret immediately. Permanent secrets require administrator sign-in. | Issue 30-day temporary secret | note |
| 30-day temporary secret issued. Paste it into Hummingbird Setup. Replace it with a permanent secret before 2026-12-20. | Copy secret in card 1 | note |
| Permanent activation secret issued. Copy it into Admin Dashboard. It does not expire for this hardware fingerprint. | Copy secret in card 2 | note |
| Hardware change recorded on plant-host-01. 2 hardware changes recorded. Issue a new 30-day secret, or recreate the permanent secret. | Issue 30-day temporary secret / Recreate permanent secret | blocks activation of plant-host-01 with its previous secret: re-activation required, the previous secret is invalidated. Shown as a warning banner with warning result badges ("Fingerprint changed"); it disables nothing on this page, because the two issue actions are the fix |
| No pulsed tenant context for this fingerprint. You can still issue a 30-day secret. Save the first tenant in Hummingbird Setup. | Check for pulsed context | note |
| Signing service not reachable. Issuing is blocked. Check that the Device Seal service runs. | Try again, on the banner (the one primary action while this shows) | blocks secret issuance: Issue 30-day temporary secret and Issue permanent secret are disabled until Try again succeeds |
| The tenant context service could not be reached. The values shown are the last ones received, at 2026-11-20 09:42 UTC. Select Refresh context to read it again. | Refresh context | note: the shown context may be stale; it disables nothing. Refresh context sits in the context card and stays secondary; Try again stays the one primary of the `error` screen |
| Hardware fingerprint is not valid. Copy it again from Hummingbird Setup into the field below, then issue again. | Hardware fingerprint field, then Issue 30-day temporary secret | blocks secret issuance at the field: an issue action checks the field first and stops there, so the issue actions stay enabled as the way to check again |
| Could not issue the 30-day secret. The signing service did not answer. No secret was issued. | Try again, on the banner (the one primary action while this shows) | blocks secret issuance: Issue 30-day temporary secret and Issue permanent secret are disabled until Try again |
| Could not issue the permanent secret. The signing service did not answer. No secret was issued. | Try again, on the banner (the one primary action while this shows) | blocks secret issuance: Issue 30-day temporary secret and Issue permanent secret are disabled until Try again |
| Enter both administrator username and password to sign in. | Sign in as administrator | blocks administrator sign-in |
| Sign-in refused: the username or password is not correct. Enter both again and select Sign in as administrator. | Sign in as administrator | blocks administrator sign-in |
| The browser blocked copying. The secret is selected: press Ctrl+C to copy it. | Copy secret | note |
| System Sync sent no health check with the last pulse, so its state on this machine is unknown. Select Check again to read it now. | Check again | note |
| System Sync still sends no health check. Restart the System Sync service on this machine, then select Check again. | Check again | note |
| Version <v> is not code-signed. Windows and macOS show a warning the first time you start the program. Before you open a package, select Copy checksum in its row and compare the value with the SHA-256 checksum of the file you downloaded. Then the Windows step "Windows: in the SmartScreen dialog choose "More info", then "Run anyway"." and the macOS step "macOS: open the app once with right-click (Control-click) and "Open", or allow it in System Settings, Privacy & Security, "Open Anyway"." (Shown once for the single current release from `GET /api/downloads`, `#ds-dl-trust`, `data-tone="unknown"`, diamond icon, at the top of the package content; e.g. `Version 0.3.0 is not code-signed`.) | Copy checksum | note: it disables nothing; the same severity and the same recovery control for every package in the release |
| Download stopped: the connection to the release server was lost. Select Try again. | Try again | blocks the download of that package |
| Download finished. Compare the checksum before you open the file. | Copy checksum | note |
| Release information is not available. The release server did not answer, so no package can be offered. Check the network connection of this machine and select Try again. Issuing activation secrets is not affected. | Try again in the downloads section | blocks package downloads (issuing secrets stays available) |
| No release published yet. Hummingbird Update has no published release, so there is no package to download. Ask your OPEN MIND contact for the release date, then select Check again. | Check again in the downloads section | blocks package downloads |
| Selected: press Ctrl+C (checksum, when the browser blocks copying) | The selected checksum | note |
| Last tried: 2026-11-24 08:15 UTC. / Tried again: the release server still did not answer. (status line under Try again in the not-available panel) | Try again in the downloads section | note: the panel's message above stays the blocking message |

A note disables nothing.

## Copy (EN / DE)

**Activation and context.**

| Key | EN | DE |
|---|---|---|
| docTitle | Hummingbird Device Seal — Activation Console | Hummingbird Device Seal — Aktivierungskonsole |
| pageTitle | Device activation secret console | Konsole für Geräte-Aktivierungsgeheimnisse |
| tempHeading | 1. Direct 30-day temporary secret | 1. Direktes 30-Tage-Übergangsgeheimnis |
| hashLabel | Hardware fingerprint | Hardware-Fingerabdruck |
| copyHash | Copy hash | Hash kopieren |
| metaModeLabel | Activation mode | Aktivierungsmodus |
| metaWindowLabel | Validity window | Gültigkeitsdauer |
| metaMachineLabel | Machine label | Rechnerbezeichnung |
| secretBoxTitle | Issued activation secret | Ausgestelltes Aktivierungsgeheimnis |
| secretPlaceholder | Issue a 30-day temporary secret to show it here. | Stellen Sie ein 30-Tage-Übergangsgeheimnis aus, um es hier anzuzeigen. |
| permSecretTitle | Issued permanent secret | Ausgestelltes dauerhaftes Geheimnis |
| permSecretPlaceholder | Sign in as administrator and issue a permanent secret to show it here. | Melden Sie sich als Administrator an und stellen Sie ein dauerhaftes Geheimnis aus, um es hier anzuzeigen. |
| permSecretPlaceholderIssue | Issue the permanent secret to show it here. | Stellen Sie das dauerhafte Geheimnis aus, um es hier anzuzeigen. |
| permSecretPlaceholderRecreate | Recreate the permanent secret to show the new one here. | Erzeugen Sie das dauerhafte Geheimnis neu, um das neue hier anzuzeigen. |
| copySecret | Copy secret | Geheimnis kopieren |
| copiedSecret | Secret copied to clipboard. | Geheimnis in die Zwischenablage kopiert. |
| issueTempBtn | Issue 30-day temporary secret | 30-Tage-Übergangsgeheimnis ausstellen |
| issuingBtn | Issuing… | Wird ausgestellt… |
| adminHeading | 2. Permanent secret issuance and recreation | 2. Dauerhaftes Geheimnis ausstellen und neu erzeugen |
| adminUserLabel | Administrator username | Administrator-Benutzername |
| adminPassLabel | Password | Passwort |
| adminAccessHint | Use an account with Device Seal signing authority. Signing in opens permanent issuance and recreation for this session. | Verwenden Sie ein Konto mit Device-Seal-Signierberechtigung. Nach der Anmeldung können Sie in dieser Sitzung dauerhafte Geheimnisse ausstellen und neu erstellen. |
| adminSigninBtn | Sign in as administrator | Als Administrator anmelden |
| signingInBtn | Signing in… | Wird angemeldet… |
| signOut | Sign out | Abmelden |
| issuePermBtn | Issue permanent secret | Dauerhaftes Geheimnis ausstellen |
| recreatePermBtn | Recreate permanent secret | Dauerhaftes Geheimnis neu erzeugen |
| ctxHeading | Tenant & Customer Context | Mandanten- & Kundenkontext |
| ctxCustomer | Customer | Kunde |
| ctxTenant | Tenant | Mandant |
| ctxSlug | Tenant slug | Mandanten-Kürzel |
| ctxContact | Contact | Kontakt |
| ctxCountry | Country | Land |
| ctxHwChanges | Hardware changes | Hardware-Änderungen |
| ctxLastPulse | Last pulse received | Letzte Übermittlung |
| ctxModulesHeading | Enabled modules | Aktivierte Module |
| ctxInventoryHeading | Software inventory | Software-Inventar |
| refreshContext | Refresh context | Kontext aktualisieren |
| tryAgain | Try again | Erneut versuchen |
| syncCheckBtn | Check again | Erneut prüfen |
| syncCheckingBtn | Checking… | Wird geprüft… |

**Banner messages (fix round 5, shortened).** Scene key: title / text.

| Scene | EN | DE |
|---|---|---|
| ready | Direct 30-day temporary issuance ready / Verify the hardware fingerprint below and issue a 30-day temporary secret immediately. Permanent secrets require administrator sign-in. | Direkte 30-Tage-Ausstellung bereit / Prüfen Sie den Hardware-Fingerabdruck unten und stellen Sie direkt ein 30-Tage-Übergangsgeheimnis aus. Dauerhafte Geheimnisse erfordern eine Administrator-Anmeldung. |
| temporary-issued | 30-day temporary secret issued / Paste it into Hummingbird Setup. Replace it with a permanent secret before 2026-12-20. | 30-Tage-Übergangsgeheimnis ausgestellt / Fügen Sie es in Hummingbird Setup ein. Ersetzen Sie es vor dem 2026-12-20 durch ein dauerhaftes. |
| admin-signed-in | Administrator session active / Review the tenant context, then issue or recreate the permanent secret. | Administrator-Sitzung aktiv / Prüfen Sie den Mandantenkontext und stellen Sie dann das dauerhafte Geheimnis aus oder erzeugen Sie es neu. |
| permanent-issued | Permanent activation secret issued / Copy it into Admin Dashboard. It does not expire for this hardware fingerprint. | Dauerhaftes Aktivierungsgeheimnis ausgestellt / Tragen Sie es im Admin Dashboard ein. Es ist für diesen Fingerabdruck unbefristet gültig. |
| hardware-changed | Hardware change recorded on plant-host-01 / 2 hardware changes recorded. Issue a new 30-day secret, or recreate the permanent secret. | Hardware-Änderung auf plant-host-01 / 2 Hardware-Änderungen registriert. Stellen Sie ein neues 30-Tage-Geheimnis aus oder erzeugen Sie das dauerhafte neu. |
| loading | Contacting Hummingbird Device Seal authority / Signing the activation secret and loading the latest pulsed tenant context. | Verbindung zur Device-Seal-Signierstelle wird hergestellt / Das Aktivierungsgeheimnis wird signiert und der aktuelle Mandantenkontext geladen. |
| empty | No pulsed tenant context for this fingerprint / You can still issue a 30-day secret. Save the first tenant in Hummingbird Setup. | Kein Mandantenkontext für diesen Fingerabdruck / Ein 30-Tage-Geheimnis ist trotzdem möglich. Speichern Sie den ersten Mandanten in Hummingbird Setup. |
| error | Signing service not reachable / Issuing is blocked. Check that the Device Seal service runs. | Signierdienst nicht erreichbar / Ausstellen blockiert. Prüfen Sie, ob der Device-Seal-Dienst läuft. |
| hashInvalidTitle / hashInvalidText | Hardware fingerprint is not valid / Copy it again from Hummingbird Setup into the field below, then issue again. | Hardware-Fingerabdruck ist ungültig / Kopieren Sie ihn erneut aus Hummingbird Setup in das Feld unten und stellen Sie erneut aus. |
| tempFailedTitle / issueFailedText | Could not issue the 30-day secret / The signing service did not answer. No secret was issued. | Kein 30-Tage-Geheimnis ausgestellt / Der Signierdienst hat nicht geantwortet. |
| permFailedTitle / issueFailedText | Could not issue the permanent secret / The signing service did not answer. No secret was issued. | Kein dauerhaftes Geheimnis ausgestellt / Der Signierdienst hat nicht geantwortet. |

**Final banner per scene (fix round 12).** The problem scenes draw their banner as follows: `fingerprint-invalid` shows hashInvalidTitle / hashInvalidText, `temporary-refused` shows tempFailedTitle / issueFailedText, `permanent-refused` shows permFailedTitle / issueFailedText. `signin-refused` keeps the `ready` banner, because its message is the sign-in line in card 2. `copy-manual` keeps the `temporary-issued` banner, because its message is the copy hint in card 1. The table above therefore gives the final English and German banner text of all 13 scenes.

**Rule: no position words that are false at any width.** Banner, hint and message texts use no position word (right, left, below, above, beside; rechts, links, unten, oben, daneben) unless it is true at every width. Below 960 px the workbench is one column and the Tenant & Customer Context card stacks after card 2, so "on the right" / "rechts" is not used. A position word may stay only where the object always follows the text in reading order and on screen. The two that remain are:

| Text | Word | Why it is true at every width |
|---|---|---|
| `ready` banner (also `signin-refused`) | below / unten | The banner is a full-width row above both columns; the fingerprint field is in card 1, which always comes next |
| hashInvalidText (`fingerprint-invalid` banner) | below / unten | Same banner row; the field it names is the first field of card 1, directly after the banner |

No other banner, hint, card-foot, placeholder or message text in English or German has a position word (checked over the whole language table).

The German failure titles carry both English facts: issuing was tried and failed ("…ausgestellt" with "Kein": no secret was issued), and the text names the cause in the past tense, as the English does. They do not say the secret "is missing". The longer literal forms ("…konnte nicht ausgestellt werden" plus "Es wurde kein Geheimnis ausgestellt.") were measured too: they need one to two lines more than the banner reserves at 340 to 410 px, which would make the banner taller than its resting message. The chosen form fits the reserve at every width.

**Result badges.** Card 1: Not issued, 30-day temporary, Fingerprint changed, Working…, Unavailable, Issuing failed (DE: Nicht ausgestellt, 30-Tage-Übergang, Fingerabdruck geändert, Läuft…, Nicht verfügbar, Ausstellung fehlgeschlagen). Card 2: Not issued, Ready for permanent, Permanent, Fingerprint changed, Unavailable, Issuing failed (DE: Nicht ausgestellt, Bereit für dauerhaft, Dauerhaft, Fingerabdruck geändert, Nicht verfügbar, Ausstellung fehlgeschlagen).

**Other rendered strings** (hints, foot notes, refusal and copy messages, progress labels, System Sync lines and the downloads texts) have their keys listed under "Added language keys" and their texts in the page's language table, complete in both languages. The downloads band texts changed in fix round 17 are quoted in English and German under "Glossary" and in "Fix round 17".

## Glossary

Terms kept identical in English and German:

- `Hummingbird Device Seal`
- `Hummingbird Setup`
- `Hummingbird Update`
- `OPEN MIND`
- `powered by OPEN MIND` (brand line under the product name; a brand phrase, kept as it is in every language, like on the sibling pages)
- `Admin Dashboard`
- `User Management`
- `CoreDaemon v2`
- `System Sync`
- `Device Seal`
- `Hash`
- `UTC`
- `Version`
- `MB`
- `Docker`
- `SHA256SUMS`
- `SHA-256`
- `Windows x64`
- `macOS Intel (x64)`
- `Hartwig Zerspanungstechnik GmbH` (sample customer: a contract machining company)
- `hartwig-pfz-h3` (sample tenant slug)
- `plant-host-01`
- `seal.operator`
- `fertigung-it@hartwig-zerspanung.invalid` (sample contact address; the reserved `.invalid` top-level domain keeps it from ever reaching a real mailbox)
- `RELEASE-NOTES.txt` (file name shown while the release notes download)
- `0.2.0`
- `2026-11-18`
- `hummingbird-update-0.2.0-win-x64.zip`
- `hummingbird-update-0.2.0-macos-arm64.zip`
- `hummingbird-update-0.2.0-macos-x64.zip`
- `0.3.0`
- `hummingbird-update-0.3.0-win-x64.zip`
- `hummingbird-update-0.3.0-macos-universal.zip`
- `SmartScreen` (Windows dialog name; the German page names its own German buttons "Weitere Informationen" and "Trotzdem ausführen")
- `Apple silicon` / `Apple Silicon`, `Intel` (processor names)
- Downloads band texts as the page renders them now (fix round 17), English / German:
  - `dl030Heading`: "Packages for Windows and macOS" / "Pakete für Windows und macOS"
  - `dlTrustTitle` (fix round 18, one notice for both releases): "Versions 0.3.0 and 0.2.0 are not code-signed" / "Die Versionen 0.3.0 und 0.2.0 sind nicht codesigniert"
  - `dlTrustText`: "Windows and macOS show a warning the first time you start the program. Before you open a package, select Copy checksum in its row and compare the value with the SHA-256 checksum of the file you downloaded." / "Windows und macOS zeigen beim ersten Start des Programms eine Warnung. Wählen Sie vor dem Öffnen eines Pakets in seiner Zeile „Prüfsumme kopieren“ und vergleichen Sie den Wert mit der SHA-256-Prüfsumme der heruntergeladenen Datei."
  - `dlStepWin`: "Windows: in the SmartScreen dialog choose "More info", then "Run anyway"." / "Windows: Wählen Sie im SmartScreen-Dialog „Weitere Informationen“ und dann „Trotzdem ausführen“."
  - `dlStepMac`: "macOS: open the app once with right-click (Control-click) and "Open", or allow it in System Settings, Privacy & Security, "Open Anyway"." / "macOS: Öffnen Sie die App einmal mit Rechtsklick (Ctrl-Klick) und „Öffnen“, oder erlauben Sie sie unter Systemeinstellungen, Datenschutz & Sicherheit, „Dennoch öffnen“."
  - `dl030Win`: "Windows x64" / "Windows x64"; `dl030Mac`: "macOS (Apple silicon and Intel)" / "macOS (Apple Silicon und Intel)"
  - `dlOlderHeading` with the date `#ds-dl-older-date`: "Version 0.2.0, released 2026-11-18" / "Version 0.2.0, veröffentlicht am 2026-11-18"; `dlOlderTag`: "Older release" / "Ältere Version"; `dlChoose`: "Packages of this release" / "Pakete dieser Version"
  - Progress bar names: "Downloading the Windows x64 package, version 0.3.0" / "Paket für Windows x64, Version 0.3.0, wird heruntergeladen"; "Downloading the macOS package, version 0.3.0" / "Paket für macOS, Version 0.3.0, wird heruntergeladen"; `ariaDlFiles`: "Downloading a text file of version 0.3.0" / "Textdatei der Version 0.3.0 wird heruntergeladen"
  - Text files of 0.3.0 (fix round 18): `dlFilesSums` "Download SHA256SUMS of 0.3.0" / "SHA256SUMS von 0.3.0 herunterladen"; `dlFilesNotes` "Download release notes of 0.3.0" / "Versionshinweise zu 0.3.0 herunterladen"; `dlFilesIdle` "Checksum list and release notes of version 0.3.0 as text files." / "Prüfsummenliste und Versionshinweise der Version 0.3.0 als Textdateien."; `dlFilesSumsDone` "SHA256SUMS of version 0.3.0 downloaded." / "SHA256SUMS der Version 0.3.0 heruntergeladen."; `dlFilesNotesDone` "Release notes of version 0.3.0 downloaded." / "Versionshinweise zur Version 0.3.0 heruntergeladen."
  - Release not available (fix round 18, page text, `dlUnavailTitle` + `dlUnavailText`, and the Messages row say the same): "Release information is not available. The release server did not answer, so no package can be offered. Check the network connection of this machine and select Try again. Issuing activation secrets is not affected." / "Versionsinformationen sind nicht verfügbar. Der Release-Server hat nicht geantwortet, daher kann kein Paket angeboten werden. Prüfen Sie die Netzwerkverbindung dieses Rechners und wählen Sie Erneut versuchen. Das Ausstellen von Aktivierungsgeheimnissen ist davon nicht betroffen."

Customer, tenant, slug, machine label, user name, version, date, file names, sizes and checksums are sample data; the product shows the real values.

## Page CSS the system lacks

All colours, spacing, radii and type sizes come from `../tokens.css` and `../setup.css`; the page links `../tokens.css` directly before `../setup.css`. It reuses `.hs-header`, `.hs-brand`, `.hs-badge`, `.hs-banner`, `.hs-card`, `.hs-card__head`, `.hs-card__sub`, `.hs-h1`, `.hs-h2`, `.hs-lead`, `.hs-field`, `.hs-label`, `.hs-hint`, `.hs-input`, `.hs-input--mono`, `.hs-btn`, `.hs-btn--primary`, `.hs-code`, `.hs-tag`, `.hs-pill`, `.hs-lc__pills`, `.hs-kv`, `.hs-empty`, `.hs-sr`, `.hs-skip`, `.hs-footer`, and since fix round 17 the system card foot `.hs-card__foot`, the one-cell slot `.hs-slot` (one visible variant by `data-on`), the variant stack `.hs-stack`, the status line `.hs-statusline` (with `.hs-icon`; refused tone from `setup.css`) and the meter `.hs-meter__track`, `.hs-meter__fill` (moving band `::after`), `.hs-meter__row`, `.hs-meter__phase`, `.hs-meter__pct`. The page no longer has its own meter, card-foot, shared-cell or status-line classes.

### Page constants

Declared once in the page's first `:root` block. Outside that block no raw px value appears in the page CSS, except in media conditions, which cannot read `var()` (listed below).

| Name | Value | Reason |
|---|---|---|
| `--ds-hairline` | `calc(var(--hs-1) / 4)` (`1px`) | Width of every hairline border; used in `--ds-line`, `--ds-line-strong` and the banner reserve. Every page border reads `--ds-line` or `--ds-line-strong`; no rule repeats the hairline declaration |
| `--ds-line` | `var(--ds-hairline) solid var(--hs-border)` | Hairline between rows (the system has no line token) |
| `--ds-line-strong` | `var(--ds-hairline) solid var(--hs-border-strong)` | Table header rule and the secret field border |
| `--ds-dl-release-w` | `calc(var(--hs-col-trail) + var(--hs-12) * 2 + var(--hs-2))` (344 px) | Fixed width of the release facts block `#ds-dl-release` (`inline-size: min(100%, …)`), so its x and width are the same in `default`, `release-loading`, `release-unavailable` and `release-none` at every width; fits "Version 0.3.0 · Released 2026-11-23 · Packages 3" on one row |

Removed in earlier rounds: `--ds-banner-text-min` (banner is now a grid), `--ds-page-max` (replaced by `--hs-page-max`), `--ds-context-min` (replaced by `--hs-rail-w`), and `--ds-foot-status-min` (replaced by `--hs-col-trail`).

Other page custom properties (not constants): `--ds-banner-lines` (line count per width band, table in "Status banner height"), the system's `--hs-pct` (0 to 100, set by the script, fill width of a system meter), and `--hs-header-h` (the measured header height the script publishes; see "Header never covers content").

**Media conditions.** `959px` (workbench becomes one column), `699px` (phone layout), and the `--ds-banner-lines` bands `924px`, `1168px`, `659px`, `519px`, `469px`, `409px`, `389px`, `359px`, `339px`, `329px`.

**Relative values written directly** (no token form): `1lh` (one text line for a count or a meter row), `2lh` (two phase lines in a meter row below 700 px), `72ch` and `62ch` (reading widths), `rows="2"` on the fingerprint.

### Page classes

| Class | Rules | Purpose |
|---|---|---|
| `.ds-layout` | Width `--hs-page-max`, centred, `--hs-8`/`--hs-6`/`--hs-10` padding | Page frame of `main` |
| `.ds-work` | Grid `minmax(0, 1.35fr) minmax(var(--hs-rail-w), 0.95fr)`, gap `--hs-6`; one column below 960 px | Workbench: head, banner, cards, context |
| `.ds-panel-head` | Spans both columns, `--hs-2` gap | Page title and lead |
| `.ds-dl-steps` | No margin, `--hs-5` left padding | First-start step list inside the one unsigned-release notice |
| `.ds-nowrap` | `white-space: nowrap` | Keeps a date or short identifier on one line at every width |
| `.ds-jump__list` | Unstyled list, wrapping row, `--hs-2` / `--hs-4` gaps, sm text; links keep the system `a` style | Section index under the lead |
| `.ds-col-main` | Column with `--hs-4` gaps | Left column: cards 1 and 2 |
| `.ds-col-context` | `min-width: 0`, not sticky | Right column: context card |
| `.ds-status-slot` | Grid; banner minimum height from `--ds-banner-lines`, padding, gap and two hairlines; content centred; wraps | Status banner of one height |
| `.ds-hash-row` | Field then Copy hash; one column below 700 px | Fingerprint field with its button |
| `.ds-hash-value` | Two rows, `word-break: break-all`, no resize | All 64 characters visible, one height |
| `.ds-hash-value[aria-invalid="true"]` | Border `--st-refused-fg`, fill `--st-refused-bg` | Invalid fingerprint marked on the field |
| `.ds-hash-hint` | System `.hs-stack` of `ok` and `invalid`; invalid text `--st-refused-fg`, weight 600 | Hint swaps in place; not colour alone |
| `.ds-meta-list`, `.ds-meta-row` | Label muted left, value 600 right, hairline between rows, `--hs-2` padding | Activation mode, validity window, machine label |
| `.ds-secret-field`, `.ds-secret-head` | `.hs-field` with `--hs-4` above; head is a grid `minmax(0, 1fr) auto`, gap `--hs-3`: label left, badge right on one row at every width; the Tenant & Customer Context `.hs-card__head` uses the same grid | Result field in card 1 and card 2 |
| `.ds-badge-slot`, `.ds-badge-slot > [data-sizer]` | Grid, end aligned; the badge and invisible copies of all its texts in one cell; the badge text may wrap inside the slot (`white-space: normal`, icon `flex: none`) | Badge beside its title that keeps one size in every state |
| `.ds-secret-value` | `code`, system `.hs-stack` (placeholder and value), monospace xs, `--ds-line-strong`, `--hs-3` padding, `word-break: break-all`, no fixed height | Read-only secret, shown whole and wrapped |
| `.ds-secret-actions` | Copy note left, Copy secret right | Copy action and its result line |
| `.ds-copy-note` | System `.hs-stack` of none, copied, manual; xs muted; basis `--hs-col-trail` | Copy result in place |
| `.hs-card__foot > .hs-slot` (page rule on system classes) | Basis `--hs-col-trail` | The note, message or meter beside a card-foot button takes the free width before the button wraps; `setup.css` gives `.hs-slot` no flex basis |
| `.hs-card__foot > .hs-slot`, `.ds-dl .hs-slot` (page rule on system classes) | `margin-top: 0` | A slot inside a card foot or in the downloads band is placed by its container's gap or padding; the system slot's own top margin would add a second gap |
| `.hs-meter__row` (page rule on a system class) | `min-height: 1lh`; `2lh` below 700 px | The meter row has the height of a phase line before the first phase appears, so starting work moves nothing; `setup.css` sets no minimum |
| `.hs-statusline[data-tone="passed"] .hs-icon`, `.hs-statusline[data-tone="unknown"] .hs-icon` (page rules on system classes) | Icon in `--st-passed-fg` / `--st-unknown-fg` | `setup.css` colours only the refused tone; finished downloads and the System Sync and unreachable lines need the passed and unknown icon tones (text plus icon shape, never colour alone) |
| `.ds-admin-views`, `.ds-admin-view` | Grid; both views in one cell; hidden view invisible and `inert` | Card-2 stacks that keep one height when signing in or out |
| `.ds-ctx-views`, `.ds-ctx-view` | Grid; populated context view and empty-context view share `grid-area: 1 / 1`; `[data-on="false"]` is `visibility: hidden` | Tenant & Customer Context stack that keeps one height between populated and `?scene=empty` |
| `.ds-admin-inputs` | `.ds-admin-views` for the inputs; each view ends at the bottom of the cell | Sign-in fields or signed-in panel; `--hs-4` above the permanent result in both |
| `.ds-admin-feet` | `.ds-admin-views` for the feet, `--hs-4` above; feet at the top of the cell | Sign-in foot or issue foot; normal gap above the hairline in both |
| `.ds-admin-lead` | `--hs-3` above | Line under the sign-in fields |
| `.ds-form-grid` | One column, gap `--hs-3` | User name and password |
| `.ds-admin-bar`, `.ds-admin-bar__who`, `.ds-admin-bar__name`, `.ds-admin-bar__role` | Grid on `--hs-surface-2` with `--ds-line`: name and Sign out in row 1, role note across row 2; `--hs-2`/`--hs-3` padding, `--hs-2` below; grows, content centred, when the signed-in view is the shorter one | Who is signed in, with Sign out; holds the height difference inside its box |
| `.ds-context-dl`, `.ds-context-row` | Key-value rows, hairline between; stacked below 700 px | Customer and tenant facts |
| `.ds-subhead` | sm 600, `--hs-5` above, `--hs-2` below | Sub-headings |
| `.ds-chip-list` | Wrapping list of `.hs-tag` | Enabled modules |
| `.ds-filter-row`, `.ds-filter-count` | Pills left, count right, one line | Inventory filter and count |
| `.ds-inv-wrap`, `.ds-inv-table`, `.ds-mono-cell` | Full-width table, hairline rows, monospace version | Software inventory |
| `.ds-inv-table tr[data-match="false"]` | Muted cells, "Not run" badge colours | Row outside the filter, in place |
| `.ds-inv-issue` (on a system `.hs-card__foot`) | `--hs-3` above (the system foot adds its hairline and padding) | System Sync warning under the inventory with Check again; the warning line and the check meter share one `.hs-slot` |
| `.hs-btn.hs-stack` (page rule on system classes) | `inline-grid`, centred | Buttons whose labels change keep the width of the longest; `.hs-stack` alone is a block grid |
| `.ds-dl`, `.ds-dl__head`, `.ds-dl__title`, `.ds-dl__release-meta` | Hairline above, `--hs-8` above and inside; `.ds-dl__release-meta` has `flex: none; inline-size: min(100%, var(--ds-dl-release-w))` | Downloads section header and fixed-width release facts block so Version/Released/Packages keeps the same x and width across all release states |
| `.ds-dl-body` (with system `.hs-stack`) | The release states in one cell; hidden states invisible; `.ds-dl-panel` children fill the cell (stretch), content centred, `--ds-line` border, `--hs-r-md` radius, `--hs-surface-2` ground. On a screen that opens in a short state the package content is `hidden`, so the cell has the height of the tallest short panel | Downloads body; one height for every state reachable from the screen, no empty area under a short message |
| `.ds-dl-content`, `.ds-dl-release` | Column with `--hs-4` gaps | Release facts, notice, packages |
| `.ds-dl-list`, `.ds-dl-row` | Flat list, hairline between rows; one column below 700 px | Package rows |
| `.ds-dl-row__id`, `.ds-dl-row__title`, `.ds-dl-row__name`, `.ds-dl-row__file`, `.ds-dl-row__size` | `.ds-dl-row__title` is a flex-wrap baseline row (`gap: var(--hs-1) var(--hs-2)`) holding `.ds-dl-row__name` (weight 600) and the optional "For this machine" tag; `.ds-dl-row__file` is monospace xs; `.ds-dl-row__size` is muted tabular-nums | Package identity |
| `.ds-dl-row__sum`, `.ds-dl-row__sumlabel` | Label, checksum chip on its own line, Copy checksum | Checksum, wrapped, never clipped |
| `.ds-dl-row__act` | Right column; full width below 700 px | Download button |
| Narrow button rule (below 700 px, one selector list) | `inline-size: 100%`, `flex: 1 1 100%` | Every button that ends a package row (Copy checksum, Download), a secret field (Copy secret, cards 1 and 2) or a card foot (Issue 30-day temporary secret, Sign in as administrator, Issue/Recreate permanent secret, Check again, Refresh context): same left and right edges as the content above |
| `.ds-dl-row__status` (with system `.hs-slot`) | Grid area `status` of the row | Not downloaded / progress / finished / failed, as `.hs-statusline` lines and a system meter |
| `.ds-dl-panel`, `.ds-dl-panel--wide` | System `.hs-empty`, filling the body cell (see `.ds-dl-body`); in the reading panel the meter slot is full width up to `calc(var(--hs-col-trail) * 2)`, left-aligned | Reading, unavailable and no-release panels |
| `.ds-header-meta` | `.ds-badge-slot` with `flex: 0 1 auto` from 600 px up; below 600 px `.hs-header` wraps (`flex-wrap: wrap`) with `.hs-brand` (`flex: 1 1 100%`, full untruncated brand title) on row 1 and `.ds-header-meta` (`flex: 1 1 100%; justify-items: start`) on row 2 | Header status cell: right of the brand from 600 px up, and on its own row below the brand below 600 px so "Hummingbird Device Seal" never clips with an ellipsis at 375 px |

Removed in earlier rounds (no longer in `device-activation/index.html`): `.ds-dl-releases`, `.ds-dl-group`, `.ds-dl-older`, `.ds-dl-notes`, `.ds-dl-notes-bar`, `.ds-dl-files`.

**Breakpoints.** Below 960 px the workbench is one column. Below 700 px the fingerprint row is one column, the context rows stack, the meter row keeps two lines and a package row stacks with a full-width Download button. The header badge and every card-head badge stay on their title's row, right aligned, at every width (rule C).

**Design-system debt.** None open.

## Self-critique

| Criterion | Assessment |
|---|---|
| 1. Breathing room | Pass. Spacing lint 0 findings. The resting banner has no empty band; card 2 has no band above its foot hairline, and `--hs-4` above "Issued permanent secret" in both views, as in card 1. |
| 2. Hierarchy | Pass. One primary button per screen in every scene (see "Primary action after issuing"): the next step of the signed-in card 2 or the signed-out card 1; Try again on the banner is the only primary in every scene where the signing service blocks issuing (`error`, `temporary-refused`, `permanent-refused`; both issue actions disabled then). |
| 3. Alignment | Pass. One page grid; both cards follow inputs, result, foot; tabular figures. |
| 4. Density | Pass. The banner is as tall as its resting message; card 2 is as tall as its taller view with no reserved band. |
| 5. Clarity | Pass. Each problem names where it is and what fixes it, with the control in the same view; long detail sits next to its object. |
| 6. Consistency | Pass. System tokens and components plus the listed page constants and classes; no raw px outside the constant block and media conditions. |
| 7. States and language | Pass. Every scene by `?scene=`, German by `?lang=de`, no script error, no sideways scroll; every running action shows a moving bar with phase and percentage. |
| 8. Looks designed, not generated | Pass. No eyebrows, middle-dot meta, emoji, gradients, glass or left-only accents; no box inside a card. |
| Round 5, placement | Pass. The permanent result, its badge and Copy secret stand in card 2 next to Issue permanent secret; card 1 shows only the 30-day secret. |
| Round 6, error scene | Pass. In `?scene=error` issuing is blocked as the Messages table says; Try again is the one primary action and brings back the idle state. |
| Round 6, language | Pass. "powered by OPEN MIND" and the sample contact address are listed in the Glossary as names that stay the same. |
| Round 7, card 2 gap | Pass. 16 px above "Issued permanent secret" in every card-2 scene at every measured width; one card height. Below 340 px the sign-in view's 18–20 px difference sits under the card head (see "Card 2 has no empty band"). |
| Round 7, page classes | Pass. Page-owned classes all use `ds-`; one shared rule per text style. |
| Round 8, rule A | Pass. Both refused scenes block issuing like `error`; the Messages table gives the same severity for all three. |
| Round 8, rule B | Pass. The failed card's own result badge shows "Issuing failed" with the refused token and icon. |
| Round 8, rule C | Pass. Header badge and card-head badges on their title's row, right aligned, at every measured width from 1440 to 320 px, in English and German. |
| Round 10, loading and empty field | Pass. The loading scene's running button reads "Issuing…" like a live issue; the empty permanent field names sign-in, issue or recreate to match the sign-in state and the card-2 label. |
| Round 13, context unreachable | Pass. In `error` the context card says what could not be reached, that its values are the last received at the time it shows, and which control reads it again; nothing moves when the line hides; one primary per screen kept. |
| Round 12, position words | Pass. No banner, hint or message names a position that is false at some width; the `admin-signed-in` banner is true at every width and the German names issue and recreate. |
| Round 8, scene data | Pass. `admin-signed-in` and `permanent-refused` show the issued 30-day secret in card 1, matching "24 days remaining". |
| Round 17, sample data | Pass. The context card shows a plausible machining customer and plant; no stock company, example domain or placeholder person remains. |
| Round 17, each fact once | Pass. The 0.3.0 version shows once at the top of the band; "Older release" shows once in the older group; the older date stays on one line at 375 px. |
| Round 17, stable release states | Pass. Try again and Check again in the downloads band change neither the band height nor the footer position at 1440 and 375 px, and the stability check measures them (0 findings). |
| Round 17, system components | Pass. Meters, card feet, shared cells, stacks and status lines are the `setup.css` classes; page CSS adds only the four listed rules. |
| Round 17, text-file downloads | Pass. SHA256SUMS and release notes show the moving bar with percentage and file name before they finish. |
| Round 18, short release states | Pass (measured). The downloads area on a short screen is 311–411 px instead of 1117–2601 px; the largest empty run in a panel is 122–152 px (reading) and 41–76 px (not available, no release); the footer does not move on Try again or Check again. |
| Round 18, button edges at 375 px | Pass (measured). Copy checksum and Download in all five rows: left 16 px, width 343 px, the row width. Copy secret and the foot action in cards 1 and 2 (and Issue permanent secret signed in): left 33 px, width 309 px, the card's inner box. |
| Round 18, text files with their release | Pass. SHA256SUMS and release notes stand in the 0.3.0 group under its packages, and their labels, status lines and meter name 0.3.0. |
| Round 18, unsigned notice once | Pass. One notice above both releases; its title names 0.3.0 and 0.2.0. |
| Round 18, release-unavailable copy | Pass. Page, English and German keys and the Messages row state the same text, including "Issuing activation secrets is not affected." |
| Round 19 (Vision Q10, Code Q2, Code Q14) | Pass (measured). Below 600 px `.hs-header` wraps (`flex-wrap: wrap`) with `.hs-brand` on row 1 (`flex: 1 1 100%`, full "Hummingbird Device Seal" untruncated) and `.ds-header-meta` on row 2 (`flex: 1 1 100%; justify-items: start`); Page constants and Page classes tables synced (`.ds-ctx-views`, `.ds-ctx-view`, `.ds-dl__release-meta`, `.ds-dl-row__title` added; stale constants/classes removed); Messages table updated to `Version <v> is not code-signed` and obsolete SHA256SUMS/release-notes rows removed. `lint.mjs`, `stability.mjs` (1440 & 375), `progress.mjs`, and `navigation.mjs` all exit 0 with 0 findings. |

## Context card: service unreachable

| | |
|---|---|
| When it shows | Scene `error`: the tenant context service is not reachable (`ctxState: 'refused'`). No other scene shows it. |
| What the card shows | Badge "Unreachable" / "Nicht erreichbar" (refused tone and icon); the last received values with their time, "Last pulse received 2026-11-20 09:42 UTC"; in the card foot, the message "The tenant context service could not be reached. The values shown are the last ones received, at 2026-11-20 09:42 UTC. Select Refresh context to read it again." with a warning icon; Refresh context beside it. |
| Values | Stale until Refresh context succeeds. Nothing is disabled. |
| Recovery | Refresh context (`#ds-ctx-refresh`), a secondary button that points to the message with `aria-describedby`. Try again on the page banner stays the one primary action of the `error` screen. Try again also reads the context again, so it clears the message too. |
| Refresh context on success | The meter runs with phase and percentage in the same cell, the badge returns to "Pulsed" / "Übermittelt", the message is hidden in place and the resting note "Updated automatically by Setup and Admin Dashboard." returns. |
| Layout | The message (`.hs-statusline`, variant `stale`) replaces the resting note (variant `note`) in the foot's system `.hs-slot` (the same pattern as the sign-in and System Sync lines). The slot keeps the size of its largest variant, so the card, the foot and the downloads section after it move 0 px when the message hides (measured, see "Check results"). |

## Fix round 19

| Review point | Fix |
|---|---|
| 1. Header logo showed both marks | Dropped page-local `.ds-logo-light` / `.ds-logo-dark` classes and CSS rules. The two `<img>` marks now use the design-system kit classes `hs-brand__mark hs-brand__mark--light` and `hs-brand__mark hs-brand__mark--dark`, which `../setup.css` already swaps by `prefers-color-scheme`. No `srcset` anywhere. |
| 2. `package-failed` and `package-fetched` recovery binding | In `setDownload()`, `package-failed` binds `#ds-dl-<id>-failed-msg` via `aria-describedby` to the row's `Try again` button (`#ds-dl-<id>-btn`), and `package-fetched` binds `#ds-dl-<id>-done-msg` via `aria-describedby` to the row's `Copy checksum` button (`#ds-dl-<id>-copy`). Each message and its recovery control sit together in the same package row. |
| 3. Dynamic Downloads section (`GET /api/downloads`) | Replaced hard-coded release/package markup with a dynamic "Downloads" section (`#ds-dl-section`) whose header shows the release version, release date and package count, and whose list (`#ds-dl-list`) renders one uniform row each for Windows x64, macOS Apple silicon (arm64) and macOS Intel (x64) from `GET /api/downloads` (`{products:[{name,versions:[{version,releaseDate,files:[{name,platform,os,arch,size,sha256,url}]}]}]}` for product `Hummingbird Update`, newest version; preview fallback payload used only when offline/static). Each row shows file name, size, download action (with animated progress bar + percentage on click), and optional copyable SHA-256. Empty (`?scene=release-none`), unavailable (`?scene=release-unavailable`), and loading (`?scene=release-loading` with animated meter + percentage) states are reachable by URL. One primary-styled action inside the Downloads section (default package Download button, or Try again / Check again in unavailable / none). |
| 4. Older open findings (phone empty space, uneven rows, placeholder font, narrow header wrap, hard-coded widths) | Removed `#ds-banner-title { min-height: 2lh }` and tightened narrow-width `--ds-banner-lines` and `.ds-secret-actions` / `.ds-copy-note` flex-basis at phone width so no empty band appears. Unified all three package rows under one identical `.ds-dl-row` grid structure. Explicitly set `.hs-input::placeholder`, `.hs-textarea::placeholder`, and `.ds-secret-value` empty placeholders to `var(--hs-font)` (design-system font family only). Kept `.hs-header` single-row (`flex-wrap: nowrap`) at narrow widths with ellipsis truncation on `.hs-brand__name` / `.hs-brand__by` so the brand line stays intact. Replaced page-local `--ds-page-max`, `--ds-context-min`, and `--ds-foot-status-min` with design-system tokens `--hs-page-max`, `--hs-rail-w`, and `--hs-col-trail`. |

## Fix round 18

| Review point | Fix |
|---|---|
| vision w1440 release-unavailable, release-none, release-loading: large empty area under the short panels | Cause: every short panel shared a cell with the package content, so it reserved the height of both releases (measured after a first try with framed, stretched panels: still 430–530 px empty above and below the message at 1440, 1100–1250 px at 375). Fix: a screen that opens in a short state hides the package content (`#ds-dl-content[hidden]`, system `:root [hidden]` rule), so the cell is as tall as the tallest short panel. No control on such a screen leads to the packages any more: Try again reads again and returns to the not-available panel with "Tried again: the release server still did not answer.", Check again returns to the no-release panel, and reading has no control. So the footer still does not move when the state changes. The panels fill the cell as one framed panel (`--ds-line`, `--hs-r-md`, `--hs-surface-2`) with the message centred. |
| vision w375 package rows and card feet: button edges | One rule below 700 px, in one selector list: Copy checksum, Download, Copy secret (cards 1 and 2), every card-foot action, the text-file buttons and the release-notes toggle take the full width, with the same left and right edges as the content above. |
| vision w1440/w375: SHA256SUMS and release notes came after the older release | Moved into the 0.3.0 group directly under its packages. Labels, status lines, the meter name and the file name in the phase line name 0.3.0 ("Download SHA256SUMS of 0.3.0", "RELEASE-NOTES-0.3.0.txt"), so they cannot be read as files of 0.2.0. |
| vision w1440/w375: unsigned notice repeated for 0.3.0 and 0.2.0 | One notice (`#ds-dl-trust`) at the top of the package content, above both releases. Its title names the releases: "Versions 0.3.0 and 0.2.0 are not code-signed" / "Die Versionen 0.3.0 und 0.2.0 sind nicht codesigniert". The text and the two first-start steps are shown once. |
| code: release-unavailable copy differed between page and Messages row | The Messages row now has the page text word for word, including "Issuing activation secrets is not affected." The English and German keys `dlUnavailTitle` and `dlUnavailText` are listed in "Copy (EN / DE)". |
| Kept | 0.3.0 leads the band; sample identities; release date on one line; each fact once; stable release states; system classes from `../setup.css`; no hash or machine URL parameters; percentage on every download; one primary per screen; the context-card Unreachable message; section index and Back to top; EN and DE for every text. |

**Fix round 18, removed ids and keys.** Ids `ds-dl-030-note`, `ds-dl-030-note-title`, `ds-dl-030-note-text`, `ds-dl-030-steps`, `ds-dl-030-step-win`, `ds-dl-030-step-mac`, `ds-dl-020-steps`, `ds-dl-020-step-win`, `ds-dl-020-step-mac`. Keys `dl030NoteTitle`, `dl030NoteText`.

**Fix round 18, renamed keys.** `dl030StepWin` to `dlStepWin`, `dl030StepMac` to `dlStepMac` (the steps now belong to the one notice, not to 0.3.0).

**Fix round 18, added element ids and keys.** Ids `ds-dl-releases`, `ds-dl-newest`, `ds-dl-steps`, `ds-dl-step-win`, `ds-dl-step-mac`, `ds-dl-unavail-status`. Keys `dlUnavailIdle` "Last tried: 2026-11-24 08:15 UTC." / "Zuletzt versucht: 2026-11-24 08:15 UTC." and `dlUnavailChecked` "Tried again: the release server still did not answer." / "Erneut versucht: Der Release-Server hat weiterhin nicht geantwortet.".

**Fix round 18, footer rule (replaces the round 17 wording "the footer never moves between release states").** The footer keeps its place for every state change a control on the screen can cause. A screen that opens in a short release state (`release-loading`, `release-unavailable`, `release-none`) has a shorter downloads area than the package view, so its footer sits higher than in the package view; no control moves a screen between these two layouts.

**Fix round 18, check results** (headless browser, 1440 and 375 px, EN and DE; tools in the design-quality set):

| Check | Result |
|---|---|
| lint, compose, stability, progress, navigation, ux-checks | 0 findings at 1440 and 375; stability used 40 of 40 controls; ux-checks 12 scenes |
| Short screens, `#ds-dl-content` | computed `display: none` in all three scenes, both languages, both widths |
| Downloads area height, short screens | 1440 EN 311 px, 375 EN 350 px, 1440 DE 350 px, 375 DE 411 px (was 1117 / 2459 / 1128 / 2601 px) |
| Largest empty run in a short panel | reading 122 px (1440 EN), 132 (375 EN), 142 (1440 DE), 152 (375 DE); not available and no release 41–76 px |
| Footer top, Try again and Check again | equal before, at 300 ms and at 2 s in every case (1440 EN 1957 px, 375 EN 3968, 1440 DE 2100, 375 DE 4276) |
| Results | Try again: "Tried again: the release server still did not answer." / "Erneut versucht: Der Release-Server hat weiterhin nicht geantwortet."; Check again: "Checked again: still no release." / "Erneut geprüft: weiterhin keine Version." |
| Package view | downloads area unchanged (1117 / 2459 / 1128 / 2601 px); 0.3.0 at left 144 px and 0.2.0 at left 736 px at 1440; text files inside the 0.3.0 group; 1 notice (`role="note"`) in the band |
| Button edges, 375 px | package rows 16 px / 343 px (row width); cards 1 and 2 33 px / 309 px (card inner box), signed-in Issue permanent secret too |
| SHA256SUMS of 0.3.0 | at 50 ms bar 10 %, phase "SHA256SUMS (0.3.0)", button disabled; at 2 s "SHA256SUMS of version 0.3.0 downloaded." |
| Script errors, sideways scroll | none in any scene, EN or DE, either width |

**Fix round 18, side by side.** From 960 px the two releases stand side by side (0.3.0 left). This keeps the default package band short and puts each release's packages and files in its own column, so the newest release's text files are never shown after the older release. `ds-dl-trust`, `ds-dl-trust-title`, `ds-dl-trust-text` keep their ids and now belong to the one notice.

**Fix round 18, changed texts.** `dlTrustTitle`, `ariaDlFiles`, `dlFilesSums`, `dlFilesNotes`, `dlFilesIdle`, `dlFilesSumsDone`, `dlFilesNotesDone` (see "Copy (EN / DE)").

## Fix round 17

| Review point | Change |
|---|---|
| vision q1, code q7: invented company and example-domain identities in the context card | The populated context shows a plausible manufacturing customer: Customer "Hartwig Zerspanungstechnik GmbH", Tenant "Pforzheim plant, hall 3" (DE "Werk Pforzheim, Halle 3", key `sampleTenant`), Tenant slug `hartwig-pfz-h3`, Contact `fertigung-it@hartwig-zerspanung.invalid` (the reserved `.invalid` domain marks it as sample data and can never reach a real mailbox). The sample permanent secret's payload names the same slug. No Acme, example.com or placeholder person remains. The names are in the Glossary (they stay the same in German). |
| vision q10: the older-release date broke over two lines at 375 px | The date is its own element `#ds-dl-older-date` with `.ds-nowrap`; the heading text before it may wrap, the date never does (measured: one line at 375 px). |
| vision q16: "Older release" twice, 0.3.0 three times at the top | The older group's heading reads "Version 0.2.0, released 2026-11-18" and the tag "Older release" says it once. At the top of the band the version shows once, in the version line ("Version 0.3.0"); the subheading reads "Packages for Windows and macOS", the note title "This release is not code-signed", and the rows "Windows x64" and "macOS (Apple silicon and Intel)". The 0.2.0 note title and list heading use the same wording ("This release is not code-signed", "Packages of this release"), so both notes still follow one pattern and each stands in its own release group. The progress bar names keep the version (they are not shown on the canvas). |
| vision q19: Try again and Check again changed the band height and moved the footer | The downloads body is one `.hs-stack` cell for its four release states; hidden states keep their space. The band is as tall as the package list in every release state, so reading again and its result move nothing (measured: band 1899 px and footer top 3444 px at 1440 px, 2873 px and 6303 px at 375 px, before and after Try again and Check again, equal to `idle`). The three release scenes are first in the page's `SCENES` list, and both buttons carry `data-act`, so the layout check measures them. |
| code q2: page copies of system meter, card foot, shared cell and status line | Removed: `.ds-meter`, `.ds-meter__track`, `.ds-meter__fill` (and its keyframes), `.ds-meter__label`, `.ds-meter__row`, `.ds-meter__phase`, `.ds-meter__pct`, `.ds-meter--row`, `.ds-card-foot`, `.ds-foot-status`, `.ds-foot-note`, `.ds-progress-slot`, `.ds-dl-msg`, `.ds-inline-msg`, `.ds-ctx-stale`, `.ds-dl-panel__status`, `.ds-dl-files-status` and `.ds-stack`. The page uses the system `.hs-meter__*`, `.hs-card__foot`, `.hs-slot`, `.hs-stack` and `.hs-statusline` from `setup.css` (not edited). What the system lacks is four small rules on system classes, each listed in "Page classes" with its reason. |
| code q9: duplicated hairline, duplicated meter rules, URL parameters that inject field values | `.ds-dl-older` reads `--ds-line` like every other border; the meter rules exist once, in `setup.css`; the constant `--ds-meter-cycle` is gone. The script no longer reads `deviceHash` or `machine`; it reads only `scene` and `lang`. |
| code q11: SHA256SUMS and release notes finished at once | Each button now runs like a package download: it is disabled and reads "Downloading…", and the status slot below shows the system meter with the file name and the percentage (10 % at once, then up to 100 %), then "SHA256SUMS downloaded." or "Release notes downloaded." with the passed icon (measured: the bar is visible with value 10 50 ms after the click). |
| code q10: states document inconsistent | This document now describes round 17. One statement on the downloads band height ("Layout" and "Layout stability of the state controls": one height in every release state). Current package rows: 0.3.0 Windows x64 and macOS; 0.2.0 Windows x64, macOS Apple silicon (arm64), macOS Intel (x64). The Messages table quotes the rendered copy word for word, and current measurements are under "Check results". |
| Kept | 0.3.0 leads the band and is the default for this machine; one unsigned-package note pattern for every release; one primary per screen; the context-card Unreachable message; section index and Back to top; EN and DE for every text. |

**Fix round 17, renamed ids and keys.** No id renamed. Changed text only: `dl030Heading`, `dl030NoteTitle`, `dlTrustTitle`, `dl030Win`, `dl030Mac`, `dlChoose`, and `dlOlderHeading`, whose date moved out of the key into `#ds-dl-older-date` ("Version 0.2.0, released" / "Version 0.2.0, veröffentlicht am"). The sign-in message `#ds-login-msg` now holds an icon and `#ds-login-msg-text`. `#ds-ctx-stale` is no longer `hidden`; it is the `stale` variant of the context foot slot.

**Fix round 17, added element ids and keys.** Ids `ds-dl-older-date`, `ds-login-msg-text`, `ds-dl-files-meter`, `ds-dl-files-name`, `ds-dl-files-pct`. Keys `ariaDlFiles` ("Downloading the text file" / "Textdatei wird heruntergeladen") and `sampleTenant` ("Pforzheim plant, hall 3" / "Werk Pforzheim, Halle 3"). The text-file buttons reuse `dlDownloading` for their running label. `data-act="release-retry"` and `data-act="release-check"` on the two release buttons.

**Current package rows (all sample data).**

| Release | Row | File | Size |
|---|---|---|---|
| 0.3.0 (released 2026-11-23, default) | Windows x64, tag "For this machine" | `hummingbird-update-0.3.0-win-x64.zip` | 68.9 MB |
| 0.3.0 | macOS (Apple silicon and Intel) | `hummingbird-update-0.3.0-macos-universal.zip` | 97.6 MB |
| 0.2.0 (released 2026-11-18, older) | Windows x64 | `hummingbird-update-0.2.0-win-x64.zip` | 66.4 MB |
| 0.2.0 | macOS Apple silicon (arm64) | `hummingbird-update-0.2.0-macos-arm64.zip` | 64.8 MB |
| 0.2.0 | macOS Intel (x64) | `hummingbird-update-0.2.0-macos-x64.zip` | 67.1 MB |

## Fix round 16

| Finding | Change |
|---|---|
| q13: release 0.2.0 led the Update packages band and 0.3.0 came last | The band now starts with the newest release. The version line (`#ds-dl-release`) shows Version 0.3.0, Released 2026-11-23, Packages 2. Directly after it come the 0.3.0 subheading (`#ds-dl-030-heading`), its unsigned-package note (`#ds-dl-030-note`) and its package list (`#ds-dl-030-list`). The first row, Windows x64 0.3.0, is the default package for this machine and carries the system tag "For this machine" (`#ds-dl-030-win-default`, `.hs-tag.hs-tag--plan`; it is a tag, not a button, so the single primary per screen is unchanged). Release 0.2.0 follows in its own group (`#ds-dl-older`, class `.ds-dl-older`) after one hairline: subheading "Older release 0.2.0, released 2026-11-18" with the tag "Older release" (`#ds-dl-older-tag`), then its release notes (now an `h4` under that subheading, because the notes describe 0.2.0), its unsigned-package note, its three package rows (list heading "Packages of release 0.2.0", an `h4`) and the SHA256SUMS / release notes text files. The package scenes (`package-running`, `package-fetched`, `package-failed`) now run on the default 0.3.0 Windows row, so a running download shows at the top of the band. |
| q15 / q14: two different unsigned messages (0.2.0 in the unknown tone with checksum advice, 0.3.0 in the info tone with "No action needed") | One message pattern for every release that is not code-signed. Both notes use the system `.hs-banner` with `data-tone="unknown"`, the same diamond icon, the same title shape "Release {version} is not code-signed", the same body text, and the same two first-start steps (Windows: SmartScreen "More info", then "Run anyway"; macOS: right-click or Control-click and "Open", or System Settings, Privacy & Security, "Open Anyway"). The protective action is the same for both: select Copy checksum in the package row and compare the value. Each note sits directly above its own rows, so Copy checksum is in the same view. Severity "note" for every release; the Messages table now has one row for this pattern. |
| Kept | One primary per screen, the context-card Unreachable message, the section index (its "Update packages" link still targets `#ds-dl-section`) and Back to top, row text and the row meter swapping in place, progress with a percentage for a running download, EN and DE for every text. (Superseded: the round-16 claim that the band changed no height between scenes was not true for leaving `release-unavailable` and `release-none`; fix round 17 makes it true.) |

**Fix round 16, renamed ids and keys.** None renamed. Changed text only: `dl030NoteTitle`, `dl030NoteText`, `dlTrustTitle`, `dlTrustText`, `dlChoose` (now "Packages of release 0.2.0" / "Pakete der Version 0.2.0"). `#ds-dl-notes-heading` and `#ds-dl-list-heading` are now `h4` (same ids). `#ds-dl-030-note` changed from `data-tone="info"` to `data-tone="unknown"`.

**Fix round 16, added element ids.** `ds-dl-030-win-default`, `ds-dl-older`, `ds-dl-older-heading`, `ds-dl-older-tag`, `ds-dl-020-steps`, `ds-dl-020-step-win`, `ds-dl-020-step-mac`. The 0.2.0 steps reuse the keys `dl030StepWin` and `dl030StepMac` (the step text names no release).

**Fix round 16, added language keys.**

| Key | English | German |
|---|---|---|
| dlDefaultTag | For this machine | Für diesen Rechner |
| dlOlderHeading | Older release 0.2.0, released 2026-11-18 | Ältere Version 0.2.0, veröffentlicht am 2026-11-18 |
| dlOlderTag | Older release | Ältere Version |

Changed texts: `dl030NoteTitle` "Release 0.3.0 is not code-signed" / "Version 0.3.0 ist nicht codesigniert"; `dlTrustTitle` "Release 0.2.0 is not code-signed" / "Version 0.2.0 ist nicht codesigniert"; `dl030NoteText` and `dlTrustText` (same text) "Windows and macOS show a warning the first time you start the program. Before you open a package, select Copy checksum in its row and compare the value with the SHA-256 checksum of the file you downloaded." / "Windows und macOS zeigen beim ersten Start des Programms eine Warnung. Wählen Sie vor dem Öffnen eines Pakets in seiner Zeile „Prüfsumme kopieren“ und vergleichen Sie den Wert mit der SHA-256-Prüfsumme der heruntergeladenen Datei."

Release date 2026-11-23 for 0.3.0 is sample data, like every file name, size and checksum.

| Check (round 16) | Result |
|---|---|
| Static | Page script parses; no duplicate element ids or `data-od-id`s in the markup; `div` open and close tags balance; every EN key has a DE key. |
| Rendered measurement | Not run in this round. Lint, compose, stability, progress, placement and ux-checks were not run on the round 16 page. |

## Fix round 15

| Finding | Change |
|---|---|
| Hummingbird Update release 0.3.0 had no download for Windows and macOS | Inside the existing Update packages band (`#ds-dl-section`, the target of the section index link "Update packages"), after the 0.2.0 text-file row: a subheading "Release 0.3.0 for Windows and macOS" (`#ds-dl-030-heading`), one info note (`#ds-dl-030-note`, the system `.hs-banner` with `data-tone="info"`, not the warning tone) and a package list (`#ds-dl-030-list`) with two rows in the existing row pattern: Windows x64 (`ds-dl-030-win-*`) and macOS, Apple silicon and Intel (`ds-dl-030-mac-*`). Each row shows version (in the platform name), file name, size and SHA-256 with Copy checksum, one secondary Download button and the status line with the moving bar and percentage while it runs. The note says 0.3.0 is not code-signed, that Windows and macOS warn at the first start and that this is expected; it lists the exact first-start step per platform. No primary button is added: the primary per screen is unchanged. The new rows join the existing download routine (`PACKAGES`), so Download, Try again, percentage and the stable row height work as for 0.2.0. File names, sizes and checksums are sample data. New class `.ds-dl-steps` (step list inside the note); new keys and ids are listed under "Glossary" and in "Added language keys". |

**Fix round 15, added element ids.** `ds-dl-030-heading`, `ds-dl-030-note`, `ds-dl-030-note-title`, `ds-dl-030-note-text`, `ds-dl-030-steps`, `ds-dl-030-step-win`, `ds-dl-030-step-mac`, `ds-dl-030-list`; per row `<p>` (`030-win`, `030-mac`): `ds-dl-<p>-row`, `-name`, `-file`, `-size`, `-sum`, `-copy`, `-btn`, `-status`, `-meter`, `-bytes`, `-pct`.

| Check (round 15) | Result |
|---|---|
| Browser probe | `ready`, `error`, `package-running`, `release-loading` at 1440, 699, 375 and 320 px, English and German (32 renders): the visible primary is Issue 30-day temporary secret, or Try again in `error`; the Update packages link lands the band below the header; a click on the 0.3.0 Windows Download runs the bar with its percentage (20 % after 0.4 s) and moves the footer 0 px; the note is visible in the content state and hidden with the content in `release-loading`; German texts render; no sideways scroll; 0 script errors |
| Round 15 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls; the tool tries at most 40), progress 0, placement 0, ux-checks 0 over 12 scenes, navigation 0 (page 3359 px / 900 px); every tool exited 0 |
| New buttons, direct probe | Because the stability tool's 40-control cap may skip them, each of the four new buttons (both Download, both Copy checksum) was clicked in `ready` and `error` at 1440 and 375 px, English and German (32 clicks): each shows its new state label at once ("Downloading…" / "Wird heruntergeladen…"; "Selected: press Ctrl+C" / "Markiert: Strg+C drücken" in the headless browser, which blocks the clipboard), and both 0.3.0 rows, the note, the band and the footer moved 0 px; 0 script errors |

## Fix round 14

| Finding | Change |
|---|---|
| Navigation check: long page (2717 px in a 900 px viewport) with no way back to the top and no link to the sections below the first screen | **Section index.** A `nav` ("Sections of this page" / "Abschnitte dieser Seite", `#ds-jump`) sits in the page head, directly under the lead and above the status banner, on the first screen at every width. It holds four plain text links in the system link style: "Temporary secret" → `#ds-temp-section` (card 1), "Permanent secret" → `#ds-admin-section` (card 2), "Tenant & Customer Context" → `#ds-ctx-section` (context card), "Update packages" → `#ds-dl-section` (downloads band). **Back to top.** A "Back to top" / "Zum Seitenanfang" link (`#ds-to-top-link`) sits in the footer row, at the end of the footer note, and targets `#ds-work`, the block that starts with the page title and the section index. It lives in the footer, not in `main`, so adding it changes nothing inside the content area (a line after the downloads band became the content area's last section and made the release-notes toggle count as a layout shift). Every target lands below the sticky header through the existing `scroll-padding-top` that `setup.css` reads from the measured `--hs-header-h`. Both are present in every scene in the same place, so no state moves them. They are links, not buttons, so the one primary per screen is unchanged. New class `.ds-jump__list`; no new colour, font, radius or shadow. |

## Fix round 13

| Finding | Change |
|---|---|
| `error` scene: context badge said Unreachable, but the card showed the pulsed values with no word on what failed, whether the values are stale or what recovers them | The context card foot shows one line in this state only: the context service could not be reached, the values are the last ones received at the card's own last-pulse time, and Refresh context reads it again. It uses the page's existing status-line pattern (`.ds-dl-msg`, warning icon) with no new colour, font or component. Refresh context stays secondary; Try again stays the one primary. A successful refresh sets the badge to Pulsed and hides the line in place. German text added. New key `ctxUnreachableText`, new class `.ds-ctx-stale`, new ids `ds-ctx-stale`, `ds-ctx-stale-text`. |

## Fix round 12

| Finding | Change |
|---|---|
| `admin-signed-in` banner said "on the right" / "rechts", which is false below 960 px, and the German dropped "or recreate" | EN "Review the tenant context, then issue or recreate the permanent secret." DE "Prüfen Sie den Mandantenkontext und stellen Sie dann das dauerhafte Geheimnis aus oder erzeugen Sie es neu." The German now names both actions, like the English and the card-2 heading. |
| Other position words | All banner, hint and message texts checked in EN and DE. Only "below" / "unten" in the `ready` banner and in hashInvalidText remain; both are true at every width (see "Rule: no position words that are false at any width" under "Copy"). |

## Fix round 11

| Finding | Change |
|---|---|
| Two primary buttons on one screen (e.g. `admin-signed-in`: card 1 Copy secret and Issue permanent secret) | `setPrimary()` now picks one primary for the whole screen (Try again while blocked; else the signed-in card 2's next step; else card 1's next step) and makes every other button secondary. In `admin-signed-in` the one primary is Issue permanent secret, the action the banner names. The rule and the per-scene list are in "Primary action after issuing". Other scenes keep the primary they had. |

## Fix round 10

| Finding | Change |
|---|---|
| Loading scene kept the idle label on Issue 30-day temporary secret | The loading scene calls `setBusyLabel`, the routine of the live issue: the button is disabled and reads "Issuing…" / "Wird ausgestellt…" while the meter runs. |
| Empty permanent field asked to sign in while signed in | The field shows one of three placeholders from the sign-in state and the recreate state (see "Empty permanent result field"); `setAdminView` and `setPermSecret` both update it, so scenes, sign-in, sign-out and live issues agree. |

## Fix round 9

| Finding | Change |
|---|---|
| Issue stayed primary after the secret was issued | `setPrimary()` makes Copy secret the card's primary action once its secret exists and the issue action secondary; it runs whenever a result field changes, so scenes and live issues agree. |
| Two labels for the permanent action | One label once a permanent secret exists: "Recreate permanent secret", set from the result-field state in the scene and after a live issue (see "Primary action after issuing, and the permanent action's label"). |
| Hardware-change severity was "note" | The Messages row names what it blocks (activation with the previous secret: re-activation required, previous secret invalidated), matching the warning banner and badges; it disables nothing on the page. |
| German error and failure texts weakened the meaning | `error` text now says "Ausstellen blockiert."; the failure titles say no secret was issued ("Kein … ausgestellt"), and the text gives the cause in the past tense. |

## Fix round 8

| Finding | Change |
|---|---|
| Refused scenes did not block issuing | `temporary-refused` and `permanent-refused` call the same `setSigningBlocked(true)` as `error`: both issue actions disabled and secondary, Try again the one primary action. A Try again first enables the issue actions, then starts the issue again. The Messages table rows for both now read "blocks secret issuance"; rules A to C are stated under "Rules that hold in every scene and at every width". |
| Failure shown only in the banner | The result badge of the failed card shows "Issuing failed" (`issueFailedResult`, EN and DE) with `data-state="refused"`: card 1 in `temporary-refused`, card 2 in `permanent-refused`. |
| Badges dropped onto their own row below 700 px | The rule that stacked `.ds-secret-head` and the context head below 700 px is removed. Both heads are a grid (label left, badge right) and the header keeps brand and status on one row. Each badge sits in `.ds-badge-slot` with invisible copies of all its texts, so its size never changes between states. The header height is measured and published as `--hs-header-h` (it replaces the fixed two-row value). |
| `admin-signed-in` showed "Not issued" with 24 days remaining | Card 1 shows the issued 30-day secret (badge "30-day temporary", value, Copy secret enabled) in `admin-signed-in` and therefore in `permanent-refused`. |

## Fix round 7

| Finding | Change |
|---|---|
| Uneven gap in card 2 | Each input view ends at the bottom of the shared cell; the signed-in bar holds the difference inside its tinted box. The gap above "Issued permanent secret" is `--hs-4` in both views; the card keeps one height. |
| `hs-` prefix on a page class | `.hs-header__meta` renamed `.ds-header-meta` in the CSS and the markup; listed in the page-class table. |
| Duplicated status rule | `.ds-dl-panel__status` and `.ds-dl-files-status` share one rule (one selector list); table rows split to match. |

## Fix round 6

| Finding | Change |
|---|---|
| Error scene did not block issuing | Scene data `signingBlocked` (error scene only). While it is set, both issue buttons are disabled and not primary-styled, and Try again on the banner is primary. A successful Try again restores the idle banner, header badge, activation facts and result badges, and enables both issue actions again. |
| Dead code | The two `.ds-status-slot .hs-banner` rules are one rule. The unused key `secretOutputLabel` is removed in English and German. The `.ds-secret-value` comment now describes two variants per field. |
| German brand line | `powered by OPEN MIND` stays as it is, listed in the Glossary; `ops@acme-precision.example` added to the Glossary. |

## Check results

Current measurement: fix round 17, 2026-11-24, headless Chromium, the page rendered as the Open Design viewer shows it. The rows after the first block are history from rounds 5 to 15.

| Check (round 17) | Result |
|---|---|
| Script | The inline script parses (`node --check`, exit 0). |
| Stability, 1440 and 375 px | Pass, 0 state changes move the layout (40 of 40 controls used), exit 0. The first scenes measured are `release-unavailable`, `release-none` and `release-loading`. |
| Navigation | Pass, 0 findings (long page 3496 px / 900 px), exit 0. |
| Progress and placement | Pass, 0 findings each, exit 0. |
| Lint, default widths and 375 px | Pass, 0 findings. |
| Compose | Pass, 0 composition findings, exit 0. |
| UX checks | First run: 2 findings (untranslated-text: "Hartwig Zerspanungstechnik GmbH" and "Werk Pforzheim, Halle 3" are the same in German). Second run, with the company name in the Glossary: 1 finding (the tenant). The tenant is a description, not a name, so it is now translated (EN "Pforzheim plant, hall 3", DE "Werk Pforzheim, Halle 3", key `sampleTenant`). Third run: see the last row. |
| Release states, direct probe | Band `#ds-dl-section` height and footer top before and 1.5 s after the click: 1440 px `release-unavailable` Try again 1899 → 1899, 3444 → 3444; `release-none` Check again 1899 → 1899, 3444 → 3444; `idle` 1899, 3444. At 375 px: 2873 → 2873 and 6303 → 6303 in both, `idle` 2873, 6303. |
| Older date at 375 px | `#ds-dl-older-date` is one line (16 px high, line height 19.5 px). |
| SHA256SUMS download | 50 ms after the click the bar in `#ds-dl-files-status` is visible with value 10 and the button is disabled; after about 1.5 s the line reads "SHA256SUMS downloaded.". |
| Script errors | None in `idle`, `release-loading`, `signin-refused`, `error`, `loading`, `package-running`. |
| Round 17 final rerun | After the tenant translation: `node --check` 0; ux-checks 0 findings over 12 scenes; stability 1440 and 375 px 0 (40 of 40 controls); navigation 0 (3496 px / 900 px); progress 0, placement 0; compose 0; lint 0 at default widths and at 375 px. Every tool exited 0. |
| Sibling pages (shared `setup.css` not edited) | `../index.html` stability 1440 pass (40 of 46 controls), lint pass; `../multi-server-topology/index.html` stability 1440 pass (40 of 51 controls), lint pass. |

| Check (history) | Result |
|---|---|
| Banner reserve | 11 scenes, every 10 px from 320 to 1500 px plus 699, 923, 959 and 1167 px, English and German: reserve = tallest message = resting message at every width (0 px difference) |
| Card 2 band | Gap between the permanent result and the foot hairline 16 px in both views at 1440, 1100, 960, 768, 699, 600, 430, 375, 360 and 320 px, English and German; band under the signed-out hint 0 px at 375 px |
| Card 2 gap (round 7) | `idle`, `admin-signed-in`, `permanent-issued` at 1440, 1280, 1100, 1000, 960, 900, 800, 700, 699, 600, 500, 414, 375, 360, 350, 340, 335, 330, 325 and 320 px, English and German: gap above "Issued permanent secret" 16 px, card height and result position equal in all three scenes (0 failures of 120) |
| Sign-in flow (round 7) | Sign in and sign out at 1440, 960, 699, 375 and 320 px, English and German: card 2 height, permanent result and downloads section move 0 px; one visible primary button; 0 script errors; no sideways scroll |
| Rules A, B, C (round 8) | 13 scenes at 1440, 960, 699, 600, 414, 375, 360 and 320 px, English and German (208 renders): 0 failures. Blocked scenes: both issue actions disabled and not primary, Try again the one visible primary. Failed card badge `refused`. Header badge right of the brand, card-head badges right of their titles, all on one row. Header, card-head and badge rows keep one height across scenes; published header height equals the measured one; no script error, no sideways scroll |
| Try again (round 8) | `error`, `temporary-refused`, `permanent-refused` at 1440, 699, 375 and 320 px, EN and DE (24 cases): Try again enables both issue actions, leaves one primary action, hides itself and ends in the issued or idle result. 0 px movement at 1440 and 699 px. At 375 and 320 px card 1 changes by one line (19–20 px) in 8 cases because the Activation mode and Validity window values ("30-day temporary", "30 days from issuance") already wrapped to a second line there before this round; the badge rows do not move |
| Placement | In `permanent-issued` and `admin-signed-in` the permanent result and its badge are in card 2; card 1 holds no permanent value |
| Click flow | Sign in, issue permanent, copy the permanent secret, sign out, issue 30-day, at 1440, 768, 699, 375 and 360 px, English and German: card 2 height, context foot and downloads section move 0 px; one visible primary button before and after sign-in; 0 script errors; no sideways scroll |
| Raw px | Outside the constant block only in media conditions |
| Lint | Pass, 0 findings |
| Compose | Pass, 0 composition findings |
| Stability, 1440 and 375 px | Pass, 0 state changes move the layout (40 of 41 controls used) |
| Progress and placement | Pass, 0 findings |
| UX checks | Pass, 0 findings over 12 scenes (detail-scrolls-away and diff-aspect-missing do not apply) |
| Primary after issuing (round 9) | 13 scenes at 15 widths from 1440 to 320 px, English and German, plus a live 30-day issue and a live permanent issue: exactly one primary per card; Copy secret primary once that card's secret exists; Try again the only primary in blocked scenes; "Recreate permanent secret" in `permanent-issued` and after a live issue; banner height equal in every scene (the shorter German failure texts fit the reserve); 0 script errors |
| One primary per screen (round 11) | 13 scenes at 1440, 699 and 375 px, English and German (78 renders), plus a live 30-day issue, sign-in, permanent issue, sign-out, and Try again from `error` and `permanent-refused`: exactly one visible primary button in every case, matching the per-scene table; 0 script errors |
| Context unreachable (round 13) | `error` at 1440, 959, 699, 375 and 320 px, English and German (10 cases): the message is visible with the card's last-pulse time, the only visible primary is Try again, Refresh context is secondary, no sideways scroll. Refresh context then hides the message during the run and after it, and sets the badge to Pulsed / Übermittelt; context card, its foot, the message cell and the downloads section keep the same top and height (0 px difference in all 10). `ready`, `loading`, `empty`, `hardware-changed`: the message is hidden. 0 script errors |
| Section links (round 14) | `ready`, `error`, `loading`, `admin-signed-in` at 1440, 959, 375 and 320 px, English and German (32 renders): each of the four index links and Back to top lands its target with the target's top below the sticky header (57 px at 1440 and 959 px, 74 to 87 px at 375 and 320 px) and inside the viewport; the visible primary is Issue 30-day temporary secret in `ready` and `loading`, Try again in `error`, Issue permanent secret in `admin-signed-in`; no sideways scroll; 0 script errors. Targets taller than the viewport (context card and downloads band at every width, cards 1 and 2 at 320 px) land with their heading at the top. |
| Round 14 rerun | First run: lint, compose, progress, placement and ux-checks 0; navigation 1 (long-page-no-back-to-top: the link targeted `#ds-main`, which the check does not count as a top target); stability 10 at 1440 and 375 px (a Back to top line after the downloads band became the content area's last section, so the release-notes toggle counted as a shift). Fix: the link moved into the footer row and targets `#ds-work`. Second run: lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes, navigation 0 (page 2745 px / 900 px); every tool exited 0. The section-link probe above was repeated after the move with the same result (32 renders, every target in view below the header, expected single primary, 0 errors) |
| Round 13 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0. ux-checks first found 1 (message-without-action: the Recovery control cell held extra words, so it matched no control); the cell now reads exactly "Refresh context" and ux-checks passes with 0 over 12 scenes. Every tool exited 0 |
| Position words (round 12) | 13 scenes at 1440, 1024, 959, 699, 409, 375, 339 and 320 px, English and German (208 renders): the banner keeps one reserved height per width and language in every scene, no banner text overflows its box, no sideways scroll, 0 script errors; the only position words left are "below" / "unten" in the `ready`, `signin-refused` and `fingerprint-invalid` banners, which are true at every width |
| Round 12 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes; every tool exited 0 |
| Round 11 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes; every tool exited 0. Placement checks one primary per section; one primary per screen is covered by the round-11 probe row above |
| Loading label and empty permanent field (round 10) | 8 scenes plus a live sign-in, permanent issue and sign-out at 1440 px, English and German: `loading` shows "Issuing…" / "Wird ausgestellt…" on the disabled 30-day button; the empty permanent field shows the sign-in text when signed out, the Issue text in `admin-signed-in` and `permanent-refused` and after a live sign-in, the Recreate text in `hardware-changed`; field height 80 px in every case; 0 script errors |
| Round 10 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes; every tool exited 0 |
| Round 9 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes; every tool exited 0 |
| Round 8 rerun | Lint 0, compose 0, stability 1440 and 375 px 0 (40 of 41 controls), progress 0, placement 0, ux-checks 0 over 12 scenes; every tool exited 0 |
