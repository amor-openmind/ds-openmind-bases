# fishja Design System

Design system for **fishja** — a multilingual study platform for adults preparing for the Bavarian fishing licence exam (LfL Bayern *Fischerprüfung*). Domain: **fishja.de** (prod), **fishja.suruf.com** (staging).

Editorial exam-prep ethos — confident typography, restrained color, never gamey. Serves 5 languages: German (canonical), English, Farsi, Arabic, Russian.

---

## Sources

No codebase or Figma was attached. This system was built entirely from the written brief and the 5 uploaded logo SVGs:

- `uploads/source.svg` — brand sheet with do/don't grid
- `uploads/lockup-light.svg`, `lockup-dark.svg`, `icon-teal-on-paper.svg`, `wordmark.svg`

Referenced but **not accessible** from this project:
- Logo SVGs at `/design/generated/logo/2026-04-18T102600Z/marks/` in the `fishja-learning` repo

If/when you import the codebase, revisit the UI kit — it's currently a best-effort recreation from the written spec only.

---

## Index

**Foundations**
- `colors_and_type.css` — CSS variables, type scale, semantic element styles, dark/light themes
- `components.css` — buttons, fields, cards, badges, alerts, menus

**Assets**
- `assets/logo/` — lockups (light/dark), icon variants (teal-on-paper, paper-on-teal, charcoal mono), favicon, wordmark, source sheet

**Previews (Design System tab)**
- `preview/colors-*.html`, `type-*.html`, `spacing-*.html`, `comp-*.html`, `brand-*.html`

**UI kits**
- `ui_kits/web/` — clickable recreation: landing, sign-in, quiz practice, quiz review, chat assistant

**Skill**
- `SKILL.md` — cross-compatible with Claude Code Agent Skills

---

## CONTENT FUNDAMENTALS

**Voice.** Modern editorial exam prep. Peers: BBC News, NYT Cooking, Linear. Absolutely **not** Duolingo, not outdoorsy-cabin-fishing-club.

**Pronouns (de).** Always *Sie* (formal). Never *du* in user-facing copy. In (en), use *you* — but keep the register neutral-formal: "Enter your email address," not "Let's get you signed in!"

**Casing.** Sentence case for headings, buttons, menu items. No ALL CAPS except for our micro-label eyebrows (12 px, 0.04 em tracking) — those are uppercase because they're UI chrome, not copy.

**Tone.** Confident, quiet, respectful of the reader's time. Short sentences. No hype adjectives. No exclamation marks. No second-person commands unless they're true imperatives ("Enter email address," "Start practice test").

**Domain language.** Use real exam vocabulary in (de): *Fischerprüfung, Schonzeit, Fangmeldung, Cypriniden, Salmoniden, § 11 Abs. 2 AVFiG*. Never translate these terms away; adult learners need to recognise them on exam day.

**Forbidden jargon (user-facing).** `config`, `endpoint`, `API`, `token`, `sync`, `cache`, `payload`, `server`, `latency`. Admin-only surfaces may use them.

**Error copy.** Action-oriented, no raw HTTP codes. "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut" — not "Error 503." Tell the user what to do next.

**Emoji.** Never in UI chrome. Never in button labels, headings, navigation, state badges.

**Examples in the wild**
- ✅ "Die Fischerprüfung, ruhig und gründlich vorbereitet."
- ✅ "Wir senden einen Anmeldelink an diese Adresse."
- ✅ "Sie haben bestanden. Die Prüfung gilt als bestanden ab 45 korrekten Antworten."
- ❌ "Ready to crush the Fischerprüfung? 🎣 Let's goooo!"
- ❌ "Amazing! You're on fire! Keep your streak alive!"

---

## VISUAL FOUNDATIONS

