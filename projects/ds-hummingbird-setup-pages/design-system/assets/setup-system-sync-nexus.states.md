# System Sync OM Nexus — Setup states and integration

## Placement and scope

Add the fragment below **inside** `deploymentModeCard()` in `setup.js`. Insert it after the Package source group **and** its optional Offline packages directory block, immediately before the `.hs-row-actions` containing `[data-action="run-checks"]`. The fragment is a section of `#hs-sec-deployment`, not a new card, stage, or navigation destination. Render it only for **Full product** scope. Do not mount it for a solo install. Suite installation mode and Package source remain separate, unchanged choices; “native” here describes where the OM Nexus registry is configured, not the suite installation mode.

Keep the rest of the Deployment markup, the original IDs, the Install action and all existing gates unchanged. Add no Save or Verify button to this section; Install remains the only primary action. The review is the Deployment excerpt at its desktop content width, not a replacement for the Setup screen. Its surrounding Deployment choices are fixed to Docker and online release source; its host and install actions are disabled because it has no connection to the setup program. It uses no product script, network request, filesystem access, storage, or installation. All paths below are synthetic; the `.invalid` address is displayed only as a contextual fixture.

## Exact integration markup

Copy the following block from `setup-system-sync-nexus.dc.html`, without its review shell or script. `data-copy` names the corresponding `STR` entry. If producing the HTML through `deploymentModeCard()`, emit the localized text at those same nodes with the existing escaping function. This is the unchecked initial state. Bind state using the attributes described below; never make duplicate copies of the input.

```html
<div class="hs-card__section nx-option" data-od-id="system-sync-nexus-option">
  <div class="nx-choice">
    <label class="hs-unsigned__confirm nx-touch" for="hs-nexus-opt-in" data-od-id="nexus-opt-in-label">
      <input type="checkbox" id="hs-nexus-opt-in" aria-describedby="hs-nexus-note" data-od-id="nexus-opt-in">
      <span data-copy="nxOptIn">Set up OM Nexus for System Sync</span>
    </label>
    <p class="nx-note" id="hs-nexus-note" data-copy="nxNote" data-od-id="nexus-note">If selected, Setup configures the native OM Nexus registry on this host. This does not verify that System Sync can safeguard its data.</p>
  </div>
  <div class="hs-stack">
    <div class="hs-field nx-slot-off" data-nx-view="off" data-on="true" data-od-id="nexus-off" aria-hidden="false">
      <p class="hs-statusline">
        <svg class="hs-icon" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"><circle cx="8" cy="8" r="6.5" stroke-dasharray="2 2"/></svg>
        <span data-copy="nxOff">Registry setup is off. No Hummingbird root folder is needed.</span>
      </p>
    </div>
    <div class="hs-field" data-nx-view="on" data-on="false" data-od-id="nexus-root-field" aria-hidden="true" inert>
      <label class="hs-label" for="hs-nexus-root" data-copy="nxRoot" data-od-id="nexus-root-label">Existing Hummingbird root folder</label>
      <input class="hs-input hs-input--mono nx-root-input nx-touch" id="hs-nexus-root" type="text" autocomplete="off" spellcheck="false" autocapitalize="none" dir="ltr" aria-describedby="hs-nexus-required" data-od-id="nexus-root" disabled>
      <div class="hs-stack nx-status" data-od-id="nexus-root-status">
        <p class="hs-statusline" id="hs-nexus-required" data-nx-message="required" data-on="true" aria-hidden="false">
          <span data-copy="nxRequired">Enter the absolute path to the folder on this host.</span>
        </p>
        <p class="hs-statusline" id="hs-nexus-unverified" data-nx-message="unverified" data-on="false" aria-hidden="true">
          <svg class="hs-icon" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"><circle cx="8" cy="8" r="6.5"/><path d="M8 7v4M8 4.5v1"/></svg>
          <span data-copy="nxUnverified">Folder not verified. Setup checks whether it exists on this host.</span>
        </p>
        <p class="hs-statusline" id="hs-nexus-invalid" data-tone="refused" data-nx-message="invalid" data-on="false" aria-hidden="true" data-od-id="nexus-root-error">
          <svg class="hs-icon" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M5 1.5h6l3.5 3.5v6L11 14.5H5L1.5 11V5zM5.5 5.5l5 5m0-5-5 5"/></svg>
          <span data-copy="nxInvalid">This path is not absolute. Enter the full path to the existing folder on this host.</span>
        </p>
      </div>
    </div>
  </div>
  <span class="hs-sr" id="hs-nexus-announcement" role="status" aria-atomic="true" data-od-id="nexus-announcement"></span>
</div>
```

