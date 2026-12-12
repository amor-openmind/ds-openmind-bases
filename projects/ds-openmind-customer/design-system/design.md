# OPEN MIND Customer Materials — Design System

Real brand tokens (OPEN MIND / Hummingbird orange #F57600 + navy #142430; MDS AUTORIV blue #0090D4), Inter + JetBrains Mono, and print/PDF document components. `colors_and_type.css` holds the tokens; `preview/` and `pages/` are the Design System pane cards. Source of truth for OPEN MIND customer documents — introductions, requirement specs, hand-over sheets.

## Brand marks — `assets/`

Vendor and customer logos live in `assets/`, one file per organisation, named `<organisation>-logo.<ext>`. **Reference these when building a new document** rather than pasting a mark inline. Every reference is an explicit path, so the extension is documentation, not resolution — it states what the file actually is.

| file | organisation | bytes | artwork |
| --- | --- | --- | --- |
| `openmind-logo.svg` | OPEN MIND | 7,305 | vector |
| `hummingbird-logo.svg` | Hummingbird MES | 35,513 | vector |
| `autoriv-logo.svg` | MDS AUTORIV | 21,029 | vector |
| `awm-logo.svg` | AWM | 629 | vector |
| `gewo-logo.png` | GEWO Feinmechanik | 42,334 | **bitmap, 660×260** |

### Three things to know before you rely on these

**The existing pages do not reference `assets/` at all.** Every page in `pages/` and `preview/` embeds its marks inline as `data:image/svg+xml;base64`. Nothing loads these files, so **editing one changes no existing document.** They are the reuse source for *new* pages, not a shared source the current ones read from. Re-pointing the live customer documents at `assets/` is a separate change with its own review.

**The asset files are not byte-identical to the inlined copies.** Normalising away BOM, XML declaration, comments and whitespace, `openmind-logo.svg` and `awm-logo.svg` still differ from what the pages render — same `viewBox` and root attributes, so plausibly the same artwork exported differently. Treat them as equivalent in intent, not interchangeable byte-for-byte. Reconciliation belongs to whatever change eventually re-points the pages.

**GEWO Feinmechanik is a bitmap, and the `.png` extension is deliberate.** The mark is not vector artwork — a single 660×260 PNG of 42,334 bytes, against 629 for the genuinely vector AWM mark. At its native 660 px it is crisp to roughly 56 mm at 300 dpi and softens in print above that, so place it at or below native size. It is named `.png` because that is what it is: an `.svg` wrapping a bitmap would satisfy the naming pattern and misdescribe the contents.

> **⚠ An SVG carrying a `data:` URI cannot be stored in this project.** The same mark was first uploaded as `gewo-logo.svg` — a 56,714-byte wrapper holding the PNG in `<image xlink:href="data:image/png;base64,…">`. The upload was accepted and **stored at 219 bytes**: the `data:` URI stripped out, an empty `<image>` left behind, the XML declaration rewritten. The upload path parses and re-serialises SVG and removes `data:` attributes. **Only true vector artwork survives as `.svg` here**, so a self-contained bitmap-in-SVG asset is not an option. Sourcing a true vector GEWO mark is tracked separately — that is the only route to a GEWO asset that is genuinely an SVG.

## Colour contrast

`contrast-assessment.md` measures the brand tokens where they are used as **text**. Four runs fall below the WCAG AA 4.5 bar — orange eyebrows at 2.81, orange-600 pill labels at 2.77, blue callout labels on their own tint at 3.15, and the footer grey at 2.49 — and every one of them is small text, so the relaxed large-text bar does not rescue any of them.

It proposes one rule: **accent colours carry emphasis, structure and direction; they never carry a value the reader must act on.** The substitutions it lists use existing tokens only, so nothing is added to the palette. **Nothing has been changed** — read it before setting text in `--om-orange`, `--om-orange-600`, `--cust` or `--om-fg-faint`, and note that a token change reaches all seven customer documents at once.

---

## Color Palette

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| orange | Orange | `#F57600` | --om-orange |
| orange 600 | Orange 600 | `#EE7D00` | --om-orange-600 |
| orange 50 | Orange 50 | `#FFF3E6` | --om-orange-50 |
| navy | Navy | `#142430` | --om-navy |
| navy 2 | Navy 2 | `#1E3446` | --om-navy-2 |
| steel | Steel | `#485868` | --om-steel |
| slate | Slate | `#5B6F7C` | --om-slate |
| danger | Red | `#ED1941` | --om-red |