**Palette.**
- Neutrals: paper `#F6F2EC`, charcoal `#0F1216`. Derived tones (paper-2/3, canvas-2/3/4, ink-60/40, paper-60/40) are all OKLCH blends of those two — no new hues.
- Accent (Bavarian alpine lake teal): deep `#12434C`, primary `#1F6E78`, highlight `#8FC2C7`. On charcoal, *highlight* is readable; on paper, *primary* is readable. Never introduce a second hue family.
- Semantic: success `#2F7A4C`, warning `#B5791A`, danger `#B43A2F`. Reserved for state — never decorative.

**Canvas.** Dark (`#0F1216` charcoal) is the default. Light (`#F6F2EC` paper) is an opt-in swap via `[data-theme="light"]`. Do not mix mid-page.

**Type.**
- **Display / body**: BBC Reith Sans 400 + 700 for de/en/ru. **⚠ SUBSTITUTED** with Inter Tight via Google Fonts — BBC Reith is proprietary. **Please supply the real Reith Sans woff2 files and I'll swap.**
- **Arabic script (fa/ar)**: BBC Reith Qalam 400 + 700 → **⚠ SUBSTITUTED** with Noto Naskh Arabic.
- **Mono**: JetBrains Mono 400 + 500 (free; not substituted). Used **only** for legal-code / §-citations / tabular numerals. Never body, never UI labels except the tiny `lang-chip`.

**Type scale.** Fluid on display/h1, fixed below. Headings are tight (`line-height: 1.04–1.2`, `letter-spacing: -0.01em to -0.02em`). Body is generous (`1.6`). Editorial hierarchy — **type does the hierarchy, color is reserved for primary action and state.**

**Backgrounds.** Flat charcoal / flat paper. **No** gradients. **No** hero photography (for now). **No** hand-drawn illustrations. **No** repeating patterns or textures. The ripple glyph in the logo is the only decorative mark allowed.

**Animation.** Restrained. `--dur-fast: 120ms`, `--dur-base: 200ms`, `--dur-slow: 320ms` with `cubic-bezier(.2, .7, .2, 1)` — firm, non-bouncy. Transitions on color, border, background only. No springs, no bounces, no entrance animations on content.

**Hover states.** Background shifts to `var(--bg-raised)` or `color-mix(--fg 6%, transparent)`. Never color-shift the accent on hover — darken it slightly (`color-mix(--accent 88%, --charcoal)`).

**Press/active.** Minor background darken; **no transform: scale**, **no shrink**. Buttons feel like paper, not gel.

**Focus.** 2 px outline in `--focus-ring` (teal highlight on dark, teal primary on light), 2 px offset. Always visible via `:focus-visible`.

**Borders.** 1 px everywhere. Hairlines (`--hairline`) are subtle; dividers (`--divider`) are a tone deeper. 2 px is reserved for focus rings.

**Shadows.** **None.** Drop shadows, inner shadows, 3D, bevels all forbidden. Elevation is done with surface tone: `--bg-sunken → --bg → --bg-raised` plus hairlines.

**Radii.** 2 / 4 / 8 / 12 / pill. Buttons and inputs = 4. Cards = 8. Sheets = 12. Pills only for on/off toggles — never for buttons.

**Cards.** `1px solid var(--hairline)`, `border-radius: 8px`, padding `24px`, background `var(--bg-raised)`. **Never** a rounded card with a colored left-border accent — that's a slop tropes we avoid.

**Transparency / blur.** Only used for `color-mix(--fg 6%, transparent)` hover veils. No `backdrop-filter: blur`. No frosted glass. No translucent nav.

**Imagery (future).** If/when added, should be cool-leaning, matte, no grain, no lens flares. Subjects: lakes, exam halls, desks. Never: smiling-family-outdoors-with-rod stock.

**Corner radii on imagery.** Same as cards: 8 px on medium, 12 px on large. Never pill-shape photos.

**Layout.** Max widths: prose `68ch`, app `1200px`, wide `1440px`. All spacing logical (`padding-inline`, `margin-block-end`) for RTL safety. Tap targets ≥ 44×44 px. One primary action per screen. Full-screen sheets on mobile — no modal mazes.

