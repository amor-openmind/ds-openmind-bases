# Hummingbird Setup — setup page (`index.html`, `setup.js`, `setup.css`)

States, copy, directions and design-system contract for the Setup page. The seven-stage stepper, the gates and the Install footer are kept; this round adds the install scope (solo install of one module or app) and the Release security status.

## Directions considered

1. **Two cards at the end of the Access & context screen (chosen).**
   - Layout idea: keep the existing first screen (what setup does, existing installation, Legacy Coredaemon) and add two flat cards after it: Release security, then What to install. The Install footer stays the one primary action and its label and reason follow the chosen scope.
   - What the user sees first: the stage title and an "On this page" line with links to every section; the install scope card sits directly above the footer, so the choice and the Install button read as one unit.
   - Why: the scope choice is the last decision before Install, and the footer is already the install action. No new screen, no new navigation level, and the stepper keeps its seven stages.
2. **A separate "Install scope" step in the stepper.**
   - Layout idea: an eighth stage between Services and Admin setup holding the module list.
   - Why not: the stepper mirrors the setup plan steps reported by the setup program; an eighth stage would claim a plan step that does not exist and break the stage numbering the program reports.
3. **Scope picker inside the Install footer (popover).**
   - Layout idea: a "Full product ▾" menu beside the Install button.
   - Why not: it hides which modules stay untouched and what each one needs, and a popover over the sticky footer would cover the refusal message and its recovery control.

### Directions considered for `solo-unsigned`

1. **In-slot refusal row + inline reversible confirm checkbox inside `#hs-sec-scope` (chosen).**
   - Layout idea: extend the existing `.hs-slot` in What to install with a fourth grid-cell layer (`#hs-scope-unsigned`, `.hs-unsigned`) rendered by `setup.js` for both preview and live modes, holding the plain-language refusal line on the left and the reversible `Allow installing this unsigned release` checkbox (`#hs-unsigned-confirm`, unchecked by default) plus `Check again` in `.hs-unsigned__actions` on the right. Because the layer is always present in `.hs-slot` (hidden with `data-on="false"` when inactive), the slot height stays identical across default and `solo-unsigned` at 1440 and 375 px.
   - What the user sees first: every gate passed in the stepper, the `om-nexus` row marked `Unsigned` (`Not signed by the publisher.`), the plain-language refusal explaining that `om-nexus 0.3.0` is not signed by the publisher and that ticking the box allows installing this one unsigned release, the deliberate `Allow installing this unsigned release` checkbox, and `Check again`; Install stays disabled until checked, then updates the summary line in place and becomes the sole primary.
   - Why: keeps zero layout shift across toggling confirmation, rechecking, or switching scopes, stays reversible before Install, uses one rendering path and one copy source in `setup.js`, and reuses `.hs-slot`, `.hs-statusline[data-tone="refused"]`, and `.hs-btn` with no new modal or banner clutter.
2. **Modal confirmation dialog on clicking Install.**
   - Layout idea: keep Install enabled for `om-nexus` and open a `<dialog>` warning about the unsigned release after Install is pressed.
   - Why not: hides the refusal before clicking Install, breaks the rule that Install stays disabled while a refusal blocks it, and makes the choice harder to inspect or reverse before pressing Install.
3. **Top-of-footer refusal banner with an inline Allow button.**
   - Layout idea: render the unsigned refusal in `#hs-banner` above the sticky footer with an "Allow unsigned" button.
   - Why not: separates the trust refusal from the `om-nexus` row in What to install, duplicates the refusal-banner slot reserved for connection/program errors, and turns a reversible checkbox choice into a one-way button.

## Layout

- Order on the Access & context screen: stage title and lead, section links ("On this page:"), Existing installation, Legacy Coredaemon, Release security, What to install, Next stages (the six following stages as buttons, with Back to top). The generic three-box "What setup will do" grid is removed so the first screen opens directly with the operator's task.
- Shared column line: every card row with a trailing value uses one trailing column (`--hs-col-trail`): the scope tags in What to install, the values in Release security, the count and Configure components in Legacy Coredaemon, the Native path field of each module. So tags, values and actions start on one edge line in every card.
- Footer (`.hs-footer--sticky`): sticky at the bottom from 900 px up so the Install reason, blocking-stage link, Install button and any active banner (`#hs-banner` inside the footer) stay in view alongside the operator's work without pushing sections below when banners appear. Below 900 px the footer sits at the bottom of the page flow so it never crowds small viewports. The note sits on the left; on the right sit the Install reason, a link "Go to {stage}" to the stage that blocks Install (shown only when a stage blocks it and that stage is not open), and Install. The link is a secondary text link; Install stays the one primary.
- Configure components opens the Legacy Coredaemon component list in a dialog; the page under it does not change.
- Release security is a plain status card: head with title and On/Off badge on one row at every width, an optional refusal shown with the design-system Banner (`.hs-banner[data-tone="refused"]`), the explanation, a label/value list (Installation number, Host, Releases bound, Install signature, Secret key), and a foot with the copy status line and "Copy installation number".
- What to install is a radio list: Full product first, then every installable module. The Hummingbird runtime is listed as a row with no radio ("Installed with every module"). Each row shows what it needs and a tag that says what the chosen scope does to it: Installs, Needed, Untouched, Missing, Installed.
- Under the list one reserved slot holds three layers in one grid cell: the summary line, the progress meter, and the refusal row. Only one is visible; the cell keeps the height of the largest, so selecting, installing, finishing or refusing moves nothing after it.

## One primary action

Rule: one primary-styled action on the whole screen, footer included.

- Install (footer) is primary only while it can act (every gate passed, no missing dependency, no refused release, no banner that blocks Install) **and** the open screen has no primary action of its own.
- In `admin-open` the screen's own primary is **Open setup page** in the Admin card. Install stays enabled but is drawn as a plain button, so only one amber primary shows. (`screenHasPrimary()` in `setup.js`: Admin setup stage open and the program reported the setup address.)
- While a banner whose severity is "blocks Install" shows (`request-unknown`, `program-lost`, missing key), Install is disabled and not primary; the banner's Check again is the recovery control.
- In the Legacy Coredaemon dialog (`legacy-components`) the primary is **Done**; the dialog is modal, so the page under it (and its footer) cannot be used while it is open.
- Submit answers is primary only while it can submit and Install cannot act.
- In `solo-refused` the primary is **Check again** in the scope slot; Install is disabled.
- In `solo-unsigned` before confirmation, **Check again** in the scope slot is primary and Install is disabled; once the operator checks **Allow installing this unsigned release**, **Check again** becomes secondary and **Install** becomes the single primary action.
- In `security-refused` the primary is **Copy installation number** (the number the operator sends to get the right release); Install is disabled.
- While installing and after installing, nothing is primary: Install shows "Installing…" or "Installed" and is disabled.

## Results of actions (scenes)

Scenes by `?scene=<name>` only, language by `?lang=en|de` (defaults `full`, `en`). There is no second URL key and no scene switcher on the canvas. The scenes `solo-*`, `security-*`, `services-pending` and `admin-open` show the interview as submitted and every gate before install as passed; the scenes from `legacy-components` on start from the `full` sample and change only what they name. The order in the page's scene list puts the scenes that carry controls or kept labels first (full, solo-select, solo-deps, solo-installing, solo-refused, security-refused, not-evaluated, legacy-components, services-pending, admin-open, request-refused, program-lost), because the measuring tools read the first twelve; the table below is grouped by topic.

| Scene | What it shows | Install footer |
|---|---|---|
| `full` | The sample: Singleton ownership refused; Full product chosen. | Disabled: "Install disabled: Singleton ownership did not pass. Another owner manages these services on this host. Stop or remove that owner, then run setup again in the setup program." with the link "Go to Singleton ownership". |
| `solo-select` | om-nexus chosen. It needs only the Hummingbird runtime. Every other module is Untouched. | Primary: "Installs om-nexus only. 5 modules stay untouched." |
| `solo-deps` | System Sync chosen. Admin Dashboard and User Management are tagged Needed; the rest Untouched. | Primary: "Installs System Sync, Admin Dashboard and User Management only. 3 modules stay untouched." |
| `solo-installing` | om-nexus installing: progress bar at 62 % with the phase "Unpacking om-nexus"; radios disabled. | "Installing…", disabled; reason "Installing om-nexus: 62% done." |
| `solo-installed` | om-nexus installed; its tag and the runtime tag read Installed; summary "om-nexus is installed. 5 modules were not touched." | "Installed", disabled. |
| `solo-refused` | System Sync chosen; User Management is Missing (not in the release package, not on this host). Refusal row with Check again. | Disabled: "Install blocked: System Sync needs User Management, which is not available." |
| `solo-unsigned` | All pre-install gates passed (including Singleton ownership and Release evidence in the stepper); `om-nexus` chosen; plan refused (`solo_release_unsigned`) because release `om-nexus 0.3.0` is not signed by the publisher. The `om-nexus` row shows `Not signed by the publisher.` and `Unsigned`. Scope slot shows the plain-language refusal message, `Check again` (primary until confirmed), and the unchecked, reversible `Allow installing this unsigned release` confirmation checkbox (`#hs-unsigned-confirm`, `data-od-id="scope-unsigned-confirm"`). Checking it switches the message in place to the unsigned-install summary (`Installs unsigned om-nexus 0.3.0 only. 5 modules stay untouched.`), demotes `Check again`, and enables Install as the single primary. | Disabled until confirmed: "Install disabled: om-nexus 0.3.0 is not signed by the publisher. Confirm in What to install to allow installing this one unsigned release." Once confirmed, Primary: "Installs unsigned om-nexus 0.3.0 only. 5 modules stay untouched." |
| `security-on` | Release security On, bound since 14 Nov 2026; signature checked; key held. The three live cards after What to install and before Next stages show: Device activation permanent (`Permanent` passed badge, "Permanent activation active for this machine."); First tenant & customer filled but not saved (`Not saved yet` badge, sample values `Plant North`, `plant-north`, `Nordwerk Fertigung GmbH`, `ops@plant-north.invalid`, `DE`, `Main CNC hall`); Deployment mode & release source with `Offline folder` badge, Native selected, Offline folder `C:\OM\OfflineReleases` and `4 package file(s) found`. | Primary (full product). |
| `security-off` | Release security Off; Releases bound No; signature Not checked; key Not created. The three live cards show: Device activation temporary (`Temporary (30 days)` passed badge, 24 day(s) remaining until `2026-12-21`, hardware hash and Hummingbird Device Seal link); First tenant & customer empty (`Not saved yet` badge, all six fields empty); Deployment mode & release source online (`Online DMZ SVN` badge, Docker selected, Online DMZ SVN selected in the segmented controls). | Primary (full product). |
| `security-refused` | Refusal note for release 2.6.0 bound to another installation; Release evidence step refused. | Disabled: "Install blocked: the release is not bound to this installation." |
| `not-evaluated` | Setup has not run the plan: no stage has a step and nothing is observed on the host. The Prerequisites stage is open: "Observed on this host" says "Nothing observed yet.", the Checks card shows the empty state "Not evaluated yet" with "Setup has not checked this stage. Results show here once the plan runs." and the plan line "Plan: Not started". The stepper reads "Not evaluated" under every stage, Access & context included. | Disabled: "Install disabled: Prerequisites has not been checked yet. Setup checks it when the setup program runs the plan." (Prerequisites is the open stage, so no link.) |
| `legacy-components` | The `full` sample with the Legacy Coredaemon component dialog open: filter, group buttons, Select all, Deselect all, the repository list and Done. | As `full`. |
| `services-pending` | Services stage open while the plan works on Service start: its badge reads Running; a card "Starting the services. This page updates on its own." with a progress bar of the setup steps done (57 %) and the phase "Service start: Running. 4 of 7 setup steps done." (the program reports done 4, total 7). | Disabled: "Install disabled until setup finishes: 57% of the setup steps are done." |
| `admin-open` | Admin setup stage open; every gate passed; the card "Open the Admin Dashboard setup page" with the address `https://plant-host-01:8443/setup` and "Open setup page" (the one primary). | Enabled, plain (not primary): the screen's primary is Open setup page. |
| `connecting` | Before the setup program answers: the two-column layout and 7-stage stepper stay in place (each stage disabled and marked `Not evaluated` so the panel head never shifts when the state loads); the title "Connecting to the setup program", a progress bar at 40 % "Connecting…", and the header status "Connecting… 40%". | Disabled: "Install disabled: waiting for the setup program to answer." |
| `request-refused` | `full` with the refusal surfaced in two linked places: (1) inside Existing installation's status line (`[data-od-id="interview-status"]`, `data-tone="refused"`): "Change to Native path of HB filesystem was refused." with a direct "View details" link (`#hs-banner`) so the refusal is visible beside the field at narrow widths too; and (2) the full banner in `#hs-banner`: "The setup program refused your change to Native path of HB filesystem in Existing installation.", "This page shows the state the program kept. Make the change again there, or ask the person who runs the setup program why it was refused.", "The setup program did not accept this answer." (plain-language operator words for `answer_refused`, with no raw code on canvas), "Go to Existing installation", and Dismiss. | As `full` (the refusal is a note). |
| `request-unknown` | Every gate passed (as `solo-*`), with the banner inside the sticky footer: "The setup program is not running." / "The request may not have arrived. Check the state before you try again." and Check again in the same view as the footer reason; no Dismiss. | Disabled: "Install disabled: the last change may not have reached the setup program. Select Check again above." |
| `program-lost` | `full` after the program stopped answering: banner inside the sticky footer with Check again in the same view as the footer reason, no Dismiss; header "Setup program not answering". | Disabled: "Install disabled: the setup program is not answering." |
| `stage-refused` | `full` with the Singleton ownership stage open: its Checks card shows the step with the flag "First refusing step", the Refused badge and the line "Another owner manages these services on this host." (the operator words for `setup_singleton_conflict`). The plan line shows Plan Refused, Outcome Refused and "Changes: This plan only checks the host. To make changes, run setup in the setup program." It shows no Code chip, because the step row already says the code in words. | Disabled, gate reason as `full`; no link (the stage is open). |
| `step-unknown` | Singleton ownership reported without a result: the step reads Unknown with the flag "First step not passed"; plan "Unknown". | Disabled: "Install disabled: Singleton ownership has no result yet. This page updates when setup reports it." |
| `gates-unreported` | Every step passed, but the program has not reported that Install may run. | Disabled: "Install disabled: the setup program has not reported which stages passed." |
| `interview-submitting` | Existing installation while the program takes the answers: Submit reads "Submitting…" and is disabled; a progress bar "Submitting…" at 67 % (2 of 3 answers taken) above the submit bar. | As `full`. |
| `submit-unconfigured` | Existing installation with no server for answers: the submit bar says "No server is configured for answers, so submit is unavailable. Setup keeps your answers on this host only."; Submit disabled. | As `full`. |
| `interview-refused` | The program refused the readback: under Load, "The setup program could not use this readback. Paste the full readback from the existing installation, then select Load again. The readback format or content could not be verified." (plain-language operator words for `readback_refused`, with no raw code on canvas); the reserved module-rows area below it shows the filled placeholder `.hs-empty--fill` ("No existing modules loaded" / "Module rows (Product, mode and Native path) and the confirmation box appear here once a valid readback is loaded."); status line reads "No readback loaded." (clears the stale 3-module count). | As `full`. |
| `host-checking` | Prerequisites while the program checks the host: badge Running, a progress bar at 67 % whose phase names what it counts: "Host checks: 2 of 3 done" (DE "Host-Prüfungen: 2 von 3 erledigt"), Operating system Linux, Architecture Not observed, Free space Not observed. The Checks card lists Host facts Running and the plan line reads "Plan: Running" (no Outcome, no Code, no Changes line). The stepper reads Running under Prerequisites and Not run under Docker readiness and Singleton ownership; no later stage reads Refused. | Disabled: "Install disabled until setup finishes: 0% of the setup steps are done." (the program reports 0 of 7 plan steps done; the 67 % above counts host checks inside the first step, so both numbers are true, and each one now says what it measures: "setup steps" in the footer, "Host checks" on the meter). No link: Prerequisites is the open stage. |
| `admin-wait` | Admin setup stage opened before the earlier stages passed: "Setup address not available yet" / "The address appears here when every earlier stage has passed." | Disabled, gate reason as `full`, with "Go to Singleton ownership". |
| `legacy-filter-empty` | The component dialog with the filter "hyperCAD": "No repository matches this filter."; Select all and Deselect all disabled; "Showing 0 of 15." | As `full`. |
| `copy-blocked` | `full` after the browser blocked the clipboard: Release security's status line reads "Copying was blocked. Select the number and copy it by hand." | As `full`. |
| `no-key` | Fatal screen "This setup link is missing its key." / "Reopen it from the setup program." | Disabled: "Install disabled: this setup link is missing its key." |
| `program-down` | Fatal screen "The setup program is not running." / "Start setup on this server again. It opens this page for you." | Disabled: "Install disabled: not connected to the setup program." |
| `not-reported` | `full` before the program reported Legacy Coredaemon, Release security and the install scope: Legacy Coredaemon shows its "has not reported" line; Release security shows the `Not reported` badge, its status line, the five key/value rows with `Not reported` inside the reserved height; What to install shows its status line and the non-interactive placeholder module list (`Not reported` tags) inside the reserved height. | As `full`. |
| `legacy-no-package-name` | `full` with Legacy Coredaemon reported but without a package name: the bundle shows "Package name not reported yet". | As `full`. |
| `live-expired` | All pre-install gates passed (as `solo-*`). The three live cards show: Device activation expired (`Expired` refused badge, refused status line "Temporary secret expired. Services stay locked until a permanent activation secret is applied."); First tenant & customer saved (`Saved` passed badge, populated fields); Deployment mode & release source with `Offline folder` badge, Native selected, Offline folder `C:\OM\OfflineReleases` and the refused alert "No valid release package found in this folder. Enter a folder containing full.zip, patch.zip, or release-manifest.json and select Verify offline folder." | Disabled (`gates.canInstall: false`, activation not valid). Footer reason (`whyActivation`): "Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first." Blocking link: "Go to Device activation" → `#hs-sec-activation`. |
| `live-hardware-changed` | All pre-install gates passed. Device activation after a hardware change (`Hardware changed` refused badge, refused status line "Hardware change detected. Request a new 30-day temporary secret from Hummingbird Device Seal and paste it below."); First tenant & customer saved; Deployment mode & release source online (Docker, Online DMZ SVN). | Disabled (`gates.canInstall: false`, activation not valid). Footer reason (`whyActivation`): "Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first." Blocking link: "Go to Device activation" → `#hs-sec-activation`. |
| `live-activation-error` | All pre-install gates passed. Device activation `Not activated` badge with its status line, the sample secret `HBS1.invalid-sample-signature` in the textarea and the inline refused alert (`[data-od-id="activation-error"]`): "The device secret was not accepted for this host. Check that it matches the hardware hash above, then select Apply device secret again." — no raw error code chip; First tenant & customer filled (not saved); Deployment mode & release source with a valid offline folder (`4 package file(s) found`). | Disabled (`gates.canInstall: false`, activation not valid). Footer reason (`whyActivation`): "Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first." Blocking link: "Go to Device activation" → `#hs-sec-activation`. |
| `admin-credentials` | Admin setup stage open (`admin-open` base) with the `User Management & Admin Dashboard credentials` block (`[data-od-id="admin-credentials-card"]`): owner line naming `User Management`, User Management URL, Username (`hb-admin`) + `Copy`, masked Password (`••••••••••••`, `data-masked="true"`) + `Reveal`/`Hide` toggle + `Copy` on one line like the Username row, and the local credentials file path (`data-od-id="admin-saved-path"`, wraps in full inside the card). From 900 px up the footer stays in the page flow in this scene, so it never covers the "Saved locally" row. | Enabled, plain (not primary): the screen's primary is Open setup page. |

