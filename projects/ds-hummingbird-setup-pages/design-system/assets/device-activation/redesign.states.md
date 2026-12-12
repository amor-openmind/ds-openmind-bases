# Hummingbird Device Seal — Activation Console Redesign (`device-activation/redesign.states.md`)

This document records the architectural directions considered, the chosen structure, the rationale for resolving all reported issues in the live legacy console, and the scene definitions for `redesign.dc.html`.

## Directions Considered

1. **Structured Industrial Workbench with Compact Package Matrix (Chosen)**
   - **Layout idea:** Asymmetric two-column workbench for activation cards and tenant context, followed by a dedicated, streamlined multi-package release matrix for Hummingbird Update downloads.
   - **What the user sees first:** The hardware fingerprint verification, direct 30-day issuance, and live pulsed tenant context.
   - **Why it wins:** Eliminates the 64-character wall-of-text bloat and vertical scrolling sprawl. The package downloads are presented in a clean tabular grid with inline SHA-256 chip copy actions and OS platform badges, ensuring high information density and zero header clipping.

2. **Sequential Multi-Card Flow**
   - **Layout idea:** Linear vertical sequence of step cards.
   - **Why not chosen:** Pushes the download section far below the fold and separates context from administrative issuance.

3. **Tabbed Navigation Console**
   - **Layout idea:** Segmented tabs for Temporary, Permanent, Context, and Downloads.
   - **Why not chosen:** Conceals critical pulsed context and package availability behind tab switches when operators need immediate visibility into deployment prerequisites.

## Kept from the Current Screen
- `Hardware fingerprint (SHA-256)`
- `Copy hash`
- `Direct 30-day temporary secret`
- `Issue 30-day temporary secret`
- `Permanent secret issuance & recreation`
- `Sign in as administrator`
- `Recreate permanent secret`
- `Tenant & Customer Context`
- `Customer`
- `Tenant slug`
- `Hardware changes`
- `Enabled modules`
- `Refresh context`
- `Hummingbird Update Downloads`
- `Windows x64`
- `macOS Apple Silicon (arm64)`
- `macOS Intel (x64)`
- `Download package`

## Scenes (`?scene=`)
- `default`: Default initial state with verified hardware fingerprint and direct 30-day issuance ready.
- `temporary-issued`: 30-day temporary secret generated and displayed with inline status feedback.
- `admin-signed-in`: Administrator authenticated, unlocking permanent secret issuance as the single primary action.
- `permanent-issued`: Permanent activation secret generated and displayed, with primary action switching to `Recreate permanent secret` (clicking recreates the secret and updates the inline `role="status"` message).
- `hardware-changed`: Hardware signature change detected (`1 change`), prompting re-activation with warning banner and unlocked permanent issuance.
- `loading`: Active signing/issuance progress indicator (`role="progressbar"` at 60%, animated via CSS `@keyframes` and static under `prefers-reduced-motion: reduce`) with disabled `Issuing…` button.
- `error`: Signing service unreachable / connection refusal state, blocking both secret-issuance buttons and presenting recovery guidance with an in-view `Retry connection` button.

## Problems and severities
| State / Notice | Severity | Disabled controls | Recovery control |
| --- | --- | --- | --- |
| `error` (`Signing service unreachable`) | Blocking error | `Issue 30-day temporary secret`, `Issue permanent secret` / `Recreate permanent secret` | `Retry connection` (in-view banner button restores issuance once reachability returns) |
| `hardware-changed` (`Hardware signature changed`) | Warning / note | None | `Issue permanent secret` / `Recreate permanent secret` after reviewing tenant context |
| Unsigned release warning (`Version 0.3.0 is not code-signed`) | Note | None | `Copy` SHA-256 checksum for the target package and verify before execution |

## Page CSS the system lacks
All colours, spacing, typography, weights, radii, shadows, and borders come from `../tokens.css` and `../setup.css`. Page-scoped CSS in `redesign.dc.html` covers only layout and presentation primitives not shipped in `setup.css`:
- `.redesign-header`, `.redesign-brand*`, `.redesign-header-meta`: Sticky console header with single `<h1>` brand heading, light/dark `.hs-brand__mark` swap, and unclipped status badge.
- `.redesign-jump`, `.redesign-page-foot`: In-page section links (`On this page:`) and `Back to top` footer navigation.
- `.redesign-workbench`, `.redesign-main-col`, `.redesign-context-col`: Two-column asymmetric workbench grid (`1.35fr` / `0.95fr`, collapsing to `1fr` at `<=1023px`).
- `.redesign-card`, `.redesign-card__head`, `.redesign-card__foot`, `.redesign-field-head`, `.redesign-form-*`, `.redesign-session-bar`: Flex stack spacing and responsive field/footer wrappers inside `.hs-card`.
- `.redesign-stack`, `.redesign-stack__reserve`, `.redesign-card-stack`, `.redesign-btn-stack`, `.redesign-banner-slot`, `.redesign-banner-actions`: Single-cell CSS grid stacks reserving consistent width and height across all 7 scenes for the top status banner (including progress bar and error `Retry connection` slot), secret boxes, inline status lines, primary action buttons, and Card 2 signed-out/signed-in views so switching scenes shifts nothing at 1440, 1022, 899, or 375 px.
- `.ds-hash-row`, `.ds-hash-value`, `.ds-secret-value`, `.ds-secret-placeholder`: Monospace fingerprint/secret containers with sans-serif empty placeholders.
- `.redesign-ctx-list`, `.redesign-ctx-row`, `.redesign-subhead`, `.redesign-tags`: Key-value tenant context rows and module tag wrap.
- `.redesign-inline-status`, `.redesign-progress*`: Non-blocking inline `role="status"` feedback lines and animated determinate signing progress bar (`@keyframes redesign-progress-pulse`, paused under `prefers-reduced-motion: reduce`).
- `.redesign-downloads*`, `.redesign-pkg-grid`, `.redesign-pkg-row`, `.redesign-pkg-sum`, `.redesign-btn-compact`: Release metadata strip and package matrix with `var(--hs-4)` (16 px) row gaps, `var(--hs-3)` (12 px) checksum box padding, and an abbreviated 12-character SHA-256 display (`5e2a7c90d14b…`) with the full 64-character hash in `title` and clipboard copy (`min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis`) so 360 px and 1440 px viewports have zero horizontal overflow and zero text-touches-edge findings.

## Self-critique and verification
| Check | Status | Notes |
| --- | --- | --- |
| No on-canvas scene switcher | Fixed | Removed `.scene-switcher` and `#scene-select`; scenes are selected strictly via `?scene=...`. |
| Progress checks (3 findings) | Fixed | Renamed default scene from `ready` to `default`; animated `?scene=loading` `role="progressbar"` (60%) via CSS `@keyframes` with `prefers-reduced-motion: reduce`; `Recreate permanent secret` updates both the displayed secret and the inline `role="status"` line. |
| Layout stability across all 7 scenes | Fixed | Top status banner, `#temp-secret-box`, `#temp-status`, `#perm-secret-box`, `#perm-status`, `#ctx-status`, and Card 2 signed-out/signed-in panels reserve their tallest height via CSS grid stacks so zero elements shift across scenes at 1440, 1022, 899, and 375 px. |
| UX parity (`Kept from the Current Screen`) | Fixed | Listed exact verbatim rendered UI labels, headings, and controls one per bullet in backticks. |
| 360 px overflow, padding, gaps, alerts | Passed | `lint.mjs` passes with 0 findings at 1440, 768, and 360 px; zero `window.alert()` calls. |