**i18n space budget.** Reserve +25–50% text width for fa/ar/ru. Headings `max-inline-size` in `ch`, not `px`. Buttons use `padding-inline` that breathes.

---

## ICONOGRAPHY

**Current state: no icon system yet.** The brief doesn't specify one and no icon set was attached. The UI kit is built to work without icons — the brand is editorial, and editorial systems generally prefer type-driven hierarchy over icon noise.

**Recommendation (flagged for review):** When we need icons, adopt **[Lucide](https://lucide.dev)** — 1.5 px stroke, rounded line-caps, humanist, geometrically quiet. Its visual weight matches Inter Tight well and won't pull the eye away from headings. Use via CDN:

```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="check"></i>
```

**Rules when we do add icons:**
- Stroke only, 1.5 px — never filled. Fills compete with the accent.
- Color: `var(--fg-2)` by default; `var(--accent)` only when the icon represents the primary action.
- Size: 20 px inline with 16 px text; 24 px standalone. Never > 32 px in UI chrome.
- Never use an icon *and* a redundant label when the label alone is unambiguous.

**Emoji.** Never in UI chrome (menus, buttons, badges, headings, progress states). Emoji are allowed only in user-authored content (e.g. a note the user writes to themselves).

**Unicode as icon.** Acceptable sparingly: `▾` for dropdown affordance, `×` for dismiss, `✓` for check, `·` as separator. These read as typography, not decoration.

**Logo usage.**
- `lockup-light.svg` on paper, `lockup-dark.svg` on charcoal
- `icon-teal-on-paper.svg` for favicons & app icons on light backgrounds
- `icon-paper-on-teal.svg` for app icons on teal
- `icon-charcoal.svg` for monochrome print/black-on-white contexts
- Minimum clear space around the lockup = the diameter of the teal disc
- Minimum scale: 24 px disc (icon alone), 20 px wordmark cap-height
- **Never** re-color the disc, add shadows, distort, or use the ripple glyph outside the disc.

---

## Known caveats

- **Fonts are substituted.** BBC Reith Sans + Reith Qalam are proprietary to the BBC and can't be used without a licence. I'm using Inter Tight and Noto Naskh Arabic as the closest free equivalents. Please supply licensed Reith files and I'll swap the `@font-face` block.
- **No codebase was attached.** The web UI kit is a best-effort from the written brief. If you point me at the `fishja-learning` repo I'll verify component fidelity.
- **No icon system adopted yet** — Lucide is recommended but not wired up. Say the word and I'll add it.
- **Admin cache-invalidation screen** was in the priority list but depends on the real admin IA. Deferred until we have the codebase.

---

## Color Palette

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| background | Paper | `#F6F2EC` | --paper |
| charcoal | Charcoal | `#0F1216` | --charcoal |
| background | Paper 2 | `#EDE7DE` | --paper-2 |
| background | Paper 3 | `#DCD3C5` | --paper-3 |
| 60 | 60 | `#4A4E54` | --ink-60 |
| 40 | 40 | `#7B7E83` | --ink-40 |
| background | Canvas 2 | `#171A1F` | --canvas-2 |
| background | Canvas 3 | `#20242A` | --canvas-3 |
| background | Canvas 4 | `#2C3038` | --canvas-4 |
| background | Paper 60 | `#B8B4AE` | --paper-60 |
| background | Paper 40 | `#8A8682` | --paper-40 |
| accent | Primary | `#1F6E78` | --teal-primary |
| deep | Deep | `#12434C` | --teal-deep |
| accent | Highlight | `#8FC2C7` | --teal-highlight |
| success | Success | `#2F7A4C` | --success |
| warning | Warning | `#B5791A` | --warning |
| danger | Danger | `#B43A2F` | --danger |
| sunken | Sunken | `#0B0E11` | --bg-sunken |

## Typography

- **Body:** Inter Tight — fallbacks: BBC Reith Sans, system-ui, -apple-system
- **Mono:** JetBrains Mono — fallbacks: ui-monospace, Menlo, Consolas