### State to scene map

The page declares 36 scenes (the review capture accepts at most 39). The three live cards after What to install and before Next stages in Access & context (Device activation, First tenant & customer, Deployment mode & release source) are independent of each other and of Release security, so one scene shows one state of each card at once. The five Device activation states each change the same badge and status line, so each one has its own scene and its message stays visible. The earlier single-card scene names still work: `setup.js` maps each one (`SCENE_ALIASES`) to the combined scene listed in the third column, so old links keep showing the state they named.

| State | Scene that shows it | Earlier scene name (still opens it) |
|---|---|---|
| Sample: Singleton ownership refused, Full product chosen | `full` | — |
| om-nexus chosen, needs only the runtime | `solo-select` | — |
| System Sync chosen with Needed dependencies | `solo-deps` | — |
| Solo install running (62 %) | `solo-installing` | — |
| Solo install done | `solo-installed` | — |
| Solo dependency missing (User Management) | `solo-refused` | — |
| Solo release not signed by the publisher, confirmation | `solo-unsigned` | — |
| Release security On | `security-on` | — |
| Release security Off | `security-off` | — |
| Release refused: bound to another installation | `security-refused` | — |
| Plan not evaluated | `not-evaluated` | — |
| Legacy Coredaemon component dialog open | `legacy-components` | — |
| Legacy Coredaemon filter with no match | `legacy-filter-empty` | — |
| Legacy Coredaemon without package name | `legacy-no-package-name` | — |
| Services starting (57 %) | `services-pending` | — |
| Admin setup address ready | `admin-open` | — |
| Admin setup address not available yet | `admin-wait` | — |
| Admin credentials: User Management URL, username, masked password with Reveal/Hide, local file | `admin-credentials` | — |
| Change refused (banner and inline line) | `request-refused` | — |
| Change may not have arrived | `request-unknown` | — |
| Setup program stopped answering | `program-lost` | — |
| Connecting (40 %) | `connecting` | — |
| Link without key (fatal) | `no-key` | — |
| Setup program not running (fatal) | `program-down` | — |
| Legacy Coredaemon, Release security and install scope not reported | `not-reported` | — |
| Stage screen with first refusing step | `stage-refused` | — |
| Step without result (Unknown) | `step-unknown` | — |
| Gates not reported | `gates-unreported` | — |
| Answers submitting (67 %) | `interview-submitting` | — |
| No server for answers | `submit-unconfigured` | — |
| Readback refused | `interview-refused` | — |
| Host checks running (67 %) | `host-checking` | — |
| Clipboard blocked for installation number | `copy-blocked` | — |
| Device activation: Permanent | `security-on` | `activation-permanent` |
| Device activation: Temporary (30 days), 24 day(s) remaining | `security-off` | `activation-temporary` |
| Device activation: Expired | `live-expired` | `activation-expired` |
| Device activation: Hardware changed | `live-hardware-changed` | `activation-hardware-mismatch` |
| Device activation: Not activated, secret not accepted (inline error) | `live-activation-error` | `activation-error` |
| Device activation: Not activated, no secret yet (status line "No active device secret yet…") | `live-activation-error` (status line above the error alert) | `activation-error` |
| Device activation: Active without a reported mode (badge `Active`) | not shown in a scene; the setup program has no sample for it, as before this round | — |
| Device activation: generic error "Could not apply the device secret…" | not shown in a scene; it is the fallback text for an unknown refusal code, as before this round | — |
| First tenant & customer: empty, Not saved yet | `security-off` | `tenant-empty` |
| First tenant & customer: filled, Not saved yet | `security-on`, `live-activation-error` | `tenant-filled` |
| First tenant & customer: Saved | `live-expired`, `live-hardware-changed` | `tenant-saved` |
| Deployment: Docker + Online DMZ SVN | `security-off`, `live-hardware-changed` | `deployment-modes` |
| Deployment: Native + Offline folder valid (4 package files) | `security-on`, `live-activation-error` | `offline-folder-valid` |
| Deployment: Native + Offline folder missing (refused alert) | `live-expired` | `offline-folder-missing` |

Combining the live cards into `security-on` and `security-off` keeps those two scenes' Release security content as it was; the live cards sit inside the last section of the page (`#hs-sec-final`), before its one Next stages / Back to top block, so every section above keeps one position in all scenes (Fix round 13). In `security-off` and `security-on` Install stays enabled because both activation states there are valid. In `live-expired`, `live-hardware-changed` and `live-activation-error` the sample sets `gates.canInstall: false` exactly as the earlier `activation-expired`, `activation-hardware-mismatch` and `activation-error` scenes did, so Install is disabled; `installView()` (unchanged) disables it.

Footer in the three live scenes (Fix round 13), at every width:

| Scene | Footer reason (EN) | Footer reason (DE) | Blocking link |
|---|---|---|---|
| `live-expired`, `live-hardware-changed`, `live-activation-error` | Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first. | Installieren gesperrt: Vor der Installation ist eine Geräteaktivierung erforderlich. Fügen Sie unter Geräteaktivierung einen Geräteschlüssel ein und wählen Sie Geräteschlüssel anwenden, oder wählen Sie zuerst 30-Tage-Schlüssel anfordern. | "Go to Device activation" / "Zu Geräteaktivierung", `href="#hs-sec-activation"`; it opens Access & context and scrolls the Device activation card to just below the sticky header |

The reason is chosen by `failingGate()`: when `state.deviceActivation` exists and its `valid` is not `true`, the activation gate comes first, ahead of any stage gate, and `gateWhy()` returns `whyActivation`.

Choosing another radio in a solo scene changes the tags, the summary line and the Install label in place at once (click feedback). Copy installation number changes the copy status line in place to "Installation number copied." or, when the browser blocks the clipboard, to the manual-copy hint.

## Messages

