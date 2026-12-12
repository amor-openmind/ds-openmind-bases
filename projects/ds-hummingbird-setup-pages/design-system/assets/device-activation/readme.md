# Device Activation & First Tenant Folder (`device-activation/`)

Design pages for the Hummingbird Setup App device-based activation and first-tenant onboarding flow, built on the **Hummingbird Setup Design System** (`user:hummingbird-setup-design-system`, project `ds-hummingbird-setup-design-system`).

## Structure

- `device-activation/index.html`: Setup App device activation and first-tenant screen replacing the retired setup password flow.
  - **1. Machine hardware hash:** Displays the locally calculated SHA-256 hardware hash with a Copy action and a direct link to **Hummingbird Device Seal** (`http://100.97.52.49:8088/?deviceHash=...`) for direct 30-day temporary secret generation (no mode-switching UI).
  - **2. Apply activation secret:** Accepts the signed 30-day temporary or permanent secret with an in-place `.hs-sweep` progress indicator and layout-stable status slots.
  - **3. First tenant and customer information:** Captures Tenant Name, Tenant Slug, Company Name, Contact Email, Country, and Notes, saving `first-tenant.json` to hydrate the Tenant section in Admin Dashboard and pulsing customer info + enabled modules/software to `hummingbird-device-seal`.
  - Supports URL-only scene inspection via `?scene=ready|temporary-active|hardware-changed|expired|permanent-active`.

## Lifecycle Alignment

1. Setup calculates the hardware hash and opens Hummingbird Device Seal to directly generate a **30-day temporary secret** (no mode-switching UI).
2. Setup captures the **First Tenant / Customer Info** (`first-tenant.json`) to pre-fill the Tenant section in Admin Dashboard, and both Setup and Admin Dashboard pulse customer info + enabled modules/software to `hummingbird-device-seal`.
3. Before day 30, a signed-in Device Seal administrator (username/password login) reviews the pulsed Tenant, Customer, and Enabled Modules context for that hardware signature, issues a **permanent activation secret**, and applies it in Admin Dashboard.
4. On any hardware change, the hardware hash changes and Device Seal issues a new **30-day temporary secret** until replaced with a permanent secret.
5. After 30 days (or on hardware mismatch), Admin Dashboard, User Management, BigDataConnector, and CoreDaemon v2 stop working until a valid secret is applied.
6. Future Hummingbird licensing will be covered by this same machine device-signing authority.