**Style insertion:** Copy the `.nx-option`, `.nx-choice`, `.nx-touch`, `.nx-note`, three `.nx-root-input` rules, `.nx-status > .hs-statusline`, `.nx-slot-off`, `.nx-slot-off > .hs-statusline`, and `.nx-option` rule at `max-width: 899px` from the review page’s `style[data-nexus-setup]`. Do not copy `.nx-layout`, `.nx-heading` or `.nx-fixture-foot`; those belong only to the standalone review context. Use the existing `tokens.css` link followed by `setup.css`; do not add another theme or change shared rules.

## Results of actions (scenes)

There is one page and one markup tree. All four examples use the same Deployment choice and layout per width. The default is off; unknown scene keys fall back to off and unknown language keys to English. Width follows the viewport, not a URL flag.

| State | EN URL | DE URL | Result |
|---|---|---|---|
| Off (also the default without a query) | [English](setup-system-sync-nexus.dc.html?scene=off&lang=en) | [Deutsch](setup-system-sync-nexus.dc.html?scene=off&lang=de) | Unchecked; off message visible. No field or registry option can be submitted. |
| Enabled, Windows path | [English](setup-system-sync-nexus.dc.html?scene=enabled-windows&lang=en) | [Deutsch](setup-system-sync-nexus.dc.html?scene=enabled-windows&lang=de) | Checked; `C:\Hummingbird` entered, not verified. |
| Enabled, macOS path | [English](setup-system-sync-nexus.dc.html?scene=enabled-macos&lang=en) | [Deutsch](setup-system-sync-nexus.dc.html?scene=enabled-macos&lang=de) | Checked; `/opt/hummingbird` entered, not verified. |
| Invalid path | [English](setup-system-sync-nexus.dc.html?scene=invalid&lang=en) | [Deutsch](setup-system-sync-nexus.dc.html?scene=invalid&lang=de) | Checked; relative `hummingbird` retained; in-field remedy and `aria-invalid="true"`. |

**Interaction:** Space or a tap on the opt-in toggles it. Focus stays on the checkbox, and Tab enters the field when on. On first opt-in the field is empty, enabled and required. Turning off clears the value and error, disables the input, makes its container inert and hides it visually and from assistive technology. Checked state is explicit, never inferred from a path or suite mode. When enabled, typing changes the visible message in place: empty → instruction, relative → error, plausible absolute shape → not verified. The field’s `aria-describedby` points to the one visible message. No success badge or eligibility claim appears after typing. Only transitions between message states update the mounted polite announcer, so each keystroke is not announced. The existing focus ring takes precedence over the invalid border while the field is focused; the error text and icon remain visible.

**Product binding boundary:** With the option off or out of scope, omit the registry option entirely, not an empty string, path or request. With the option on, give the existing setup owner the explicitly entered path for validation on the selected host OS. A missing, relative, or host-rejected folder must not dispatch registry setup; keep the draft, direct focus to the field when Install is invoked, and let the operator edit it or turn off the option. The preview checks shape only: drive-absolute for Windows (`C:\…` or `C:/…`) and single-leading-slash absolute for macOS (`/…`). Drive-relative paths and remote/UNC paths are not examples of a local root. The host owns folder existence, type, access and suitability as the existing Hummingbird root. Do not create a folder, configure a registry during editing, infer the host OS from the browser, or infer custody readiness from configuration or folder validation. No product API or persistence format is specified by this design.

## New copy

| Key | English | German | Where used |
|---|---|---|---|
| `nxOptIn` | Set up OM Nexus for System Sync | OM Nexus für System Sync einrichten | Checkbox label. |
| `nxNote` | If selected, Setup configures the native OM Nexus registry on this host. This does not verify that System Sync can safeguard its data. | Wenn Sie diese Option wählen, richtet Setup die native OM Nexus-Registry auf diesem Host ein. Dabei wird nicht geprüft, ob System Sync seine Daten sicher verwahren kann. | Checkbox description. |
| `nxRoot` | Existing Hummingbird root folder | Vorhandener Hummingbird-Stammordner | Enabled path label. |

## Messages

| Key | English | German | Severity | Recovery control |
|---|---|---|---|---|
| `nxOff` | Registry setup is off. No Hummingbird root folder is needed. | Die Registry wird nicht eingerichtet. Ein Hummingbird-Stammordner ist nicht erforderlich. | Information; no registry setup requested | Set up OM Nexus for System Sync / OM Nexus für System Sync einrichten |
| `nxRequired` | Enter the absolute path to the folder on this host. | Geben Sie den absoluten Pfad zum Ordner auf diesem Host ein. | Required when opted in | Existing Hummingbird root folder / Vorhandener Hummingbird-Stammordner |
| `nxUnverified` | Folder not verified. Setup checks whether it exists on this host. | Ordner nicht geprüft. Setup prüft, ob er auf diesem Host vorhanden ist. | Information; no successful check claimed | None; Setup owns verification |
| `nxInvalid` | This path is not absolute. Enter the full path to the existing folder on this host. | Dieser Pfad ist nicht absolut. Geben Sie den vollständigen Pfad zum vorhandenen Ordner auf diesem Host ein. | Field error; blocks requested registry setup | Existing Hummingbird root folder / Vorhandener Hummingbird-Stammordner |
| `whyConn` (inherited review context) | Install disabled: not connected to the setup program. | Installieren gesperrt: Nicht mit dem Setup-Programm verbunden. | Install unavailable in the disconnected view | None in the review |