| Message | Recovery control | Severity |
|---|---|---|
| {module} cannot be installed: {dependency} is missing. | Check again (scope slot, primary); or choose another scope in the same list | blocks Install |
| Install blocked: {module} needs {dependency}, which is not available. (footer reason) | Check again in the scope slot above | blocks Install |
| {mod} {ver} is not signed by the publisher. Tick the box to allow installing this one unsigned release. (`solo-unsigned`, backend code `solo_release_unsigned`) | Allow installing this unsigned release (reversible checkbox in the scope slot); Check again (scope slot, primary until confirmed); or choose another scope in the same list | blocks Install (until confirmed) |
| Install disabled: {mod} {ver} is not signed by the publisher. Confirm in What to install to allow installing this one unsigned release. (footer reason, `solo-unsigned`) | Allow installing this unsigned release in What to install | blocks Install (until confirmed) |
| Release {release} was refused: it is not bound to this installation. Its signature belongs to installation {other}. Ask your OPEN MIND contact for the release of installation {inst}, or download it again from the Admin Dashboard of this installation. | Copy installation number (same card, primary) | blocks Install |
| Install blocked: the release is not bound to this installation. (footer reason) | Copy installation number in Release security | blocks Install |
| Release security is off. Releases install and start without a signature check. Turn it on in the setup program to bind releases to this installation. | none | note: disables nothing; the switch lives in the setup program, not on this page |
| Copying was blocked. Select the number and copy it by hand. (`copy-blocked`) | the installation number in the list is selectable text; Copy installation number stays usable | note |
| No server is configured for answers, so submit is unavailable. Setup keeps your answers on this host only. (submit bar, `submit-unconfigured`) | none | note: Submit is unavailable; Install does not depend on it; the server for answers is set in the setup program |
| Submitting… (submit bar and its progress bar with percentage, `interview-submitting`) | none | note: the bar shows the answers taken; the page updates when the program answers |
| The setup program could not use this readback. Paste the full readback from the existing installation, then select Load again. The readback format or content could not be verified. (`interview-refused`, backend code `readback_refused`) | Load (same card, beside the readback field) | blocks Submit answers |
| Checking this host… (Observed on this host, with its progress bar and percentage, `host-checking`) | none | note: the bar shows the host checks done |
| Setup address not available yet. The address appears here when every earlier stage has passed. (`admin-wait`) | Go to {stage} (footer link to the stage that blocks) | note |
| No repository matches this filter. (`legacy-filter-empty`) | Filter repositories field (clear or change the text) and the All group button, same dialog | note |
| Install disabled: the last change may not have reached the setup program. Select Check again above. (footer reason, `request-unknown`) | Check again (in the banner inside the sticky footer, in the same view directly above the footer reason) | blocks Install |
| The setup program has not reported which modules it can install. | none | note: shown until the program reports; nothing for the operator to do on this page |
| The setup program has not reported the release security state. | none | note: shown until the program reports; nothing for the operator to do on this page |
| The setup program has not reported the legacy package yet. | none | note: shown until the program reports; nothing for the operator to do on this page |
| Package name not reported yet | none | note: shown until the program reports the package name; the repository list stays usable |
| Install disabled: {stage} did not pass. {fix} (footer reason; {fix} is the stage's fix line below) | Go to {stage} (footer link beside the reason) | blocks Install |
| Install disabled: {stage} has no result yet. This page updates when setup reports it. (footer reason; a step reads Unknown) | Go to {stage} (footer link beside the reason) | blocks Install |
| Install disabled: {stage} has not been checked yet. Setup checks it when the setup program runs the plan. (footer reason) | Go to {stage} (footer link; not shown while that stage is open) | blocks Install |
| Install disabled until setup finishes: {pct} of the setup steps are done. (footer reason) | Go to {stage} (footer link to the running stage, e.g. Services or Prerequisites; not shown while that running stage is already open, as in `services-pending` and `host-checking`, where the running stage's progress bar is already in view) | blocks Install |
| Install disabled: the setup program has not reported which stages passed. (footer reason) | none | blocks Install (until the program reports) |
| Install disabled: waiting for the setup program to answer. (footer reason) | none | blocks Install (the connection progress bar shows the wait) |
| Install disabled: the setup program is not answering. (footer reason, `program-lost`) | Check again (in the banner inside the sticky footer, in the same view directly above the footer reason) | blocks Install |
| Install disabled: not connected to the setup program. (footer reason, fatal screen) | none | blocks Install (the fix is on the server: start setup there again; it opens this page) |
| Install disabled: this setup link is missing its key. (footer reason, fatal screen) | none | blocks Install (the fix is in the setup program: reopen the link from there) |
| The setup program is not running. The last known state is shown. This page reconnects when it answers again. | Check again (no Dismiss; Install is disabled until Check again reads the state) | blocks Install |
| The setup program is not running. The request may not have arrived. Check the state before you try again. | Check again (no Dismiss; Install is disabled until Check again reads the state) | blocks Install |
| Change to {change} was refused. (inline refusal line inside the named card, e.g. Existing installation in `request-refused`) | View details (links directly to `#hs-banner` for the full refusal banner and Dismiss) | note |
| The setup program refused your change to {change} in {card}. This page shows the state the program kept. Make the change again there, or ask the person who runs the setup program why it was refused. The setup program did not accept this answer. (`request-refused`, backend code `answer_refused`) | Go to {card} (link in the banner, when that card is on the open screen); Dismiss | note |
| This setup link is missing its key. Reopen it from the setup program. (fatal screen; the fix step is shown in bold) | none | blocks Install (the link comes from the setup program) |
| The setup program is not running. Start setup on this server again. It opens this page for you. (fatal screen; the fix step is shown in bold) | none | blocks Install (the program is started on the server) |
| Preview only. Changes are not sent anywhere. | none | note: preview without a setup program |
| The device secret was not accepted for this host. Check that it matches the hardware hash above, then select Apply device secret again. (scene `live-activation-error`, backend code `activation_refused`) | Apply device secret (same card, `#hs-sec-activation`) | blocks device activation |
| Could not apply the device secret. Request a fresh secret from Hummingbird Device Seal and select Apply device secret again. (generic activation error) | Apply device secret / Get 30-day secret (same card, `#hs-sec-activation`) | blocks device activation |
| Temporary secret expired. Services stay locked until a permanent activation secret is applied. (scene `live-expired`, backend reason `expired`) | Apply device secret (same card, `#hs-sec-activation`) | blocks Install |
| Hardware change detected. Request a new 30-day temporary secret from Hummingbird Device Seal and paste it below. (scene `live-hardware-changed`, backend reason `hardware_mismatch`) | Get 30-day secret / Apply device secret (same card, `#hs-sec-activation`) | blocks Install |
| No active device secret yet. Open Hummingbird Device Seal with your hardware hash to generate a 30-day temporary secret. (scene `live-activation-error` status line / missing secret, backend reason `missing`) | Get 30-day secret / Apply device secret (same card, `#hs-sec-activation`) | blocks Install |
| Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first. / Installieren gesperrt: Vor der Installation ist eine Geräteaktivierung erforderlich. Fügen Sie unter Geräteaktivierung einen Geräteschlüssel ein und wählen Sie Geräteschlüssel anwenden, oder wählen Sie zuerst 30-Tage-Schlüssel anfordern. (footer reason `whyActivation`, scenes `live-expired`, `live-hardware-changed`, `live-activation-error`; shown whenever `state.deviceActivation` exists and `valid` is not `true`, before any stage reason) | Go to Device activation / Zu Geräteaktivierung (footer link, `href="#hs-sec-activation"`; opens Access & context and lands the card below the sticky header), then Apply device secret or Get 30-day secret in that card | blocks Install |
| No valid release package found in this folder. Enter a folder containing full.zip, patch.zip, or release-manifest.json and select Verify offline folder. (scene `live-expired`) | Verify offline folder (same card, `#hs-sec-deployment`) | blocks offline release verification |

For the refused change, the banner names the change and its card from the request the page sent:

| Request | {change} | {card} |
|---|---|---|
| an answer | {field} of {module} (Native path, Product or Mode of the module row) | Existing installation |
| readback | the saved module readback | Existing installation |
| confirmation | the confirmation | Existing installation |
| submit | the submitted answers | Existing installation |
| repository selection | the repository selection | Legacy Coredaemon |
| install choice | the install choice ({module or Full product}) | What to install |
| check again | the dependency check | What to install |
| install | Install | the Install footer (sticky on desktop; banner sits directly above it) |

"Go to {card}" links to that card's section and is shown only when the card is on the open screen. Dismiss closes the banner; the change itself is made again with its own control in its card.

Fix lines in the footer reason (one per stage; a stage without its own line uses the generic line):

| Stage | Fix line (EN) | Fix line (DE) |
|---|---|---|
| Prerequisites | Make this host meet what the failed check names, then run setup again in the setup program. | Sorgen Sie dafür, dass dieser Host erfüllt, was die abgelehnte Prüfung nennt, und führen Sie Setup im Setup-Programm erneut aus. |
| Docker readiness | Install or start a Docker version this release supports, then run setup again in the setup program. | Installieren oder starten Sie eine Docker-Version, die dieses Release unterstützt, und führen Sie Setup im Setup-Programm erneut aus. |
| Singleton ownership | Another owner manages these services on this host. Stop or remove that owner, then run setup again in the setup program. | Ein anderer Eigentümer verwaltet diese Dienste auf diesem Host. Stoppen oder entfernen Sie diesen Eigentümer und führen Sie Setup im Setup-Programm erneut aus. |
| Release evidence | Put the release that matches its published evidence in the release folder, then run setup again in the setup program. | Legen Sie das Release, das zu seinen veröffentlichten Nachweisen passt, in den Release-Ordner und führen Sie Setup im Setup-Programm erneut aus. |
| any other | Open the stage to see the refusing step, fix it on this host, then run setup again in the setup program. | Öffnen Sie die Phase, um den abgelehnten Schritt zu sehen, beheben Sie ihn auf diesem Host und führen Sie Setup im Setup-Programm erneut aus. |

Values the page renders (not messages):

| Value | Where | Meaning |
|---|---|---|
| Passed / Bestanden (badge in "Observed on this host") | Prerequisites stage | The setup program reported the prerequisites check as passed. In `not-evaluated` the program reported nothing, so no badge is shown. |
| Plan: Not started / Plan: Nicht gestartet | Checks card, plan line | The plan has not run yet. Every plan state is shown as a word: Not started, Passed, Refused, Not run, Unknown, Skipped, Running; a state this page does not know reads "Unknown ({value})". |
| Outcome, Code, Error | Checks card, plan line | Shown only when reported. Code is shown only on the stage whose step carries that code, and only when the step row does not already say it in operator words (so `setup_singleton_conflict` never shows as a chip). Error is shown as a mono chip after its label. |
| Changes: This plan only checks the host. To make changes, run setup in the setup program. / Änderungen: Dieser Plan prüft den Host nur. Für Änderungen führen Sie Setup im Setup-Programm aus. | Checks card, plan line, on every stage screen | Shown when the program reports that this plan run may not change the host (`executorDisabled: true`; the preview sample and `step-unknown` report it). It names the action in plain words; the internal word "Executor" is not shown. |
| Operating system / Architecture / Free space, each with its value or "Not observed" | Observed on this host card (Prerequisites) | One row per value the program reports. In `host-checking`: Operating system Linux, Architecture Not observed, Free space Not observed (not reported while the host checks run). In `full`: Linux, x64, Free space Not observed. |
| Preview sample data. No setup program answered, so this page shows built-in example data. Nothing you do here is sent anywhere. / Vorschau mit Beispieldaten. Kein Setup-Programm hat geantwortet. Diese Seite zeigt daher eingebaute Beispieldaten. Nichts, was Sie hier tun, wird gesendet. (`sampleTitle` + `sampleText`) | Top sample strip (`#hs-sample`), under the header, above the stepper | Shown when no setup program answered and no setup key was provided (every preview scene). It is a note: it disables nothing and has no control. |

## Progress with a completion percentage

`solo-installing` shows `.hs-meter__track` with `role="progressbar"`, `aria-valuenow`, `aria-valuetext` ("62%, Unpacking om-nexus") and a visible percentage readout beside the phase name. Phases: Checking dependencies, Unpacking {module}, Starting {module}, Done. The fill has a moving band; under reduced motion the band stops and the fill and percentage stay.

The same meter is used for every other wait on the page:

- **Connecting** (`connecting`, and every page load): the first screen shows the meter "Connecting…" with the share of the wait time that has passed (the page waits up to 8 seconds for the first answer; 100 % when the answer arrives). The header status shows the same percentage beside its word: "Connecting… 40%".
- **Services pending** (`services-pending`): the share of the setup steps done (the program's own count when it reports `done` and `total`, otherwise passed steps of all steps), with the step in progress and the count as the phase ("Service start: Running. 4 of 7 setup steps done."; 57 %).
- **Check again in the banner** (`program-lost`, `request-unknown`): one read of the setup state with its percentage, in place of the button (one grid cell, so nothing moves).
- **Check again in What to install** (`solo-refused`): the request is sent the moment the button is pressed. While it runs the meter shows its real progress: the share of the request's wait limit (8 seconds) that has passed, and 100 % when the program answers. No percentage is invented and the request never waits for the bar. The preview sends nothing, so its meter covers the minimum visible time and then shows "Preview only".
- **Checking this host** (`host-checking`): the program's own count of host checks done (2 of 3, 67 %). The phase says what the bar counts ("Host checks: 2 of 3 done"), and the footer says it counts setup steps ("0% of the setup steps are done"), so the two percentages never read as one number.
- **Submitting** (`interview-submitting`): the program's own count of answers taken (2 of 3, 67 %).

Reduced motion (`prefers-reduced-motion: reduce`, or `respectReducedMotion` from the program) sets the motion tokens `--hs-fast` and `--hs-base` to 0 ms. Every transition and the moving band are built on these tokens, so they stop; the fill and the percentage stay visible.

Binding: on this page the fill is a native `<progress class="hs-meter__bar" max="100" value="…">` inside `.hs-meter__track` (hidden from assistive technology; the track keeps `role="progressbar"` and its `aria-value*`). The render writes the `value` attribute and `setMeter()` sets the `value` property, so no inline `style` attribute is written. The band of the `<progress>` value runs only when motion is allowed.

## Section links

"On this page:" (`#hs-sections`) lists every section in page order: `#hs-sec-interview`, `#hs-sec-legacy`, `#hs-sec-security`, `#hs-sec-scope`, then, when the page shows them, `#hs-sec-activation` ("Device activation"), `#hs-sec-tenant` ("First tenant & customer") and `#hs-sec-deployment` ("Deployment mode & release source"), and last `#hs-sec-end` ("Next stages"). The live cards are listed before Next stages, in the same order as on the page. On the page they sit inside the last section `#hs-sec-final`: the live cards come first (`data-od-id="live-cards"`), then the one end block Next stages / Back to top (`#hs-sec-end`). Each screen has exactly one end block and one Back to top link (Fix round 13; the second Back to top of Fix round 11 is removed). Every section frame above `#hs-sec-final` keeps one position in all scenes; only the last section grows. `#hs-sec-end` has the heading "Next stages", the line "Setup continues with these stages. Open one to see its checks.", one link per following stage (Prerequisites to Admin setup, with its number; drawn as a secondary button, it opens that stage at the top of the screen), and the link "Back to top", which goes to the section index `#hs-sections`. `html { scroll-padding-top }` reads the sticky header height, so every target lands below the header. Both are rendered in every state of the Access & context screen, because no control re-renders the screen into another layout.

## Kept from the current screen

The stepper (navigation named "Setup stages") is kept with its seven stages:

- `Access & context`
- `Prerequisites`
- `Docker readiness`
- `Singleton ownership`
- `Release evidence`
- `Services`
- `Admin setup`
- `On this page:`
- `Existing installation`
- `Saved module readback`
- `Load`
- `Product`
- `Native path`
- `native`
- `docker`
- `I confirm these answers describe this host`
- `Submit answers`
- `Legacy Coredaemon`
- `HB — Legacy Coredaemon`
- `Configure components`
- `Filter repositories`
- `All`
- `CoreDaemon & Base`
- `WEB Shell`
- `Java & Python Modules`
- `WebApp Apps`
- `WebApp Plugins`
- `Select all`
- `Deselect all`
- `Done`
- `Release security`
- `Installation number`
- `Host`
- `Releases bound`
- `Install signature`
- `Secret key`
- `Copy installation number`
- `What to install`
- `Full product`
- `Check again`
- `Observed on this host`
- `Checks`
- `Not evaluated yet`
- `Open setup page`
- `Back to top`
- `Dismiss`
- `Install`

Each entry appears in at least one scene: the stepper and its stage names in every scene with the stepper; the native and docker mode switch, Product and Native path in `full`; the repository filter, its six group buttons (All, CoreDaemon & Base, WEB Shell, Java & Python Modules, WebApp Apps, WebApp Plugins), Select all, Deselect all and Done in `legacy-components`; Check again in `solo-refused`, `program-lost` and `request-unknown`; Observed on this host, Checks and Not evaluated yet in `not-evaluated`; Open setup page in `admin-open`; Dismiss in `request-refused`.

Changed, not removed: the generic three-box "What setup will do" grid is removed from the top of Access & context so the first screen starts directly with Existing installation; the readback code chip beside Load ("Readback readback_loaded") is gone, because the status line under the module rows already says in words that the readback was loaded and how many modules it holds; the heading "End of the Access & context page" is replaced by "Next stages"; the module kind is a word tag (Service, Web, Native) instead of a code chip.

## Copy (EN / DE)

| Key | EN | DE |
|---|---|---|
| onPage | On this page: | Auf dieser Seite: |
| toTop | Back to top | Zurück nach oben |
| scopeH | What to install | Was installiert wird |
| scopeSub | Install the full product, or one module with only what it needs. | Installieren Sie das ganze Produkt oder ein Modul mit nur dem, was es braucht. |
| scopeFull | Full product | Ganzes Produkt |
| scopeFullNeeds | Every module of this release. | Jedes Modul dieses Release. |
| needsRuntime | Needs only the Hummingbird runtime. | Braucht nur die Hummingbird-Laufzeit. |
| needsList | Needs {list}. | Braucht {list}. |
| withEvery | Installed with every module. | Wird mit jedem Modul installiert. |
| missingNeeds | Not in this release package and not installed here. Put its package in the release folder. | Nicht in diesem Release-Paket und hier nicht installiert. Legen Sie sein Paket in den Release-Ordner. |
| tagInstalls / tagDep / tagUntouched / tagMissing / tagInstalled | Installs / Needed / Untouched / Missing / Installed | Wird installiert / Benötigt / Unverändert / Fehlt / Installiert |
| scopeSumFull | Installs all {n} modules of this release. | Installiert alle {n} Module dieses Release. |
| scopeSumSolo | Installs {mods}. {n} modules stay untouched. | Installiert {mods}. {n} Module bleiben unverändert. |
| soloDoneLine | {mod} is installed. {n} modules were not touched. | {mod} ist installiert. {n} Module wurden nicht verändert. |
| missingLine | {mod} cannot be installed: {dep} is missing. | {mod} kann nicht installiert werden: {dep} fehlt. |
| recheck | Check again | Erneut prüfen |
| ph1–ph4 | Checking dependencies / Unpacking {mod} / Starting {mod} / Done | Abhängigkeiten werden geprüft / {mod} wird entpackt / {mod} wird gestartet / Fertig |
| install / installing / installed | Install / Installing… / Installed | Installieren / Wird installiert… / Installiert |
| whyFull | All gates passed. Install sets up the full product. | Alle Prüfungen bestanden. Installieren richtet das ganze Produkt ein. |
| whySolo | Installs {mods} only. {n} modules stay untouched. | Installiert nur {mods}. {n} Module bleiben unverändert. |
| whyRun | Installing {mod}: {pct} done. | {mod} wird installiert: {pct} erledigt. |
| whyDone | {mod} is installed. Other modules were not touched. | {mod} ist installiert. Andere Module wurden nicht verändert. |
| whyDep | Install blocked: {mod} needs {dep}, which is not available. | Installieren gesperrt: {mod} benötigt {dep}, und {dep} ist nicht verfügbar. |
| whyBound | Install blocked: the release is not bound to this installation. | Installieren gesperrt: Das Release ist nicht an diese Installation gebunden. |
| secH / secOn / secOff | Release security / On / Off | Release-Sicherheit / Ein / Aus |
| secText | When release security is on, every release is signed for one installation. … does not install and does not start. | Wenn die Release-Sicherheit eingeschaltet ist, … wird nicht installiert und startet nicht. |
| secOffText | Release security is off. … | Die Release-Sicherheit ist ausgeschaltet. … |
| hostChecksOf (meter phase in `host-checking`) | Host checks: {a} of {b} done | Host-Prüfungen: {a} von {b} erledigt |
| kvInstall / kvHost / kvBound / kvSig / kvKey | Installation number / Host / Releases bound / Install signature / Secret key | Installationsnummer / Host / Releases gebunden / Installationssignatur / Geheimer Schlüssel |
| boundSince / notBound | Yes, since {date} / No | Ja, seit {date} / Nein |
| sigChecked / sigNotChecked | Checked for every release / Not checked | Bei jedem Release geprüft / Nicht geprüft |
| keyHeld / keyNone | Held by this setup project / Not created | Liegt bei diesem Setup-Projekt / Nicht erstellt |
| copyInst | Copy installation number | Installationsnummer kopieren |
| secIdle / secCopied / copyBlocked | Send this installation number when you ask for a release. / Installation number copied. / Copying was blocked. Select the number and copy it by hand. | Senden Sie diese Installationsnummer mit, wenn Sie ein Release anfordern. / Installationsnummer kopiert. / Kopieren wurde blockiert. Markieren Sie die Nummer und kopieren Sie sie von Hand. |
| boundTitle / boundText | see Messages | see `STR.de` |
| kvExecutor / executorOff | Changes / This plan only checks the host. To make changes, run setup in the setup program. | Änderungen / Dieser Plan prüft den Host nur. Für Änderungen führen Sie Setup im Setup-Programm aus. |
| sampleTitle / sampleText | Preview sample data. / No setup program answered, so this page shows built-in example data. Nothing you do here is sent anywhere. | Vorschau mit Beispieldaten. / Kein Setup-Programm hat geantwortet. Diese Seite zeigt daher eingebaute Beispieldaten. Nichts, was Sie hier tun, wird gesendet. |
| ivEmptyTitle / ivEmptyText | No existing modules loaded / Module rows (Product, mode and Native path) and the confirmation box appear here once a valid readback is loaded. | Keine bestehenden Module geladen / Die Modulzeilen (Produkt, Modus und Nativer Pfad) sowie die Bestätigung erscheinen hier, sobald eine gültige Rückmeldung geladen ist. |
| notReportedTag | Not reported | Nicht gemeldet |
| scopePlaceholderRow | Awaiting release package report. | Wartet auf Release-Paketbericht. |
| unsignedNeeds | Not signed by the publisher. | Nicht vom Herausgeber signiert. |
| unsignedTag | Unsigned | Unsigniert |
| unsignedLine | {mod} {ver} is not signed by the publisher. Tick the box to allow installing this one unsigned release. | {mod} {ver} ist nicht vom Herausgeber signiert. Aktivieren Sie das Kontrollkästchen, um dieses eine unsignierte Release zu installieren. |
| unsignedConfirm | Allow installing this unsigned release | Installation dieses unsignierten Release zulassen |
| unsignedConfirmedSummary | Installs unsigned {mod} {ver} only. {n} modules stay untouched. | Installiert nur das unsignierte {mod} {ver}. {n} Module bleiben unverändert. |
| unsignedWhyBlocked | Install disabled: {mod} {ver} is not signed by the publisher. Confirm in What to install to allow installing this one unsigned release. | Installieren gesperrt: {mod} {ver} ist nicht vom Herausgeber signiert. Bestätigen Sie unter Was installiert wird, um dieses eine unsignierte Release zuzulassen. |
| refusedInline / viewRefusal | Change to {change} was refused. / View details | Änderung an {change} wurde abgelehnt. / Details ansehen |
| code_answer_refused | The setup program did not accept this answer. | Das Setup-Programm hat diese Antwort nicht akzeptiert. |
| code_readback_refused | The readback format or content could not be verified. | Format oder Inhalt der Rückmeldung konnten nicht geprüft werden. |
| credH / credOwner | User Management & Admin Dashboard credentials / Owned by User Management — the same administrator account signs in to Admin Dashboard. | Zugangsdaten für User Management & Admin Dashboard / Verwaltet von User Management — dasselbe Administratorkonto meldet sich im Admin Dashboard an. |
| credUmLabel / credUserLabel / credPassLabel / credSavedLabel | User Management / Username / Password / Saved locally | User Management / Benutzername / Passwort / Lokal gespeichert |
| credCopy / credReveal / credHide / credMask | Copy / Reveal / Hide / `••••••••••••` | Kopieren / Anzeigen / Verbergen / `••••••••••••` |
| actH | Device activation | Geräteaktivierung |
| actBadgePermanent / actBadgeTemporary / actBadgeActive / actBadgeExpired / actBadgeHwMismatch / actBadgeMissing | Permanent / Temporary (30 days) / Active / Expired / Hardware changed / Not activated | Dauerhaft / Temporär (30 Tage) / Aktiv / Abgelaufen / Hardware geändert / Nicht aktiviert |
| actStatusPermanent / actStatusTemporary / actStatusTemporaryDays / actStatusTemporaryDaysUntil | Permanent activation active for this machine. / 30-day temporary secret active… | Dauerhafte Aktivierung für diesen Rechner ist aktiv. / 30-Tage-Übergangsschlüssel ist aktiv… |
| actStatusHwMismatch / actStatusExpired / actStatusMissing | Hardware change detected… / Temporary secret expired… / No active device secret yet… | Hardware-Änderung erkannt… / Übergangsschlüssel abgelaufen… / Noch kein aktiver Geräteschlüssel… |
| actHashLabel / actHashCalc / actSealLabel / actSealOpen / actSealUnconfigured | Hardware hash / Calculating… / Secret maker / Open Hummingbird Device Seal / Hummingbird Device Seal address not reported yet. | Hardware-Hash / Wird berechnet… / Schlüsseldienst / Hummingbird Device Seal öffnen / Adresse für Hummingbird Device Seal noch nicht gemeldet. |
| actSecretLabel / actSecretHint / actSecretPh / actApply / actGetTemp | Signed device secret (30-day temporary or permanent) / Generate a device-signed secret via Hummingbird Device Seal and paste it here. / `HBS1…` / Apply device secret / Get 30-day secret | Signierter Geräteschlüssel (30 Tage temporär oder dauerhaft) / Erzeugen Sie über Hummingbird Device Seal einen gerätesignierten Schlüssel und fügen Sie ihn hier ein. / `HBS1…` / Geräteschlüssel anwenden / 30-Tage-Schlüssel anfordern |
| actErrRefused / actErrGeneric | The device secret was not accepted for this host… / Could not apply the device secret… | Der Geräteschlüssel wurde für diesen Host nicht akzeptiert… / Der Geräteschlüssel konnte nicht angewendet werden… |
| ftH / ftBadgeConfigured / ftBadgePending | First tenant & customer / Saved / Not saved yet | Erster Mandant & Kunde / Gespeichert / Noch nicht gespeichert |
| ftHint / ftNameLabel / ftSlugLabel / ftCompanyLabel / ftEmailLabel / ftCountryLabel / ftNotesLabel / ftSave | Creates the first tenant for Admin Dashboard… / Tenant name / Tenant slug / Company name / Contact email / Country / Notes / Save first tenant | Erstellt den ersten Mandanten für das Admin Dashboard… / Mandantenname / Mandanten-Kurzname / Firmenname / Kontakt-E-Mail / Land / Hinweise / Ersten Mandanten speichern |
| depH / depBadgeOnline / depBadgeOffline / depDmzLabel / depLegacyLabel / depLegacyOnly | Deployment mode & release source / Online DMZ SVN / Offline folder / DMZ SVN server / Legacy Coredaemon / Native only (locked) | Bereitstellungsmodus & Release-Quelle / Online-DMZ-SVN / Offline-Ordner / DMZ-SVN-Server / Legacy Coredaemon / Nur nativ (gesperrt) |
| depModeLabel / depModeDocker / depModeNative / depSourceLabel / depSourceOnline / depSourceOffline | Hummingbird suite installation mode… / Docker (recommended) / Native (Windows service / host) / Package source (online DMZ SVN or local offline folder) / Online DMZ SVN / Offline folder (no internet) | Installationsmodus der Hummingbird-Suite… / Docker (empfohlen) / Nativ (Windows-Dienst / Host) / Paketquelle (Online-DMZ-SVN oder lokaler Offline-Ordner) / Online-DMZ-SVN / Offline-Ordner (ohne Internet) |
| depOffFolderLabel / depOffVerify / depOffValid / depOffMissing / depRunChecks | Offline packages directory / Verify offline folder / `{n} package file(s) found` / No valid release package found in this folder… / Run host checks | Ordner für Offline-Pakete / Offline-Ordner prüfen / `{n} Paketdatei(en) gefunden` / In diesem Ordner wurde kein gültiges Release-Paket gefunden… / Host-Prüfungen ausführen |

Removed keys: `doesH`, `does1`–`does3`, `does1t`–`does3t` (the three-box "What setup will do" grid is gone, so nothing renders them).

All earlier page strings (stepper, interview, Legacy Coredaemon, chrome, banners) now come from `STR` too and have German text with the same keys; `?lang=de` sets `<html lang>`, the document title, the skip link, the brand line and the footer note.

## Glossary

Product, module and object names that stay the same in both languages, exactly as shown on the page:

- `Hummingbird Setup`
- `powered by OPEN MIND`
- `OPEN MIND`
- `CoreDaemon`
- `CoreDaemon v2`
- `User Management`
- `Admin Dashboard`
- `System Sync`
- `om-nexus`
- `BigDataConnector`
- `HB filesystem`
- `Legacy Coredaemon`
- `HB — Legacy Coredaemon`
- `Docker`
- `native`
- `docker`
- `HummingBird_7.45.23-0.zip`
- `HB-INST-4F7A-2291`
- `HB-INST-9C21-0457`
- `plant-host-01`
- `2.6.0`
- `https://plant-host-01:8443/setup`
- `/opt/hummingbird`
- `Hummingbird filesystem`
- `Web`
- `Java`
- `Python`
- `Plan`
- `Code`
- `CoreDaemon`, `DesktopAppPlus`, `NativeFrame`, `WEB`, `WEB7` and the `-SM-`, `-XA-`, `-XP-` repository names and their versions (Legacy Coredaemon list)
- `answer_refused`, `readback_refused`, `setup_singleton_conflict` (backend refusal codes documented in this states doc; never shown as raw chips on the canvas—the page translates each into plain operator words)
- `Linux`, `Windows`, `macOS`, `x64`, `ARM64` (observed operating system and architecture on the Prerequisites screen; the program reports `linux`, `x64` …, and the page shows these product names, the same in both languages)
- `hyperCAD` (the filter text of `legacy-filter-empty`, a product name typed by the operator)
- `0.3.0` (release version in `solo-unsigned`)
- `solo_release_unsigned`, `unsigned-build-output` (backend plan-refusal code and manifest trust value documented in this states doc; never shown as raw tokens on the canvas)
- `Hummingbird Device Seal`, `BDC`, `DMZ SVN`, `HBS1`, `full.zip`, `patch.zip`, `release-manifest.json` (product and technical terms kept unchanged in EN and DE)
- `hb-admin`, `DE`, `plant-north`, `Nordwerk Fertigung GmbH`, `ops@plant-north.invalid`, `https://device-seal.plant.local:8088/`, `https://svn.openmind-tech.com/svn/hb-delivery`, `https://plant-host-01:8444`, `C:\OM\OfflineReleases`, `C:\OM\Hummingbird\admin-credentials.json`, `2026-12-21` (sample data values kept unchanged in EN and DE)
- `activation_refused`, `hardware_mismatch`, `expired`, `missing` (backend activation error/reason codes documented in this states doc; never shown as raw chips on the canvas)

"Web", "Java", "Python", "Plan" and "Code" are the same word in German. "native" and "docker" are the mode names the setup program uses; they stay the same in German.

"HB filesystem" is the module name the existing installation reports in its readback (a product module name), so it is shown as reported. The section heading "Legacy Coredaemon" is the product name of the legacy package; the German page uses the same name. The German dialog heading reads "Komponenten von Legacy Coredaemon".

## Page CSS the system lacks

Colour, type, radius, spacing and motion come from `tokens.css`. Layout sizes come from the layout tokens `--hs-col-trail`, `--hs-dialog-w`, `--hs-control`, `--hs-hit`, `--hs-row-h` (= `--hs-12` + `--hs-2`, the scope row; it is a layout token of its own, not the `.hs-btn` height), `--hs-dialog-list-h`, `--hs-scrim`, `--hs-header-h`, `--hs-page-max` (widest page content, shared by `.hs-layout` and the sticky footer) and `--hs-rail-w` (stage rail = `--hs-col-trail` + `--hs-6`).

Token home (Fix round 10): the base sizes now live in `tokens.css` — layout (`--hs-col-trail` 240px, `--hs-dialog-w` 720px, `--hs-page-max` 1200px, `--hs-step-col` 28px, `--hs-step-col-sm` 24px, `--hs-mark-sm` 30px, `--hs-stepper-x` = `--hs-4` − half a stroke (15px), `--hs-stepper-y` = `--hs-5` (20px), `--hs-stepper-y-sm`, `--hs-stepper-inset-sm` 7%, `--hs-skip-park` = `--hs-12` + `--hs-3` (60px)), weights (`--hs-weight-body` 400, `--hs-weight-regular` 500, `--hs-weight-medium` 550, `--hs-weight-semibold` 600, `--hs-weight-strong` 650), line metrics (`--hs-leading*`, `--hs-tracking*`), strokes (`--hs-hairline` 1px, `--hs-stroke` 2px, `--hs-stroke-bold` 3px), sub-grid spacing (`--hs-half` 2px, `--hs-1h` 6px — the `.hs-badge` gap and padding), the small radius `--hs-r-xs` 6px (`.hs-code`), icon sizes (`--hs-icon-sm` 14px, `--hs-icon-md` 18px, `--hs-icon-lg` 20px) and reading measures (`--hs-measure*`). `setup.css :root` keeps only the tokens derived from them (`--hs-header-h`, `--hs-control`, `--hs-hit`, `--hs-hit-touch`, `--hs-row-h`, `--hs-dialog-list-h`, `--hs-scrim`, `--hs-rail-w`, `--hs-stage-halo`). Page rules in `setup.css` read tokens only. The single kind of literal left is the media-query breakpoint (`1100px`, `900px` / `899px`, `599px`): a media query cannot read a custom property. Unitless layout keywords (`0`, `100%`, `50%` for centring, `z-index`, `flex: 1`) are not sizes.

| Class | Purpose |
|---|---|
| `.hs-layout--single` | One-column layout on fatal screens (`no-key`, `program-down`): the stepper is hidden and the fatal screen takes the full width |
| `.hs-statusline[data-tone="refused"]` | A status line that states a refusal (scope refusal row, refused readback): body text colour with the refused-tone icon, so it reads as a problem without a box |
| `.hs-stack` | Hidden copies of every text variant in one grid cell, so a line keeps one size when its text changes (Native path hint) |
| `.hs-placeholder-wrap`, `.hs-empty--fill` | Stretched placeholder wrapper and tinted `.hs-empty` fill inside `.hs-stack` so `not-reported` and `interview-refused` fill their reserved height with intentional status and structure instead of blank space |
| `.hs-sections`, `.hs-sections__label` | "On this page" link row |
| `.hs-totop` | Back to top link |
| `.hs-pagefinal`, `.hs-pagefinal__live` | Last section of Access & context (`#hs-sec-final`): the live cards first, then the one Next stages / Back to top block, so only this last section grows (Fix round 13; `.hs-pagefinal__foot` removed) |
| `.hs-pageend`, `.hs-pageend__h`, `.hs-pageend__head`, `.hs-pageend__list`, `.hs-pageend__stage`, `.hs-pageend__n` | Last section (Next stages) with its heading, Back to top and one button link per following stage; `.hs-pageend__h` stays for the sibling page that uses it |
| `.hs-footer--sticky`, `.hs-install--gate`, `.hs-install__go` | Sticky desktop footer holding `#hs-banner` above `.hs-footer__inner`, Install reason, link to the blocking stage, and Install |
| `.hs-submit-bar__slot` | Reserved one-cell grid slot inside the submit bar so the submit reason and progress meter swap in place without shifting sections below |
| `.hs-lc__bundle`, `.hs-lc__pick`, `.hs-lc__id`, `.hs-lc__title`, `.hs-lc__sum`, `.hs-lc__drill` | Legacy Coredaemon bundle row: a two-column grid (label | `--hs-col-trail`) between two hairlines. The left cell holds the check box and the package name; the trailing cell stacks the selection count and Configure components, so the label keeps one width whatever the count is. The system has no list-row-with-trailing-action component; below 600 px the row stacks into one column. |
| `.hs-ready__url` | Setup address in the Admin setup card, and only there (no other link uses it). The card itself is the system `.hs-card` with `.hs-card__head` (no accent strip, no extra shadow); only the address needs its own rule: mono at body size (`--hs-weight-regular`), `overflow-wrap: anywhere` because an address has no word breaks. `.hs-ready` (old card with an accent strip) is removed. |
| `.hs-card__section` | A section of a card (Fix round 12): `margin-top: var(--hs-4)`, `padding-top: var(--hs-4)`, `border-top: var(--hs-hairline) solid var(--hs-border)`. Holds the Admin credentials inside the Admin setup card, so the credentials are no longer a `.hs-card` nested in a card and sit `--hs-4` below the setup address. |
| `.hs-fields` | Field stack in a card (Fix round 12): column flex, `gap: var(--hs-3)` between field rows (the same gap as `.hs-lc__panel`), `margin-top: var(--hs-4)` below the card hint. Used by First tenant & customer. |
| `.hs-link` | Text link that opens another product (Fix round 12): body font, `--hs-weight-semibold`, the base `a` underline in `--hs-accent`, icon gap `--hs-1`, `min-height: var(--hs-8)`. Used by the Device activation "Secret maker" link "Open Hummingbird Device Seal". Monospace stays for addresses (`.hs-ready__url`, `.hs-code`). |
| `.hs-cred-val` | Flex cluster (`gap: var(--hs-2)`, no wrap) inside the Admin credentials section `<dd>`: the username or masked password chip and its `Reveal`/`Hide` and `Copy` buttons stay on one line; the buttons never shrink |
| `.hs-kv--cred` | Credentials rows: label column `1fr`, value column `2fr`, so the Password value with two buttons fits on one line at every width from 600 px; below 600 px the row stacks label over value as every `.hs-kv--rows` does |
| `.hs-code--wrap` | Long values (Saved locally path, Hardware hash, DMZ SVN server, User Management URL) wrap inside the code chip and show in full at every width (`overflow-wrap: anywhere`, no horizontal scroll, no clipping) |
| `.hs-seg-field`, `.hs-seg--wrap` | A labelled design-system segmented control in a card: a frameless `<fieldset>` whose `<legend class="hs-label">` is the visible group label (the accessible group name), and an `.hs-seg` track with `--hs-1` inner padding on every side so no option touches the track edge; options wrap onto a second row on narrow screens |
| `.hs-meter__bar` | Native `<progress>` that draws the meter fill from its `value` (no inline style) |
| `body:has([data-od-id="admin-credentials-card"]) .hs-footer--sticky` | From 900 px up, while the credentials card shows, the footer returns to the page flow, so it cannot cover the "Saved locally" row |
| `.hs-footer--sticky .hs-banner-slot`, `.hs-footer--sticky .hs-footer__inner` (width) | The sticky footer and its banner use `--hs-page-max`, the same width as `.hs-layout`, so their edges line up with the page. (The earlier rule read `--container-max`, which no stylesheet defines, so the footer spread over the whole window.) |
| `html:has(.hs-footer--sticky)` `scroll-padding-bottom` | From 900 px up an in-page target never lands under the sticky footer. |
| `.hs-dialog`, `.hs-dialog__head`, `.hs-dialog__foot` | Legacy Coredaemon component dialog |
| `.hs-card__foot` | Card foot with status line and action |
| `.hs-card__head--badge` | Card head whose badge stays on the title row |
| `.hs-scope`, `.hs-scope__list`, `.hs-scope__row`, `.hs-scope__item`, `.hs-scope__none`, `.hs-scope__id`, `.hs-scope__name`, `.hs-scope__needs`, `.hs-scope__plan` | Install scope radio list |
| `.hs-tag--plan`, `.hs-tag--passed`, `.hs-tag--refused` | Scope tags (Installs/Needed, Installed, Missing) |
| `.hs-slot`, `.hs-slot__row` | Reserved one-cell slot for summary, meter and refusal |
| `.hs-unsigned`, `.hs-unsigned__actions`, `.hs-unsigned__confirm` | Unsigned-release refusal row, action cluster, and reversible confirmation checkbox inside `.hs-slot` (in `setup.css`) for `solo-unsigned`, built from `--hs-2`, `--hs-3`, `--hs-4`, `--hs-col-trail`, `--hs-hit`, `--hs-control`, `--hs-text-sm`, `--hs-weight-semibold`, `--hs-fg`, and `--hs-accent` only |
| `.hs-sec__text` | Release security explanation (`.hs-sec__later` is removed with the later-hardening note) |
| `.hs-kv--rows` | Label/value list as aligned rows |
| `.hs-meter__track`, `.hs-meter__fill`, `.hs-meter__row`, `.hs-meter__phase`, `.hs-meter__pct` | Determinate install progress with percentage (now a system component in `setup-design-system.md`, "Progress meter"). This page draws the fill with `.hs-meter__bar`; `.hs-meter__fill` stays in the shared `setup.css` because `device-activation/index.html` and `multi-server-topology/` use it |

Shared rules with no user on this page stay because the sibling pages that load the same `setup.css` use them: `.hs-pageend__h` (`multi-server-topology/index.html`), `.hs-meter__fill` (both sibling pages), `.hs-tag--plan` / `--passed` / `--refused` (built by `tagHtml()` from the scope pair names, so a text search does not find them). `.hs-pill` stays: the Legacy Coredaemon group buttons on this page use it.

The earlier "Design-system debt" list is resolved and removed in Fix round 10: every size it listed is now a token in `tokens.css` (see "Token home" above). Two notes from it are kept: the breakpoints stay literal because a media query cannot read a custom property, and the scope row's `56px` minimum does not match the `.hs-btn` size (`.hs-btn` is `--hs-hit`, 40 px); the scope row height is its own layout token, `--hs-row-h`.

## Live-only cards specification

Four cards render when the setup program supplies their live state objects (`state.deviceActivation`, `state.firstTenant`, `state.deployment`, and `state.adminCredentials` inside Admin setup) or when opened via the preview `?scene=` URLs listed in "State to scene map" (`security-on`, `security-off`, `live-expired`, `live-hardware-changed`, `live-activation-error`, `admin-credentials`). Every visible string comes from `STR.en` and `STR.de`; no internal IP address, internal service codename (`OMUserManager`), raw error code chip, or plaintext password on first load is shown.

1. **Device activation (`#hs-sec-activation`, `data-od-id="device-activation"`):**
   - **Header:** `.hs-card__head.hs-card__head--badge` with heading `Device activation` / `Geräteaktivierung` and status badge (`data-od-id="activation-badge"`): `Permanent` (`passed`), `Temporary (30 days)` (`passed`), `Active` (`passed`), `Expired` (`refused`), `Hardware changed` (`refused`), or `Not activated` (`notrun`).
   - **Status line (`data-od-id="activation-status"`):** Plain-language EN/DE sentence describing the current activation state (`data-tone="refused"` when expired or hardware changed).
   - **Placement:** the three live cards render inside the last section of the page (`#hs-sec-final`, `data-od-id="page-final"`), before its one end block Next stages / Back to top (`#hs-sec-end`), at every width (Fix round 13). There is no second Back to top. Each card has a link in "On this page:", listed before Next stages. The footer covers no card: the cards sit above the page's bottom padding, and in-page targets use `scroll-padding-bottom`.
   - **Facts (`.hs-kv`):** `Hardware hash` (`code.hs-code.hs-code--wrap[data-od-id="device-hash"]`, shown in full and wrapping, or `Calculating…` when empty) and `Secret maker` (`Open Hummingbird Device Seal` link, `a.hs-link[data-od-id="device-seal-link"]`: body font, semibold, system link underline, external-link icon, at least `--hs-8` high; never the monospace `.hs-ready__url`, which is reserved for the setup address; shown when `da.sealLink` is a valid `http(s)://` URL; otherwise plain text `Hummingbird Device Seal address not reported yet.` — never a hardcoded internal IP address).
   - **Secret entry:** `Signed device secret (30-day temporary or permanent)` textarea (`#hs-activation-secret`, placeholder `HBS1…`), inline plain-language refusal alert (`[data-od-id="activation-error"]`, `role="alert"`, `data-tone="refused"`) when `app.activationError` is set, and action row with `Apply device secret` (`data-action="apply-secret"`, disabled in preview) plus `Get 30-day secret` link (shown only when `sealLink` is reported).
2. **First tenant & customer (`#hs-sec-tenant`, `data-od-id="first-tenant"`):**
   - **Header:** `.hs-card__head.hs-card__head--badge` with heading `First tenant & customer` / `Erster Mandant & Kunde` and status badge (`data-od-id="first-tenant-badge"`): `Saved` (`passed`) or `Not saved yet` (`notrun`).
   - **Fields:** One field stack `div.hs-fields` (`data-od-id="first-tenant-fields"`): `--hs-4` below the hint "Creates the first tenant…", `--hs-3` between field rows (the field gap of `.hs-lc__panel`). It holds six labelled inputs (`#hs-ft-name` Tenant name, `#hs-ft-slug` Tenant slug in mono, `#hs-ft-company` Company name, `#hs-ft-email` Contact email, `#hs-ft-country` Country, `#hs-ft-notes` Notes), all with EN/DE labels and placeholders from `STR`.
   - **Actions:** `Save first tenant` (`data-action="save-first-tenant"`, disabled in preview). The earlier Device Seal pulse readout is removed (Fix round 10).
3. **Deployment mode & release source (`#hs-sec-deployment`, `data-od-id="deployment-mode"`):**
   - **Header:** `.hs-card__head.hs-card__head--badge` with heading `Deployment mode & release source` / `Bereitstellungsmodus & Release-Quelle` and source badge (`Online DMZ SVN` or `Offline folder`).
   - **Facts (`.hs-kv`):** `DMZ SVN server` (`code.hs-code.hs-code--wrap[data-od-id="deployment-dmz-url"]`, the full URL, wrapping) and `Legacy Coredaemon` (`Native only (locked)` tag).
   - **Choices (design-system segmented control `.hs-seg`):** two `<fieldset class="hs-seg-field">` groups, each named by its visible `<legend>`: Suite installation mode (`Docker (recommended)` / `Native (Windows service / host)`, `data-od-id="hs-suite-mode-group"`) and Package source (`Online DMZ SVN` / `Offline folder (no internet)`, `data-od-id="hs-release-source-group"`). The radio `name` and `value` attributes are unchanged, so the existing change handlers still send the same writes.
   - **Offline folder / checks:** In offline mode, `#hs-offline-folder` mono input + `Verify offline folder` (`data-action="save-offline-folder"`, disabled in preview) + status line (`{n} package file(s) found` or refused alert `No valid release package found in this folder…`). Online mode shows no extra note. Bottom row carries `Run host checks` (`data-action="run-checks"`, disabled in preview).
4. **User Management & Admin Dashboard credentials (`div.hs-card__section[data-od-id="admin-credentials-card"]`, a section of the Admin setup card `[data-od-id="admin-ready-card"]`, not a card inside a card):**
   - **Section:** a hairline divider (`--hs-hairline`, `--hs-border`) with `--hs-4` above it (after the setup address) and `--hs-4` below it, the same block spacing as `.hs-card__foot`. The `data-od-id` keeps its name for the footer rule and the product hooks.
   - **Owner copy:** `Owned by User Management — the same administrator account signs in to Admin Dashboard.` (product name `User Management`, never `OMUserManager`).
   - **Rows (`.hs-kv.hs-kv--rows`):** `User Management` URL (when reported), `Username` (`code.hs-code[data-od-id="admin-username"]` + `Copy`), `Password` (`code.hs-code[data-od-id="admin-password"]` masked by default as `••••••••••••` with `data-masked="true"`, accompanied by `Reveal` / `Hide` button `data-action="toggle-admin-pass"` with `aria-pressed="false|true"` and `Copy` button `data-action="copy-admin-pass"`; value and both buttons on one line, like the Username row), and `Saved locally` file path (when reported; `.hs-code--wrap`, shown in full inside the card). From 900 px up the footer is not sticky while this card shows, so it never covers the last row.

## Script scope

`setup.js` holds two parts. **Scene and demo state** (`SCENES`, `applyScene`, the preview sample and the render functions) is the design source and is injected into the product as it is. **The live client** (`request`, `attempt`, `connect`, `poll`, `write`, `answered`, `reconnect`, `recheck`'s request, the debounce timers) talks to the local setup program. It is runtime logic: it is not authored here as design, it is out of scope for injection review, and the product keeps it behind the same function names.

**Justified exception (Fix round 10):** the injected file carries the live client unchanged, in the same `setup.js`, because the product page reuses this file as it is. Splitting the client into a second file would make the product load two scripts and keep two copies in step. The exception is limited to the functions named above; they are byte-identical across design rounds (each round compares them with a copy taken before its edit), and no design round changes them.

## Solo unsigned scene (`solo-unsigned`)

`?scene=solo-unsigned` is a first-class scene in `setup.js` (`SCENES` and `applyScene()`), rendered through the single shared `scopeBodyHtml()` / `installView()` / `renderScope()` code path used by live mode. `index.html` holds no duplicate inline `<script>` or `<style>` block for it; its styles live in `setup.css` alongside `.hs-slot__row`.

- **Backend fact:** `POST /api/solo/plan { productId }` returns refusal `solo_release_unsigned` when the chosen module's release package (e.g. `om-nexus 0.3.0`) declares manifest trust `unsigned-build-output`. The UI explains this in plain words ("not signed by the publisher") without printing the raw `unsigned-build-output` or `solo_release_unsigned` tokens on the canvas.
- **Added element ids (`hs-` prefix) and `data-od-id` hooks:** `#hs-scope-unsigned` (`data-od-id="scope-unsigned"`), `#hs-unsigned-msg` (`data-od-id="scope-unsigned-message"`), `#hs-unsigned-confirm` (`data-od-id="scope-unsigned-confirm"`, label `data-od-id="scope-unsigned-confirm-label"`), `#hs-unsigned-recheck` (`data-od-id="scope-unsigned-recheck"`).
- **Deliberate, reversible confirmation:** `#hs-unsigned-confirm` starts unchecked; Install stays disabled until checked. Checking it switches `#hs-unsigned-msg` in place to the unsigned-install summary (`unsignedConfirmedSummary`: `Installs unsigned om-nexus 0.3.0 only. 5 modules stay untouched.`), demotes `Check again` to secondary, and enables Install as the single primary (in live mode, sends `/api/solo/plan` with `acceptUnsignedBuildOutput: true` and enables Install once the plan is accepted). Unchecking reverses the state before Install.

## Fix round 13 (footer blocker, card order)

| Review finding | Fix |
|---|---|
| Footer blocker in `live-expired`, `live-hardware-changed` and `live-activation-error` (1440 and 375 px): the footer reason did not name device activation, and the blocking link did not lead to the Device activation card. | `failingGate()` now returns an activation gate first when `state.deviceActivation` exists and `valid` is not `true`. `gateWhy()` returns `whyActivation` for it. The reason now names the fix in EN and DE (see "Footer in the three live scenes" above). The footer link reads "Go to Device activation" / "Zu Geräteaktivierung", has `href="#hs-sec-activation"`, opens Access & context and scrolls the card to the sticky header height plus `--hs-4`. `installView()` is unchanged. |
| Card order: Device activation, First tenant & customer and Deployment mode rendered after "Next stages / Back to top", followed by a second Back to top. | Inside the last section `#hs-sec-final` the live cards now come first, then the one end block `#hs-sec-end`. The second Back to top (`back-to-top-live`) and its CSS (`.hs-pagefinal__foot`) are removed. Each screen has exactly one end block and one Back to top. |
| States doc: footer reason and blocking link of the three live scenes were not written down. | The scene table rows, the state to scene map ("Footer in the three live scenes") and the Messages table now give the exact EN and DE reason and the link. |

Script: only `activationGate()` (new), `failingGate()`, `gateWhy()`, the footer link part of `renderFooter()`, the stage-link branch of the click handler (scroll to `data-go-target`) and the tail of `accessScreen()` changed; `whyActivation` changed in `STR.en` and `STR.de`. Every `request()` and `write()` call, the `apply-secret`, `save-first-tenant` and `toggle-admin-pass` handlers, `soloSeq`, `dropStaleOptIn`, `optInVisible`, `settleOptIn`, `installView` with its refused branch, and the `var refused = ...` / `if (uns) refused = false;` clause were not edited.

Measurements: run on a copy at `/tmp/hs-f13`, with absolute paths only.

| Check | 1440 px | 375 px |
|---|---|---|
| Footer in the three live scenes, EN and DE | pass: reason is `whyActivation`; link "Go to Device activation" / "Zu Geräteaktivierung" → `#hs-sec-activation` | pass, same |
| Link click lands the card | pass: card top 69 px, header bottom 57 px | pass: card top 96 px, header bottom 84 px |
| One end block and one Back to top per screen | pass (all 36 scenes) | pass |
| Cards before the end block | pass (5 live-card scenes) | pass |
| `full` footer link | unchanged: "Go to Singleton ownership" | unchanged |
| `security-on`, `security-off` | Install enabled, no link (all gates pass) | same |
| No sideways scroll | pass | pass |
| `stability.mjs` cross-scene (36 scenes) | 10 findings, see below | 10 findings, see below |
| `stability.mjs` per control | pass, 0 findings | 24 findings, the same earlier findings as in Fix round 12 (`#hs-sec-interview`, `#hs-sec-scope`) |
| `ux-checks.mjs` (37 scene views) | pass, 0 findings | |
| `progress.mjs` (progress + placement) | pass, 0 findings | |
| `compose.mjs` | pass, 0 findings | |
| `lint.mjs` | pass, 0 findings | |

Cross-scene findings, open: in the five live-card scenes (`security-on`, `security-off`, `live-expired`, `live-hardware-changed`, `live-activation-error`) the end block `nav#hs-sec-end` and its heading `#hs-end-h` sit 1428 to 2052 px lower than in the default view (x and width unchanged). Both are inside the last section `#hs-sec-final`, whose top is the same in every scene; no section above it moves. The tool compares every element that has an id, also inside the last section, so it reports the end block. This is the direct effect of the requested order (cards before the end block). It was not hidden by removing the ids, because `#hs-sec-end` is the "On this page" target for Next stages and `#hs-end-h` labels the end block.

### Self-critique (Fix round 13)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass (rendered) | Cards and end block keep `--hs-4` between cards and `--hs-6` above the end block. |
| Hierarchy | pass | One primary per screen; the end block is again the last thing on the page. |
| Alignment | pass (rendered) | Cards and end block share the content edges. |
| Density | pass | One Back to top less; no new elements. |
| Clarity | pass | The footer reason names the card and both fixing actions; the link goes straight to that card. |
| Consistency | pass | The link uses the existing "Go to {name}" pattern and the card heading as its name. |
| States and language | pass with one open finding (measured) | 36 scenes, EN and DE; cross-scene stability reports the end block moving inside the last section (see above). |
| Looks designed | pass | No banned tells; no layout change above the last section. |

## Fix round 12 (design review: three blocks)

| Review finding | Fix |
|---|---|
| Admin setup credentials (`admin-credentials`, 1440 and 375 px): the credentials block was a full `.hs-card` nested inside the Admin setup card and sat flush under the underlined setup address. | The block is now `div.hs-card__section` (same `data-od-id="admin-credentials-card"`), a section of the Admin card: hairline divider, `--hs-4` above and below it. Measured: 16 px between the setup address and the section at both widths; no nested card. |
| First tenant & customer (`security-on`, `live-expired`, `live-hardware-changed`, `live-activation-error`; 1440 and 375 px): `.hs-field` blocks had no space between them, and the hint touched the first label. | The six fields sit in one `div.hs-fields` stack (`data-od-id="first-tenant-fields"`): `--hs-4` below the hint, `--hs-3` between fields, the field gap of `.hs-lc__panel`. Measured: hint to first label 16 px, field to field 12 px, in all four scenes at both widths. |
| Device activation "Secret maker" link reused the monospace `.hs-ready__url` setup-address class. | The link is `a.hs-link`: body font, semibold, system link underline, external-link icon, at least 32 px high. `.hs-ready__url` is used only by the setup address. Measured font: Inter. |

Page CSS added (tokens only): `.hs-card__section`, `.hs-fields`, `.hs-link` (see "Page CSS the system lacks").

Script: only the markup and classes of the three blocks changed, in `adminHtml()` (credentials class), `deviceActivationCard()` (link class) and `firstTenantCard()` (field stack wrapper). Every `request()` and `write()` call, the `apply-secret`, `save-first-tenant` and `toggle-admin-pass` handlers, `soloSeq`, `dropStaleOptIn`, `optInVisible`, `settleOptIn`, `installView` with its refused branch, and the `var refused = ...` / `if (uns) refused = false;` clause are unchanged. No script selects the credentials block by `.hs-card`. `node --check setup.js` passes.

Measurements: run on a copy at `/tmp/hs-fix12`, with absolute paths only (for example `node ~/.claude/tools/design-quality/stability.mjs /tmp/hs-fix12/index.html --width 375`).

| Tool | 1440 px | 375 px |
|---|---|---|
| `stability.mjs` cross-scene (36 scenes, 72 comparisons) | pass, 0 findings | pass, 0 findings |
| `stability.mjs` per control | pass, 0 findings | 24 findings, identical to a baseline copy without this round's edits (Native path hint `#hs-sec-interview` and Install scope status line `#hs-sec-scope` wrap to two lines on a phone when the choice changes). They come from earlier work and are not touched by this round, which may change only the three named blocks. |
| `ux-checks.mjs` (37 scene views) | pass, 0 findings | |
| `progress.mjs` (progress + placement) | pass, 0 findings | |
| `compose.mjs` | pass, 0 findings | |
| `lint.mjs` | pass, 0 findings | |

Rendered check (screenshots from the same copy): `admin-credentials` at 1440 and 375 px shows the address, a divider, then the credentials heading and rows inside one card; `security-on` at 1440 px shows the hint, then six evenly spaced fields; `live-expired` at 375 px shows "Open Hummingbird Device Seal" in the body font with the link underline. No sideways scroll at 375 px.

### Self-critique (Fix round 12)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass (measured) | 16 px address to credentials, 16 px hint to fields, 12 px between fields, at 1440 and 375 px. |
| Hierarchy | pass (rendered) | The credentials heading is a section heading under the card heading, not a second card; Open setup page stays the one primary. |
| Alignment | pass (rendered) | Section and fields share the card's content edges. |
| Density | pass | Same content; only spacing and one divider added. |
| Clarity | unchanged | No copy change. |
| Consistency | pass | Section spacing matches `.hs-card__foot`, field gap matches `.hs-lc__panel`, the link uses the base `a` underline; monospace only for addresses. |
| States and language | pass (measured) | 36 scenes, EN and DE unchanged; cross-scene stability 0 at both widths. |
| Looks designed | pass (rendered) | No nested card, no banned tells. |

## Fix round 11 (layout stability)

Superseded in part by Fix round 13: the live cards now come before Next stages, and the second Back to top (`back-to-top-live`, `.hs-pagefinal__foot`) is removed. The rest of this record is kept as history.

| Review finding | Fix |
|---|---|
| Layout stability, 10 findings: in `security-on`, `security-off`, `live-expired`, `live-hardware-changed` and `live-activation-error`, at 1440 px and 375 px, `nav#hs-sec-end` (Next stages) sat 1348 to 1872 px lower than in the default view, because Fix round 10 placed the live cards before it. | The live cards now render inside one last section, `div.hs-pagefinal#hs-sec-final` (`data-od-id="page-final"`). Its first row is the unchanged `nav.hs-pageend#hs-sec-end` (Next stages / Back to top). The live cards follow in `div.hs-pagefinal__live` (`data-od-id="live-cards"`), closed by a second "Back to top" link (`data-od-id="back-to-top-live"`). The top edge of the last section, of Next stages and of every section above is the same in all 36 scenes and the default view. Only the last section grows, and only in the five live-card scenes; the other 31 scenes reserve no space. |
| Reading order | "On this page:" still lists Device activation, First tenant & customer and Deployment mode & release source before Next stages when they are present, so the index announces them first. On the page, the links row comes first and the cards follow, which the stability rule requires. |

Kept from Fix round 10: the segmented controls with fieldset group names, the wrapping long values, the native `<progress>` meter, token-only CSS, the "On this page" list, and the admin-credentials footer behaviour.

Page CSS added (tokens only): `.hs-pagefinal` (column container of the last section), `.hs-pagefinal__live` (`gap: var(--hs-4)`, `margin-top: var(--hs-6)`; cards inside drop the `.hs-card + .hs-card` margin), `.hs-pagefinal__foot` (end-aligned closing Back to top link).

Script: one change in `accessScreen()` (render code) only. `request`, `write`, every call to them, `soloSeqFor`, `dropStaleOptIn`, `optInVisible`, `settleOptIn`, `installView`, the change and click handlers and the whole live client from the change handlers to the end of the file are unchanged. The edit is at line 1812, inside `accessScreen()`; the live client starts at line 2468. `node --check setup.js` passes.

Measurements: run on a copy of the project at `/tmp/hs-copy`, with absolute paths only (for example `node ~/.claude/tools/design-quality/stability.mjs /tmp/hs-copy/index.html`). No project file was named in a shell command.

| Tool | 1440 px | 375 px |
|---|---|---|
| `stability.mjs` (cross-scene: 36 scenes, 72 comparisons) | pass, 0 findings | pass, 0 findings |
| `ux-checks.mjs` (37 scene views) | pass, 0 findings | pass, 0 findings |
| `progress.mjs` (progress + placement) | pass, 0 findings | pass, 0 findings |
| `compose.mjs` | pass, 0 findings | pass, 0 findings |
| `lint.mjs` | pass, 0 findings | — |

Rendered check (screenshots from the same copy): `security-off` at 1440 px and `live-expired` at 375 px show Next stages with Back to top, then Device activation, First tenant & customer and Deployment below; `full` at 1440 px ends with Next stages and no empty area.

### Self-critique (Fix round 11)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass (rendered) | Cards in the last section keep `--hs-4` between them and `--hs-6` above the first card. |
| Hierarchy | pass (rendered) | One primary per screen unchanged; Next stages remains a set of secondary buttons. |
| Alignment | pass (rendered) | Live cards share the left and right edges of the cards above. |
| Density | pass (rendered) | The 31 scenes without live cards end right after Next stages, with no reserved space. |
| Clarity | unchanged | No copy change. |
| Consistency | pass | Same `.hs-card`, `.hs-pageend` and `.hs-totop` parts; new wrapper classes use tokens only. |
| States and language | pass (measured) | 36 scenes, EN and DE unchanged; stability 0 findings at 1440 and 375 px. |
| Looks designed | pass (rendered) | No banned tells; the composition is unchanged above the last section. |

## Fix round 10 (acceptance review)

| Review finding | Fix |
|---|---|
| Q3/Q13: in `security-on`, `security-off`, `live-expired`, `live-hardware-changed` and `live-activation-error` the Device activation, First tenant and Deployment cards rendered after Next stages / Back to top. In `admin-credentials` the sticky footer could cover "Saved locally". | `accessScreen()` now renders the three live cards after What to install and `pageEnd()` last, at every width. From 900 px up the footer leaves sticky mode while the credentials card shows (`body:has([data-od-id="admin-credentials-card"]) .hs-footer--sticky { position: static; }`). |
| Q4/Q5: the Password row wrapped its buttons; the "Saved locally" chip could leave the card; the Deployment radios touched their container edge. | `.hs-cred-val` is a no-wrap flex row with buttons that never shrink, and `.hs-kv--cred` gives the value column `2fr`, so value + Reveal + Copy stay on one line like Username. The saved path uses `.hs-code--wrap` and stays inside the card. The Deployment choices are `.hs-seg` tracks with `--hs-1` padding on every side. |
| Q7/C2: Deployment mode and Package source used `.hs-pill` native radios. | Both are the design-system segmented control `.hs-seg` / `.hs-seg__opt`, with the same radio `name` and `value`, so the existing change handlers are untouched. |
| Q9: "On this page:" missed the live cards. | Links `#hs-sec-activation`, `#hs-sec-tenant`, `#hs-sec-deployment` are added in page order when each card is present. |
| Q10: long values clipped. | `.hs-code--wrap` on Saved locally, Hardware hash, DMZ SVN server and User Management URL: they wrap and show in full at every width. |
| Q14/C11: `host-checking` meter 67 % vs footer 0 %. | Both numbers are true (host checks vs setup steps). Each is now labelled: the meter phase reads "Host checks: 2 of 3 done" / "Host-Prüfungen: 2 von 3 erledigt"; the footer already says "of the setup steps". |
| Q16: unwanted strings. | Removed in EN and DE: `depDmzMeta` "(HTTPS/TLS, resumable)", `depOnlineNote` "HTTP Range resume and SHA-256 verification enabled", the `ftPulse*` "Device Seal pulse" readout, and `secLater` (the later-hardening note, also from the `not-reported` placeholder). "(resumable)" / "with resume" also left the package-source labels. |
| C1: raw literals in `setup.css`. | Base sizes moved to or added in `tokens.css` (see "Token home"). Page rules read tokens only; breakpoints are the one literal kind left (a media query cannot read a custom property). "Design-system debt" is removed. |
| C5: radio groups without a group name. | Each group is a `<fieldset>` whose visible `<legend class="hs-label">` is the group name. |
| C9: inline meter style, unused CSS, script scope. | The meter fill is a `<progress class="hs-meter__bar">` bound by `value`; no `style="--hs-pct…"` is written on this page. `.hs-sec__later` is removed. `.hs-pageend__h` and `.hs-meter__fill` stay because the sibling pages use them (recorded under "Page CSS the system lacks"). "Script scope" records the justified exception for the live client. |

Protected code: `request()`, `write()` and every call to them; the `apply-secret`, `save-first-tenant` and `toggle-admin-pass` handlers; `soloSeq`, `soloSeqFor`, `dropStaleOptIn`, `optInVisible`, `settleOptIn`, `installView` (with `var refused` / `if (uns) refused = false;`) are byte-identical to the copy taken before this round, and the order of all top-level functions is unchanged. `node --check setup.js` passes. 36 scenes are unchanged. Changed in `setup.js`: render strings, the `STR` copy keys listed above, `setMeter()`'s fill binding (render only), the `host-checking` comment, and the `prereqCard()` meter phase.

### Self-critique (Fix round 10)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass (code check) | Segmented tracks keep `--hs-1` padding; groups are `--hs-4` apart; no control touches its container. |
| Hierarchy | pass (code check) | Next stages / Back to top is the last section again; each screen still has one primary. |
| Alignment | pass (code check) | Credentials rows keep one label column; value clusters start on one edge. |
| Density | pass (code check) | Two notes and the pulse readout removed; the online Deployment card is one row shorter. |
| Clarity | pass (code check) | Both percentages in `host-checking` say what they count. |
| Consistency | pass (code check) | Deployment choices use the same `.hs-seg` as the module mode switch. |
| States and language | pass (code check) | 36 scenes; EN and DE keys added and removed in pairs. |
| Looks designed | pass (rendered) | Screenshots of all 36 scenes at 1440 px and 375 px were checked for `security-off`, `security-on` and `admin-credentials`: the live cards sit before Next stages; the hash and the DMZ SVN address wrap inside their chips; the segmented controls keep inner padding; Password, Reveal and Copy share one line; "Saved locally" is fully visible above the footer. |

Measurements (design-quality tools, run on a byte-identical copy of the page):

| Tool | 1440 px | 375 px |
|---|---|---|
| `lint.mjs` | pass, 0 findings | — |
| `compose.mjs` | pass, 0 findings | pass, 0 findings |
| `ux-checks.mjs` (37 scene views) | pass, 0 findings | pass, 0 findings |
| `progress.mjs` (progress + placement) | pass, 0 findings | pass, 0 findings |
| `stability.mjs` | 5 findings | 5 findings |

The stability findings are all of one kind, `layout-shift-across-scenes`, in the five live-card scenes: the Next stages section (`#hs-sec-end`) sits lower than in the default view because the three live cards now come before it. This is the placement Q3 asks for. Before this round the cards came after Next stages, which made it the last section, so the tool did not report it. The section index row no longer moves: it keeps one height in every scene. The only way to clear the remaining finding is to reserve the height of the three cards in every scene, which would leave a large empty area in the 31 scenes without them, so it stays open and recorded here.

## Fix round 9 (scene count)

| Review finding | Fix |
|---|---|
| The page declared 44 scenes; the review capture accepts at most 39. | Merged the 11 single-card live scenes into 5 scenes: the three independent live cards now show one state each in `security-on`, `security-off`, `live-expired`, `live-hardware-changed` and `live-activation-error`. Each Device activation state keeps its own scene because the states share one badge and status line. `admin-credentials` stays as it was. The page now declares 36 scenes. Every state is listed in "State to scene map"; the earlier names still open their combined scene through `SCENE_ALIASES` in `setup.js`. |

Only the scene list, the scene sample data in `applyScene()` and the scene comment in `index.html` changed. `request()`, `write()`, the `apply-secret`, `save-first-tenant` and `toggle-admin-pass` handlers, `dropStaleOptIn`, `optInVisible`, `settleOptIn`, `installView` (with its refused branch and `var refused = ...` / `if (uns) refused = false;`) and every `soloSeq` use are byte-identical to the previous run (compared with a copy taken before the edit). `setup.css`, `STR.en`, `STR.de`, the masked password with Reveal, the Device Seal fallback text and the name User Management are unchanged.

### Self-critique (Fix round 9)

| Line | Result | Note |
|---|---|---|
| Breathing room | unchanged | No CSS or markup change. |
| Hierarchy | unchanged | Live cards sit after `pageEnd()`; the primary per screen is unchanged. |
| Alignment | unchanged | No CSS change. |
| Density | not re-measured | `security-on` and `security-off` are now taller (three live cards added below their earlier content); nothing above the cards moves. |
| Clarity | pass | Each activation message keeps its own scene; Messages rows name the new scenes. |
| Consistency | pass | Same render functions and sample values as before. |
| States and language | pass (code check) | 36 unique scenes, all states mapped; EN and DE strings untouched. |
| Looks designed | unchanged | No visual change. |

Not verified in this round: the page was not rendered. The browser route of this machine refused the local browser, so the measuring tools and a render of the five combined scenes were not run; `node --check setup.js` passed and the scene count was read from the file.

## Fix round 8 (review fixes)

| Review finding | Fix |
|---|---|
| 1. (`q1`): `setup.css` still had raw font weights inside `font:` shorthands (`600` at L139, L257; `500` at L228, L388, L394) and four unlisted literals (`1px` at L227/L281, `-6px` at L506, `35%` at L153), and Fix round 7 L410 overclaimed all weights were tokenized. | Added `--hs-weight-regular: 500` and `--hs-stage-halo: color-mix(in srgb, var(--hs-accent) 35%, transparent)` in `setup.css :root`; replaced all five `600`/`500` weights with `var(--hs-weight-semibold)` / `var(--hs-weight-regular)`; replaced `4px` + `35%` with `var(--hs-1)` + `var(--hs-stage-halo)`, `1px` padding/margin with `calc(var(--hs-1) / 4)`, and `-6px` with `calc(var(--hs-3) / -2)`; updated Design-system debt and corrected the Fix round 7 claim. |
| 2. (`q7`): The four live-only cards (`deviceActivationCard`, `firstTenantCard`, `deploymentModeCard`, and `adminCredentials`) had no `?scene=` URLs. | Added 12 URL scenes in `setup.js` (`SCENES`, `applyScene()`) and `index.html` comment: `activation-temporary`, `activation-permanent`, `activation-expired`, `activation-hardware-mismatch`, `activation-error`, `tenant-empty`, `tenant-filled`, `tenant-saved`, `deployment-modes`, `offline-folder-valid`, `offline-folder-missing`, and `admin-credentials`, appended after `pageEnd()` so all existing scenes keep zero cross-scene shift (`stability.mjs` 0 findings). |
| 3. (`q10`): Live cards had a hardcoded internal IP fallback (`http://100.97.52.49:8088/`), internal name `OMUserManager`, plaintext password row, and unspecified English status copy. | Removed the internal IP fallback (when `sealLink` is missing/invalid, shows plain `Hummingbird Device Seal address not reported yet.`); replaced `OMUserManager` with product name `User Management`; masked the password row by default (`••••••••••••`, `data-masked="true"`) with an explicit `Reveal`/`Hide` toggle (`toggle-admin-pass`, `aria-pressed`) and `Copy` control; documented all four live cards in full under **Live-only cards specification** in `index.states.md`. |
| 4. (`q14`): Activation error and reason rendered as raw code chips (`chip(reason)`, `Error <chip>`) with no Messages rows, severity, or recovery controls. | Replaced raw reason/error chips with design-system `.hs-badge` status pills and plain-language EN/DE messages (`activationErrorText()`, `actStatus*`, `depOffMissing`), and added Messages-table rows (`Message \| Recovery control \| Severity`) for every activation error/reason and missing offline folder. |
| 5. (`q15`): Live cards hardcoded English strings outside `STR`. | Moved every visible string, label, placeholder, badge, and status line of all four live cards into `STR.en` and `STR.de`, added unchanged product/sample terms to the Glossary, and kept every protected logic function and `request()`/`write()` handler byte-identical. |

### Self-critique (Fix round 8)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | Live cards reuse `.hs-card`, `.hs-card__head--badge`, `.hs-kv`, `.hs-field`, `.hs-pill`, `.hs-row-actions`, and `.hs-cred-val` (`gap: var(--hs-2)`). |
| Hierarchy | pass | Single primary action preserved across all 44 scenes (`progress.mjs` placement 0 findings). |
| Alignment | pass | All font weights (`500`/`550`/`600`/`650`) and the four remaining literals (`1px`, `-6px`, `35%`, `4px` halo) use `--hs-*` tokens. |
| Density | pass | Zero layout shift across all 44 scenes and 40/46 controls (`stability.mjs` 0 findings). |
| Clarity | pass | No internal IP fallback, no `OMUserManager`, no raw activation error/reason chips on canvas; password masked by default with Reveal/Hide and Copy. |
| Consistency | pass | `index.states.md` specifies every element, copy string, message, and scene of the four live cards and accurately reflects tokenized vs. debt values. |
| States and language | pass | All 12 new scenes render in EN and DE (`?lang=de`) with every visible string from `STR`. |
| Looks designed | pass | `compose.mjs`, `progress.mjs`, `navigation.mjs`, and `stability.mjs` all pass with 0 findings. |

## Fix round 7 (review fixes)

| Review finding | Fix |
|---|---|
| 1. (`v13`): Below 900 px (`request-refused`, `w375`), the refusal banner appeared only at the bottom of the page, far from the named field. | Surfaced the refusal directly inside the named card's existing stacked status slot (`#hs-sec-interview` `[data-od-id="interview-status"]`, `data-tone="refused"`, `role="alert"`) with plain wording (`Change to Native path of HB filesystem was refused.`) and a direct `View details` link (`#hs-banner`) to the full banner, with an invisible sizer variant in `.hs-stack` so zero layout shift occurs at 1440 and 375 px. |
| 2. (`v16`): Raw codes `Code: answer_refused` and `Code: readback_refused` were shown on canvas. | Replaced both with plain-language operator strings in `STR.en` and `STR.de` (`code_answer_refused`: "The setup program did not accept this answer.", `code_readback_refused`: "The readback format or content could not be verified.") and updated `renderBanner()` and `accessScreen()` so no raw `Code: ...` chip is shown on canvas. |
| 3. (`c1`): Remaining CSS literals in `setup.css` (`.hs-step__flag` `gap: 4px`, `.hs-sample .hs-icon` `margin-top: 2px`, `@keyframes hs-in` `translateY(4px)`, standalone `font-weight: 550`/`600`/`650` declarations) and stale debt entries in `index.states.md` L382–385. | Added `--hs-weight-medium: 550` and `--hs-weight-strong: 650` alongside `--hs-weight-semibold: 600` in `setup.css :root`, tokenized all standalone `font-weight: 550`/`600`/`650` declarations (shorthand `font:` weights `600`/`500` and the four remaining literals were subsequently tokenized in Fix round 8), replaced `4px` → `var(--hs-1)` and `2px` → `calc(var(--hs-1) / 2)`, and removed the stale `index.states.md` debt entries (`9px` refused stage mark, `64px`/`120px`/`32px`/`44px`/`520px` already tokenized). |
| 4. (`c9`): Duplicate rules at `setup.css` L531 (`.hs-conn { white-space: nowrap }`) and L537 (`.hs-lc__view { height: var(--hs-dialog-list-h) }`), and overridden `.hs-install__why { font-size: var(--hs-text-xs) }` at L407. | Removed all three rules from `setup.css`. |
| 5. (`c10`): `connecting` scene and `.hs-layout--single` text in `index.states.md` claimed the stepper is not drawn in `connecting`. | Updated both entries in `index.states.md` to match what `renderLoading()` and `fatal()` actually render: `connecting` keeps the two-column layout and 7-stage disabled stepper (`Not evaluated`), and `.hs-layout--single` applies only to fatal screens (`no-key`, `program-down`). |
| 6. (`c14`): Recovery control for `Install disabled until setup finishes: {pct} of the setup steps are done.` in `index.states.md` Messages table named `Go to Services`, mismatching `host-checking` (where Prerequisites is open and no link is shown). | Updated the Messages table row to match `renderFooter()` and `host-checking`: `Go to {stage}` (link to the running stage; not shown while that running stage is already open, where its progress bar is already in view). |

### Self-critique (Fix round 7)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | No new boxes or spacing overrides; inline refusal reuses `#hs-sec-interview`'s existing `.hs-stack` status slot. |
| Hierarchy | pass | Single primary action preserved; inline refusal uses `data-tone="refused"` icon + text without competing with Install or Submit. |
| Alignment | pass | All font weights (`550`/`600`/`650`), `.hs-step__flag` gap, `.hs-sample` icon margin, and `hs-in` offset use `--hs-*` tokens; duplicate and overridden CSS rules removed. |
| Density | pass | Zero layout shift at 1440 and 375 px (`stability.mjs` 0 findings). |
| Clarity | pass | No raw `Code: answer_refused` or `Code: readback_refused` on canvas; plain EN/DE operator copy explains both refusals. |
| Consistency | pass | `index.states.md` matches the rendered `connecting`, `.hs-layout--single`, `host-checking`, `request-refused`, and `interview-refused` states. |
| States and language | pass | All new copy keys (`refusedInline`, `viewRefusal`, `code_answer_refused`, `code_readback_refused`) translated in EN and DE and verified in Playwright at 1440 and 375 px. |
| Looks designed | pass | `compose.mjs`, `progress.mjs`, `navigation.mjs`, and `stability.mjs` all pass with 0 findings. |

## Fix round 6 (`solo-unsigned` review fixes)

| Review finding | Fix |
|---|---|
| 1. `solo-unsigned` stepper items "Singleton ownership" and "Release evidence" showed green marks with "Refused" / "Not run" text and item 4 kept its cross because `solo-unsigned` was missing from `setup.js` `SCENES` and patched by an inline script targeting `.hs-stage__state` (instead of `.hs-stage__sum`). | Added `'solo-unsigned'` to `setup.js` `SCENES` and `applyScene()` (all pre-install gates passed, `om-nexus 0.3.0` unsigned refusal in `installScope.run.unsigned`), and removed the after-render inline `<script>` patch from `index.html`. Stepper marks, tones, `.hs-stage__sum` labels and `aria-label`s now all render `Passed` / `Bestanden` directly from `setup.js`. |
| 2. Raw manifest token `unsigned-build-output` appeared three times on canvas (row subtitle, refusal line, footer). | Replaced with plain-language EN and DE copy in `setup.js` `STR` (`unsignedNeeds`, `unsignedLine`, `unsignedConfirm`, `unsignedWhyBlocked`) explaining that the release is not signed by the publisher and that ticking the box allows installing this one unsigned release. |
| 3. Duplicate preview renderer and mismatched copy between `index.html` and `setup.js`. | Removed the duplicate renderer and `USTR` table from `index.html`; `setup.js` now renders `#hs-scope-unsigned` in both live and preview modes from one shared path and one `STR` copy source (`Installs unsigned {mod} {ver} only. {n} modules stay untouched.`). Live opt-in logic (`soloSeq`, `dropStaleOptIn`, `optInVisible`, `optInResent`, `settleOptIn`, `soloBody`, and `acceptUnsignedBuildOutput` on `/api/solo/plan` and `/api/solo/install`) is untouched. |
| 4. Literal CSS values in `index.html` (`font-weight: 600`) and `setup.css` (`.hs-statusline .hs-icon { margin-top: 3px }`, `.hs-confirm input { margin: 2px 0 0 }`). | Moved `.hs-unsigned*` rules from `index.html` into `setup.css`, added `--hs-weight-semibold: 600` to `setup.css :root` and used it on `.hs-unsigned__confirm`, and replaced `3px` / `2px` with `calc(var(--hs-1) * 0.75)` and `calc(var(--hs-1) / 2)`. |
| 5. `index.states.md` copy lines and "without modifying `setup.js`" note were stale. | Updated Directions considered, One primary action, Scenes, Messages, Copy (EN/DE), Glossary, Page CSS, and Solo unsigned scene sections in `index.states.md` to match the unified `setup.js` implementation and plain-language copy. |

### Self-critique (`solo-unsigned`, Fix round 6)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | `.hs-unsigned` and `.hs-unsigned__actions` use `--hs-2`, `--hs-3`, `--hs-4`, and `--hs-col-trail` only. |
| Hierarchy | pass | Single primary per screen: `Check again` is primary while Install is blocked; once confirmed, `Check again` becomes secondary and `Install` is primary. |
| Alignment | pass | Refusal line and actions sit inside the existing `.hs-slot` aligned with What to install; icon and checkbox offsets derive from `--hs-1`. |
| Density | pass | One compact refusal row in the existing scope slot; no new modal or banner clutter. |
| Clarity | pass | Plain-language message explains that `om-nexus 0.3.0` is not signed by the publisher and what ticking the box allows; no raw `unsigned-build-output` or `solo_release_unsigned` tokens on canvas. |
| Consistency | pass | Single rendering path and single copy source in `setup.js` for both preview and live modes; stepper items 4 and 5 render `Passed` mark, tone, label and `aria-label` consistently. |
| States and language | pass | Reachable by `?scene=solo-unsigned` in EN and DE (`?lang=de`); all strings in `setup.js` `STR` and `index.states.md`. |
| Looks designed | pass | No eyebrows, gradients, glow, or `srcset`; zero layout shift across scenes and state toggles. |

## Fix round 5

| Review finding | Fix |
|---|---|
| Visual (q4): empty reserved card areas in `?scene=not-reported` (Release security ~330 px, What to install ~560 px) and `?scene=interview-refused` (Existing installation ~450 px) | Kept the `.hs-stack` reserved height in all three cards and filled each reserved area with intentional, non-interactive design-system content (`.hs-placeholder-wrap`): Release security shows the `Not reported` badge, status line, five key/value rows (`Not reported`) and the later-hardening note; What to install shows the non-interactive placeholder module list (`Not reported` tags) and its status line in `.hs-slot`; Existing installation (`interview-refused`) shows the refusal line followed by a stretched `.hs-empty.hs-empty--fill` block stating what appears once a valid readback is loaded. Added EN/DE copy keys `ivEmptyTitle`, `ivEmptyText`, `notReportedTag`, `scopePlaceholderRow`. |
| Code (q1): undocumented literals in `setup.css` (`.hs-badge` gap `6px`, padding `2px var(--hs-2) 2px 6px`, line-height `18px`; `.hs-tag` line-height `20px`) | Replaced `.hs-tag` `line-height: 20px` with `var(--hs-5)` and `.hs-badge` `line-height: 18px` with unitless `1.5`; recorded `.hs-badge` `gap: 6px` and `padding: 2px var(--hs-2) 2px 6px` under "Design-system debt" above with the optical-balance reason (the 4 px spacing scale has no 2 px or 6 px token). |

**Check results (Fix round 5):** `stability.mjs` exit 0 (`0 state changes move the layout`, 40/46 controls), `lint.mjs` exit 0 (0 findings), `compose.mjs` exit 0 (0 findings), `progress.mjs` exit 0 (progress pass, placement pass), `navigation.mjs` exit 0 (0 findings).

### Self-critique (Fix round 5)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | `.hs-empty--fill` uses `--hs-6` padding and `--hs-4` top margin; placeholder rows reuse `.hs-scope__list` and `.hs-kv--rows`. |
| Hierarchy | pass | Placeholder content uses muted/neutral tags and `.hs-empty` styling, never competing with active actions. |
| Alignment | pass | Placeholder rows share `--hs-col-trail` with the populated cards. |
| Density | pass | Reserved heights in `not-reported` and `interview-refused` now hold structured status content instead of blank boxes. |
| Clarity | pass | Each placeholder states what will appear there and its current status (`Not reported` / `No existing modules loaded`). |
| Consistency | pass | `.hs-tag` and `.hs-badge` line-heights tokenized; sub-grid badge padding/gap recorded in Design-system debt. |
| States and language | pass | All new strings added in EN and DE (`STR.en` and `STR.de`) and listed in the Copy table. |
| Looks designed | pass | No eyebrows, gradients, glow, or `srcset`. |

## Fix round 4 (review receipt `4c0579c3c6ba53e9`)

The receipt was taken on 24 Nov 2026 against an older `index.html` (sha256 `4c0579c3…`). Part of its findings were already fixed in the files of 25 Nov before this round; each finding below says which. "Before this round" names the code that already does it.

| Point | Status | Fix and evidence |
|---|---|---|
| vision q1 (three-box "What setup will do" grid) | before this round, finished now | `accessScreen()` no longer renders the grid; the first block after the title and "On this page" is Existing installation. This round removes the dead `.hs-does` rules (both blocks) and the `doesH` / `does1`–`does3` strings in EN and DE. |
| vision q2/q3 (blocking stage not visible from the first screen) | before this round, finished now | `.hs-footer--sticky` (`position: sticky; bottom: 0` from 900 px up) keeps the Install reason, "Go to Singleton ownership" and Install in every view of `full` and the banner scenes. This round fixes the footer width: it read the undefined `--container-max` and spread over the whole window; it now uses `--hs-page-max` like `.hs-layout`, and `scroll-padding-bottom` keeps in-page targets clear of it. Below 900 px the footer sits at the end of the page flow; the stepper's red mark and the current-stage line stay at the top. |
| vision q7 (Next stages link style; Admin card heading size) | before this round, finished now | Next stages entries are `.hs-btn` links; `.hs-btn` sets `text-decoration: none`, so no underline is drawn (setup.css, Buttons). The Admin card is now the plain system `.hs-card` with an `.hs-h2` heading (17 px under the 28 px page title), body-size address and no accent strip or extra shadow; `.hs-ready` is removed. |
| vision q9 (`interview-refused`, `host-checking`) | before this round | `interview-refused` clears `statusKey`, `statusLine` and the rows, and the status line reads "No readback loaded." (`accessScreen()` picks `noReadback` when a refusal code is set and no rows show). `host-checking` sets Docker readiness and Singleton ownership to Not run and the plan to Running with no code, so no later stage reads Refused. |
| vision q15 (`request-unknown`, `program-lost`) | before this round | The banner with Check again is drawn in `#hs-banner` inside the sticky footer, directly above the footer reason, so message and control share one view from 900 px up. Below 900 px both sit together at the end of the page. |
| vision q16 (machine code, Executor) | fixed now | `planCard()` hides the Code chip when the step row already says the code in operator words, so `setup_singleton_conflict` is never shown as a chip (it was already limited to its own stage). "Executor" is replaced by "Changes: This plan only checks the host. To make changes, run setup in the setup program." (DE "Änderungen: …"). |
| vision q19 (banners and submit meter move sections) | before this round | Banners render inside the sticky footer, not above the page title, so no section moves when one appears. The submit meter shares one grid cell with the submit reason (`.hs-submit-bar__slot`), so Submitting changes nothing below it. |
| code q1 (one-off sizes) | before this round, finished now | The `56px` scope row and `320px` list are layout tokens (`--hs-row-h`, `--hs-dialog-list-h`). This round replaces `40px` with `--hs-hit`, `48px` with `--hs-12`, `264px` with `--hs-rail-w` and `1200px` with `--hs-page-max`. It corrects the 56 px claim and lists every literal that remains under "Design-system debt". |
| code q2 (`.hs-ready`, `.hs-lc__bundle` not documented) | fixed now | `.hs-ready` is replaced by the system `.hs-card`; `.hs-ready__url` and the whole `.hs-lc__bundle` family are in the Page CSS table with their purpose. |
| code q7 (scene consistency) | before this round | See vision q9. |
| code q10 (unspecified values; footer claim) | fixed now | The Values table now specifies Changes (former Executor), the Observed on this host rows with Free space, and the preview sample strip in EN and DE. The footer claim is true: `.hs-footer--sticky` is sticky from 900 px up, and the Layout section says it sits in the page flow below 900 px. |
| code q14 (recovery control in the same view) | before this round, documented now | Check again for `whyUnsure` and `whyLost` sits in the footer banner directly above the reason; the Messages table names that location. A refused Install change ("refused your change to Install in the Install footer") shows its banner in the same footer, above Install. |

Further changes after the first measurement of this round:

- Header logo: the `<picture>` with a dark `srcset` source is replaced by two `<img>` marks (`.hs-brand__mark--light`, `.hs-brand__mark--dark`), one shown per colour scheme, the same pattern as the sibling pages. The measuring capture refuses `srcset`, so the page could not be linted before.
- Header at phone width (below 600 px): the connection status sits on its own row under the brand and never wraps, so the header keeps one height whichever status shows ("Preview", "Connecting… 40%", "Setup program not answering"). Before, the long lost-program status wrapped and moved the page down by about 33 px in `program-lost`.
- Fatal screens: the fix step ("Reopen it from the setup program." / "Start setup on this server again. …") is set in strong text, so the screen names the one step that resolves it.
- Messages table: a row with no control says exactly "none" in the Recovery control column; its explanation moved to the Severity column, which is unchanged in meaning.

- Preview start: without a setup key (`?k=`) in the address, the page now shows the labelled preview sample at once and sends no request to the setup program. Before, it first tried `/api/state` and fell back to the sample when that failed; the measuring capture refuses any request the page does not own, so the whole review capture failed. A real run always carries `?k=<key>` (the setup program opens the page with it), so the live path is unchanged: with a key the page connects, and when the program does not answer it shows "The setup program is not running." The `connecting` scene still shows the connection screen and its meter.

Stability across scenes: the stability tool also compares each `?scene=` URL with the default view. Those scenes load different sample data on purpose (`not-reported` has three short cards, `interview-refused` has no module rows, `security-refused` and `solo-refused` add a refusal, `connecting` has no stepper, `step-unknown` is another stage screen), so their pages differ in height. No control on the page causes these differences: no state control moves the layout. The only one that came from a real layout defect, the wrapping header status in `program-lost`, is fixed above.

**Changed language keys:** `kvExecutor` (Executor → Changes / Ausführung → Änderungen), `executorOff` (new plain wording, EN and DE). **Removed keys:** `doesH`, `does1`–`does3`, `does1t`–`does3t`. **Removed classes:** `.hs-does`, `.hs-ready`. **Added layout tokens:** `--hs-page-max`, `--hs-rail-w`. **Element ids and `data-od-id` values:** unchanged.

**Shared stylesheet:** `setup.css` also serves `device-activation` and `multi-server-topology`. Neither uses `.hs-does`, `.hs-ready`, `.hs-footer--sticky` or `.hs-layout` grid tokens differently; `.hs-layout` keeps the same widths (240 + 24 = 264 px rail, 1200 px page), and the footer width rule applies only to `.hs-footer--sticky`, which only this page uses.

### Self-critique (Fix round 4)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | Admin card now uses the system card padding; no new spacing values. |
| Hierarchy | pass | One h1 per screen; the Admin card heading is an h2 at the card size; one primary per screen is unchanged. |
| Alignment | pass | The sticky footer now shares the page width of `.hs-layout`. |
| Density | pass | No new blocks; a dead grid and a decorative strip removed. |
| Clarity | pass | No machine code beside words that say the same; the plan-only state names what to do. |
| Consistency | pass | `.hs-ready` replaced by `.hs-card`; raw values replaced by tokens where one exists; the rest is listed as debt. |
| States and language | pass (not re-measured, see Not verified) | Scene data unchanged except the plan line; new strings in EN and DE. |
| Looks designed | pass | Accent strip removed; no gradients, glow or eyebrows. |

## Fix round 3

Fixes for the 12 points of the independent review of Fix round 2. Solo install, Release security, the section links, Next stages and Back to top, the stable layout, progress with percentage, EN and DE text and the Messages table are kept.

| Point | Fix |
|---|---|
| vision q2/q7/q13, code q14 (two primaries in `admin-open`) | One primary per screen, footer included: when the open screen has its own primary (Open setup page on Admin setup), Install stays enabled but is drawn plain (`screenHasPrimary()`). "One primary action" now names `admin-open`, the blocking banners and the dialog. |
| vision q4/q10/q11 (footer squeezed at 375 px) | Cause: `.hs-install--gate { flex: 1 1 var(--hs-col-trail) }` kept the reason group beside the note below 900 px, which left the note about one word wide. Below 900 px the group now takes `flex-basis: 100%`: the note gets the first row, the reason the next full row, and the link and Install the row after it. |
| vision q15 (refused change not named) | The banner names the change and its card from the request the page sent ("…refused your change to Native path of HB filesystem in Existing installation."), with "Go to {card}" when the card is on screen. The mapping table is under Messages. The banner is now drawn after the screen, so the link never names a missing section. |
| vision q16 (`setup_step_not_run` beside Not run) | A step code that repeats its badge is not shown. A known code reads as operator words (`setup_singleton_conflict` → "Another owner manages these services on this host."); an unknown code is shown after "Code:". |
| code q1 (page-made sizes) | 720px → `--hs-dialog-w`; 24ch → `--hs-col-trail`; 5ch → `--hs-10`; 20px → `--hs-control` (= `--hs-5`); 30 % backdrop → `--hs-scrim`; `--hs-col-trail` is now a listed system layout token (240px, same width as before). All five are listed in `setup-design-system.md`, "Layout tokens". |
| code q2 (page CSS table, stale design system document) | `.hs-layout--single` and `.hs-statusline[data-tone="refused"]` are in the table. `setup-design-system.md`: the `.hs-sweep` section ("There is no percent, ever.") is replaced by the Progress meter; the code chip line now says nowrap with sideways scroll inside the chip; the step row says how codes show. |
| code q7 (missing scenes) | New scenes: `stage-refused` (First refusing step), `step-unknown`, `gates-unreported` (whyNone), `interview-submitting`, `submit-unconfigured` (whyNoServer), `interview-refused`, `host-checking`, `admin-wait`, `legacy-filter-empty`, `copy-blocked`. They follow the first twelve, so the measured set is unchanged. |
| code q9 (duplicate border, sample names, stale comment) | The second `border-inline` on `.hs-seg` is removed. The hidden refusal layer sizes itself from the reported modules (the module with the most dependencies, all missing), not from fixed names. The stale "placeholder" comment is rewritten. The live client is documented as out of scope under "Script scope". |
| code q10 (Messages rows, services-pending) | Rows added for whyNoServer, Submitting, the readback refusal with code, Checking this host, Admin setup without an address and the empty repository filter. `services-pending` now renders "Service start: Running. 4 of 7 setup steps done." at 57 %, the same as this document. |
| code q11 (Check again meter invented) | The recheck request is sent at once. The meter shows the share of the request's wait limit that has passed and 100 % when the answer arrives (`attempt()` now takes any method and path). The old 0→100 timer is removed. |
| code q14 (failed write keeps Install enabled) | A banner marked "blocks Install" sets `blocks`; `installView()` disables Install while it shows ("Install disabled: the last change may not have reached the setup program. Select Check again above."), and a banner-only render now also renders the footer. Blocking banners have no Dismiss; Check again resolves them by reading the state. `request-unknown` now starts from the all-gates-passed state so the scene shows Install disabled by the banner. |
| code q15 (`linux`, `x64` in German) | Observed values the page knows are shown as product names (Linux, Windows, macOS, x64, ARM64) and listed in the Glossary. |

**Added element ids:** `hs-host-check`, `hs-submit-meter` (meters), `refusal-go` (data-od-id of the banner link), `interview-refused`, `interview-submit-progress` (data-od-id). **Removed:** the readback refusal span beside Load (now the `interview-refused` status line), `app.recheckTimer`.

**Added language keys (EN / DE):**

| Key | English | German |
|---|---|---|
| refusedChange | The setup program refused your change to {change} in {card}. | Das Setup-Programm hat Ihre Änderung an {change} in {card} abgelehnt. |
| refusedChangeText | This page shows the state the program kept. Make the change again there, or ask the person who runs the setup program why it was refused. | Die Seite zeigt den Stand, den das Programm behalten hat. Nehmen Sie die Änderung dort erneut vor, oder fragen Sie die Person, die das Setup-Programm bedient, nach dem Grund. |
| refusedAny | The setup program refused your last change. | Das Setup-Programm hat Ihre letzte Änderung abgelehnt. |
| chg_answer / chg_mode / chg_readback / chg_confirm / chg_submit | {field} of {module} / Mode / the saved module readback / the confirmation / the submitted answers | {field} von {module} / Modus / der gespeicherten Modul-Rückmeldung / der Bestätigung / den gesendeten Antworten |
| chg_legacy / chg_scope / chg_recheck / chg_install / card_footer | the repository selection / the install choice ({name}) / the dependency check / Install / the Install footer | der Repository-Auswahl / der Installationswahl ({name}) / der Abhängigkeitsprüfung / Installieren / der Installationsleiste |
| whyUnsure | Install disabled: the last change may not have reached the setup program. Select Check again above. | Installieren gesperrt: Die letzte Änderung hat das Setup-Programm möglicherweise nicht erreicht. Wählen Sie oben Erneut prüfen. |
| code_setup_singleton_conflict | Another owner manages these services on this host. | Ein anderer Eigentümer verwaltet diese Dienste auf diesem Host. |
| ivRefused | The setup program could not use this readback. Paste the full readback from the existing installation, then select Load again. | Das Setup-Programm konnte diese Rückmeldung nicht verwenden. Fügen Sie die vollständige Rückmeldung der bestehenden Installation ein und wählen Sie erneut Laden. |
| pendingPhase | {step}: Running. {a} of {b} setup steps done. | {step}: Läuft. {a} von {b} Setup-Schritten erledigt. |
| submitAria / checkAria / recheckAria | Sending answers / Checking this host / Checking dependencies | Antworten werden gesendet / Dieser Host wird geprüft / Abhängigkeiten werden geprüft |
| obsv_linux … obsv_arm64 | Linux / Windows / macOS / x64 / ARM64 | the same (Glossary) |

**Removed language key:** `refusedReq` (replaced by refusedChange + refusedChangeText).

**Measurement after Fix round 3 (all tools exit 0, 0 findings):** `index.html`: lint pass at 1440, 768, 360 and 375 px; compose pass; stability pass, 0 state changes move the layout (40 of 46 controls tried); progress pass and placement pass; navigation pass (long page 3062 px over a 900 px viewport); ux-checks pass over 12 scenes. Sibling pages on the shared `setup.css`: `device-activation/index.html` lint pass and stability pass (40 of 40); `multi-server-topology/index.html` lint pass and stability pass (37 of 42). Rendered check in a headless browser: no page errors in any of the 12 checked scenes (the only console line is the expected failed connection attempt before the preview sample); `admin-open` shows exactly one primary; at 375 px the footer note is 315 px wide, the reason 343 px and Install on its own row, with no sideways scroll; `request-unknown` disables Install with whyUnsure and shows no Dismiss; `?lang=de` renders the German gate reason.

### Self-critique (Fix round 3)

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | Spacing from `--hs-*` tokens; the footer note, reason and Install each get their own row below 900 px. |
| Hierarchy | pass | One primary per screen including the footer (`admin-open`: Open setup page; Install plain). |
| Alignment | pass | Trailing columns on `--hs-col-trail`; footer parts start on the footer's left edge at phone width. |
| Density | pass | No new blocks on the first screen; new states reuse existing cards and the slot. |
| Clarity | pass | The refused change names the change and its card; blocking banners say what blocks Install and offer Check again; repeated codes are gone. |
| Consistency | pass | Only system components; layout tokens are listed in the design system document. |
| States and language | pass (measured) | 31 scenes by URL; every async state (connecting, install, Check again, host check, submit, services) shows a meter with percentage; EN and DE. |
| Looks designed | pass | No eyebrows, gradients, glow or marketing words. |

## Fix round 1

Fixes for the 26 measured findings of packet 00ff2888cc4020b2. The solo install, Release security and every earlier part are kept.

| Finding | Fix |
|---|---|
| Stability: choosing native, docker or security "on" removed the whole panel ("Access & context" heading, section index, every card, Back to top) | Cause: in the preview, every write added the "Preview only" banner in `#hs-banner` above the screen, which pushed the whole panel; the measure saw it as removed and re-added. Now no control adds a banner: a preview write writes "Preview only. Changes are not sent anywhere." in place into the status line beside the control used (interview status line, scope refusal line, Install reason). The banner slot stays for real program refusals only. |
| Stability: native/docker changed the module row (path field added or removed) | The Native path field is now present in both modes; in docker mode it is disabled, empty, with the placeholder "No path needed in docker mode." So the mode switch changes the field in place. |
| Stability: the Legacy Coredaemon label changed width 459 to 467 px on "on" | The count "{a} / {b} selected" beside the bundle label now has a fixed width (`inline-size: 20ch`, the longest German text), so the label beside it keeps one width for every count. |
| Stability: "Configure components" added a block that pushed 111 elements | The component list (filter, group buttons, Select all / Deselect all, repository list) now opens as a modal dialog `#hs-lc-panel` (`<dialog>`, top layer) with its own heading, count and a "Done" button. Opening it changes nothing on the page; "Done" closes it and returns focus to "Configure components". |
| Stability: choosing a module in What to install removed a span in the first row and shifted 12 elements | The Full product row always shows a tag: "Installs" when chosen, "Not chosen" otherwise. The tag column has one width in every row and state (`18ch`, the longest German tag), so the name column beside it keeps its width. A new choice rewrites only the tags, the needs lines and the status slot inside the existing card (`renderScope`); the card, its rows and radios are not rebuilt. |
| Screen rebuilt on every action | Copy installation number now changes only the copy status line; a native/docker choice changes only that row's Native path field; a preview write changes only the status line of its own action. The whole screen is rebuilt only for stage changes and live program answers. |
| UX: the canvas showed the internal API path "/api/v1/modules" | Removed from the page. The hint now reads "Paste the saved module readback from the existing installation." The program reads the readback from `/api/v1/modules` (developer note, this document only). |
| UX: "Not evaluated yet" listed as kept but shown in no scene | New scene `?scene=not-evaluated`: no plan has run, the Prerequisites stage is open and shows "Not evaluated yet". |
| UX: product names the same on the German page | Every name is listed, exactly as shown, under Glossary: Admin Dashboard, HB filesystem, Legacy Coredaemon, HB — Legacy Coredaemon, User Management, System Sync. |
| Navigation: Legacy Coredaemon, Release security, What to install and the last section not reachable from the top screen; nothing below the first screen brings the top back | The page now ends with a real section `#hs-sec-end` with the heading "End of the Access & context page" and "Back to top" (to the section index `#hs-sections`). The section index on the first screen links to every section including "End of page". The earlier links did not count because each click wrote the preview banner and moved the target; with no banner, every link lands its target below the sticky header. |

**Second measurement (navigation and lint passed) and its fixes:**

- Stability: the tags in What to install were right-aligned in their fixed column, so a shorter or longer tag moved its left edge. Tags now start at the column's left edge (`text-align: start`), so only the text changes.
- Progress: Check again now shows the check in place in the slot's meter layer: a determinate bar with `role="progressbar"`, `aria-valuenow`, the phase "Checking dependencies" and a visible percentage, with `aria-busy` on the slot and the button disabled while it runs. The meter and the refusal row share one grid cell, so nothing moves. Under reduced motion the moving band stops; the bar and percentage stay.
- Compose: the screen-reader-only heading "What setup will do" inherited the browser h2 size (22.5 px). `.hs-sr` now sets the body type token.
- UX: the Messages row "Release security is off" has the recovery control "none"; it is a note and disables nothing, and the switch lives in the setup program.

**Scene list on the page:** `index.html` now names the scene list and the `scene` and `lang` URL keys in a comment in `<head>`, so the scenes are listed on the page as well as in `setup.js`.

**Added element ids:** `hs-sections`, `hs-sec-end`, `hs-end-h`, `hs-lc-dlg-h`. **Removed:** the in-panel `hs-lc__chev` chevron and `aria-expanded` on Configure components (it now opens a dialog, `aria-haspopup="dialog"`); the label "Hide components" is no longer used.

**Added language keys (EN / DE):**

| Key | English | German |
|---|---|---|
| endH | End of the Access & context page | Ende der Seite Zugang & Kontext |
| endLink | End of page | Seitenende |
| lcDlgH | Legacy Coredaemon components | Komponenten von Legacy Coredaemon |
| lcDone | Done | Fertig |
| tagNotChosen | Not chosen | Nicht gewählt |
| readbackHint (changed) | Paste the saved module readback from the existing installation. | Fügen Sie die gespeicherte Modul-Rückmeldung der bestehenden Installation ein. |

**Page CSS added:** `.hs-dialog`, `.hs-dialog__head`, `.hs-dialog__foot` (component dialog), `.hs-pageend`, `.hs-pageend__h` (last section). **Removed:** `.hs-mod__nopath`, `.hs-lc__chev` rules.

## Fix round 2

Fixes for the 20 points of the independent review of Fix round 1. The solo install, Release security, the section links, Back to top, the stable layout and the EN and DE text are kept.

| Point | Fix |
|---|---|
| vision q1: "End of the Access & context page" is a meta string | The last section is now "Next stages": one line "Setup continues with these stages. Open one to see its checks." and a button for each following stage (2 Prerequisites … 7 Admin setup) that opens it. Back to top stays in its head. The section index link reads "Next stages". |
| vision q4: docker-mode Native path placeholder runs into the field edge | The message is no longer a placeholder. The field is empty and disabled in docker mode, and the hint under it says "No path needed in docker mode." (full width, wraps). In native mode the same line says "Folder of the existing installation on this host."; the line changes its text in place, and two hidden copies of both texts in the same grid cell (`.hs-stack`) keep its size, so switching the mode changes nothing in size. |
| vision q5: scope tags and Release security values not on the other cards' edges | One trailing column `--hs-col-trail` for every card row with a trailing value: scope tags, Release security values, Legacy Coredaemon count and Configure components, module path field, next-stage buttons. Rows start at the card padding edge (the extra 4 px inset of scope rows and repository rows is removed). |
| vision q7: no current stage name under the stepper at phone width | The "Stage {n} of 7: {name}" line under the row now shows below 900 px. Its display rule was overridden by a later rule outside the media block; there is now one rule outside (hidden) placed before the one inside the media block (shown). |
| vision q9: stepper shows "Interview" in not-evaluated | Before the plan has run, every stage reads "Not evaluated", Access & context included, as the scene table says. |
| vision q10: package chip cut to "HummingBird_" at 375 px; placeholder cut at 1440 px | The Legacy Coredaemon bundle now gives the label the full row at phone width (count and Configure components go below it), so the package chip shows its full name. The placeholder is replaced by the hint (q4). |
| vision q11: disabled native/docker labels, disabled field text and the byline too faint or small | Disabled fields keep the body text colour (`--hs-fg`) on the muted surface; disabled native/docker options keep their normal colours (no opacity), only the cursor shows they are locked. The header byline keeps `--hs-text-xs` at every width (the 11 px phone size is removed). |
| vision q12: header connection status a coloured square only at 375 px | The status word stays visible at every width; at phone width it may wrap beside the brand. |
| vision q15: footer reason does not name the failed gate | The footer reason names the first stage that did not pass and its fix ("Install disabled: Singleton ownership did not pass. Another owner manages these services on this host. Stop or remove that owner, then run setup again in the setup program."), and the link "Go to Singleton ownership" beside it opens that stage. In `not-evaluated` it names Prerequisites, which is already open. |
| vision q16: raw "idle" and duplicated "readback_loaded" | The plan line shows "Not started" for an idle plan, and any unknown plan state reads "Unknown ({value})". The readback code chip beside Load is removed; the status line says the same in words. |
| code q1: column widths and byline size outside the system | `18ch`, `20ch`, `216px`, `minmax(10rem, 14rem)` and `11px` are gone. Columns use `--hs-col-trail` (from `--hs-12`, listed above as design-system debt); the byline uses `--hs-text-xs`. |
| code q2: refusal rebuilt as `.hs-note` | Release security's refusal uses the system Banner `.hs-banner[data-tone="refused"]` with `.hs-banner__body`. `.hs-note` is removed. |
| code q7: Services states need scenes by `?scene=` only; no invented package name | `?sample=` is removed. New scenes: `services-pending`, `connecting`, `program-down`, `program-lost`, `request-refused`, `request-unknown`, `not-reported`, `admin-open`, `no-key`, `legacy-components`, `legacy-no-package-name`. The `HummingBird_<build>.zip` fallback is removed. |
| code q8: template placeholder when the package name is missing | The bundle shows "Package name not reported yet" (`?scene=legacy-no-package-name`). |
| code q9: dead or duplicated CSS and script; `!important` | Removed: the overridden phone stage-name rule, the `.hs-sweep` component (replaced by the meter), the reduced-motion `!important` blocks (motion tokens go to 0 ms instead), `void NR`, `void open`, the unused `lcHide`, `noPath`, `readbackWord`, `whyNot`, `sweepAria`, `sweepText` strings, `.hs-stage-sum`, `.hs-dialog__head .hs-lc__sum`. `[hidden]` now wins by specificity (`:root [hidden]`), without `!important`. |
| code q10: rendered messages and values missing from this document | whyNot (now the gate reason), lost, keyMissing, refusedReq, noArrive, fatal, lcNone, the not-evaluated Passed badge and the plan line are in Messages and "Values the page renders". In `not-evaluated` nothing is observed, so no Passed badge is shown. |
| code q11: Services pending sweep and header connecting state without percentage | Both use the determinate meter with `role="progressbar"`, `aria-valuenow` and a visible percentage (see Progress). The header status shows "Connecting… {pct}". |
| code q12: Kept list incomplete | The list now has the stepper, every action, field, the filter with its six options, and each one appears in a scene (`legacy-components` opens the dialog). |
| code q14: footer reason has no Messages row or recovery control | Rows for every footer reason, each with its recovery control (mostly "Go to {stage}") and "blocks Install". |
| code q15: "idle" in the German scene | It reads "Nicht gestartet". Module and repository kinds are translated (Dienst, Nativ, Laufzeit) or listed in the Glossary (Web, Java, Python). |

**Added language keys (EN / DE):** whyGate, whyWait, whyNotRun, whyPending, whyConnecting, whyLost, whyKey, goTo, fix_prerequisites, fix_docker, fix_singleton, fix_release, fix_generic, planIdle, connAria, loadH, loadText, pendingAria, pendingLine, lcPkgNone, pathHintNative, pathHintDocker, endLead, kind_service, kind_web, kind_native, kind_runtime, kind_java, kind_python. **Changed:** whyNone, whyConn, refusedReq, endH, endLink. **Removed:** whyNot, noPath, readbackWord, lcHide, sweepAria, sweepText.

**Added element ids:** `hs-install-go` (footer link), `hs-load`, `hs-pending`, `hs-reconnect` (meters), `nph-{module}` (path hint; its text changes in place, two hidden copies of both texts keep its size). The Install reason `#hs-install-why` is now a `p` with `role="status"`.

**Shared stylesheet:** `setup.css` is also loaded by `device-activation/` and `multi-server-topology/`. The changes there keep their output: the default `.hs-install` and `.hs-install__why` rules are unchanged (the new footer layout is the `.hs-install--gate` modifier), `[hidden]` still hides every element, and reduced motion still stops their meter bands and transitions: they are timed by `--hs-fast` and `--hs-base` (device-activation's band by `--ds-meter-cycle: calc(var(--hs-base) * 6)`), which become 0 ms.

## Round 17: solo install and release security

- Cleaned up the stopped runs: the scene list and string tables kept; all render code written; `index.html` gained the ids `hs-sample-text` and `hs-foot-note`; the duplicate phone-width media block merged into the single `max-width: 599px` block; the round's classes moved above the responsive section so phone rules apply; unused `.hs-note` tone variants removed.
- Install footer now changes label, reason and primary style from the chosen scope and gates; clicking it sends the chosen scope.
- Copy fix: the dependency refusal no longer offers "Choose full product" (a full install from the same package cannot supply a missing module); its recovery is Check again after putting the package in the release folder.

## Self-critique

| Line | Result | Note |
|---|---|---|
| Breathing room | pass | Card padding and gaps from `--hs-*` tokens. |
| Hierarchy | pass | One primary per scene, listed above. |
| Alignment | pass | Scope rows and label/value rows on one grid. |
| Density | pass | Scope choice sits directly above the Install footer. |
| Clarity | pass | Each refusal names the module or release and its fix, with the control in the same card. |
| Consistency | pass | Existing badge, tag, statusline, card and button components only. |
| States and language | pass (measured) | 10 scenes by URL (incl. `not-evaluated`), EN and DE; progress has percentage. |
| Looks designed | pass | No eyebrows, gradients, glow or marketing words. |

**Measurement after Fix round 2 (third run of this round, all tools exit 0):** `index.html`: stability pass, 0 state changes move the layout (40 of 46 controls tried); navigation pass, 0 findings (long page 3062 px over a 900 px viewport); ux-checks pass, 0 findings over 12 scenes; progress pass and placement pass; lint pass at 1440, 768, 360 and 375 px; compose pass. The pages that share `setup.css`: `device-activation/index.html` stability pass (40 of 41 controls) and lint pass; `multi-server-topology/index.html` stability pass (40 of 51 controls) and lint pass. Fixes made between the runs: the native/docker path hint now changes its text in place (two hidden copies keep its size); the Next stages entries are links to the stage screen, not buttons that rebuild it; the scenes holding "Open setup page" and "Dismiss" moved into the first twelve; the refused-change row names "Dismiss" as its recovery control.

**Third measurement after Fix round 1 (all tools exit 0):** stability pass, 0 state changes move the layout (40 of 46 controls tried; the tool stops at 40); navigation pass, 0 findings (long page 2784 px over a 900 px viewport); ux-checks pass, 0 findings over 11 scenes (detail-scrolls-away and diff-aspect-missing do not apply); progress pass and placement pass, 0 findings; lint pass, 0 findings; compose pass, 0 findings.

## Not verified

- Six of the 46 controls were not tried by the stability tool (its limit is 40); on multi-server-topology 5 of 42.
- Scenes past the first twelve are not read by ux-checks or stability; the 12 checked by the headless render are listed under the Fix round 3 measurement.
- The page was measured in the preview only (built-in sample data); no live setup program answered, so the live Check again request, the blocking banner after a failed write and its resolution by Check again were not exercised against a program.
- No visual review by eye of Fix round 3 screenshots; the vision points were fixed from their text and checked by rendered measurements.