## Layout and accessibility

The fragment reuses `hs-card__section`, `hs-unsigned__confirm`, `hs-stack`, `hs-field`, `hs-label`, `hs-input`, `hs-input--mono`, `hs-statusline`, `hs-icon` and `hs-sr`. The card, brand, badges, package choices, and footer use the existing Setup components. Logos are the project’s light and dark brand marks, with intrinsic dimensions and no new assets. The two groups align to the card content edges. At 900 px and wider the opt-in and folder slot share a row; at 899 px and below they stack in DOM order. Use 1440 and 375 px as review widths; system phone padding begins below 600 px. A long typed path remains editable in its native single-line input; it never expands the grid. The two supplied fixture paths fit the phone field.

The shared `.hs-stack` overlays the off message and enabled field, and a second `.hs-stack` reserves only the longest localized field message at the current width. State switches change visibility and text semantics, not the measured slot’s contents or footprint. The off message occupies the same slot instead of drawing a disabled or empty field. The `role="status"` announcer is visually hidden and positioned inside `.nx-option`. No motion or timed status is needed. No state signals permission, verified existence, or data custody readiness by colour alone.

### Page CSS the system lacks

| Class / rule | Purpose and system primitive |
|---|---|
| `.nx-option` | Two shrinkable equal grid tracks in `hs-card__section`, with `--hs-4` and `--hs-6` gaps; containing block for the shared visually hidden announcer. The same tracks become one at Setup’s existing `899px` media threshold. CSS custom properties cannot express a media threshold here. |
| `.nx-choice` | Lets the checkbox and its description wrap within their track. |
| `.nx-touch` | Applies existing `--hs-hit-touch` to the opt-in label, path input and standalone Install target. |
| `.nx-note` | Applies the Setup muted colour and small type to a wrapped checkbox description. |
| `.nx-root-input` | Uses `--hs-muted` for a visible field boundary and `--hs-fg` on hover. Uses `--st-refused-fg` for invalid at rest; does not obscure the system focus ring. |
| `.nx-status > .hs-statusline` | Removes the margin for status lines already inside the field’s gap; avoids orphans with `text-wrap: pretty`. |
| `.nx-slot-off` and its `.hs-statusline` | Positions actual off content in the reserved slot with no field chrome and no added status margin. |
| `.nx-layout` and `.nx-fixture-foot` | Standalone excerpt only: centre the card and footer at the installer’s main-column measure (`--hs-page-max` less `--hs-rail-w` and `--hs-8`). Footer uses the kit’s flexible row; Install keeps its intrinsic width. |
| `.nx-heading` | Standalone excerpt only: lets the German heading fit next to the badge if a compound word exceeds its column. |

## Glossary

- `Hummingbird Setup`, `Hummingbird`, `OM Nexus`, `System Sync`, `OPEN MIND`, `Admin Dashboard`, `User Management`, `BDC`, `CoreDaemon v2`, `Legacy Coredaemon` and `Docker` are unchanged product or technology names.
- `C:\Hummingbird`, `/opt/hummingbird`, `hummingbird` and `https://svn.example.invalid/hb-delivery` are fixture values, not translated or used as live defaults.

## Self-check

| Question | Design response |
|---|---|
| Can the action scope be misread? | The opt-in explicitly names System Sync, describes native registry configuration on this host, and separates it from safeguarding data. |
| Can a sample look like a check result? | Both absolute examples say `Folder not verified`; the relative example is retained and has an inline remedy. |
| Does turning it off leave an action behind? | The slot shows information only; the cleared field is disabled, inert and excluded from the accessibility tree. |
| Does the addition require other visual edits? | The insertion is one optional section in the existing Deployment card. All other markup, shared CSS, scripts and installation logic stay outside the change. |

**Verification:** Inspected the English off scene at desktop width. Executed the scene and interaction script for all eight language/scene combinations with a DOM test double, including opt-in, relative-path error, absolute-path correction and opt-out. Checked the exact fragment, both linked stylesheets, both logo files, DOM IDs and ARIA references. Calculated contrast on the light and dark card surfaces: body ≥15.05:1, muted text ≥5.24:1, error ≥6.47:1 and focus indicator ≥5.02:1. Reviewed phone reflow and state-slot sizing in source; actual phone pixels, the other desktop scenes and assistive-technology output were not measured.
