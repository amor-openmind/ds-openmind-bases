# Contrast assessment — brand tokens used as document text

Measured 2026-08-11 against the nine pages in this project. Ratios are WCAG 2.1 relative-luminance, re-derived here rather than quoted. Counts come from computed styles in a rendered page, counting only elements that carry their own text — not source-text matches.

**Nothing in this document has been changed. This is a proposal.**

## The four runs

| run | foreground on background | ratio | bar that applies | verdict |
| --- | --- | ---: | --- | --- |
| section eyebrows | `--om-orange` #F57600 on white | **2.81** | 4.5 | fails |
| pill labels, callout labels | `--om-orange-600` #EE7D00 on white | **2.77** | 4.5 | fails |
| customer callout labels | `--cust` #0090D4 on `--om-info-bg` #E6F4FB | **3.15** | 4.5 | fails |
| footer strip | `--om-fg-faint` #9AA6AF on white | **2.49** | 4.5 | fails |

**The relaxed 3.0 large-text bar does not apply to any of them.** Every run of these four colours in this project sits between **10.5px and 18px**. The largest are the `.flow` arrows at 18px/800 — still below the 18.66px bold threshold, so the bar is 4.5 throughout. Large text is not the issue here; small text is.

## What is brand-fixed, and what is only a habit

**Brand-fixed:** the colour values themselves. #F57600, #142430 and #0090D4 are the identity and are not up for negotiation.

**A component decision, changeable without touching the brand:** using those values *as the colour of text*. Brand orange as a rule, bullet, arrow fill, eyebrow underline, or as a background with dark text on it keeps the brand fully present and passes comfortably. Only the choice to paint 10.5px letterforms with it fails.

There is no orange that both reads as brand orange and passes 4.5 on white — the curve runs #F57600 2.81, #D96A00 3.49, #C55F00 4.19, #B45309 5.02, so compliance arrives only once the hue has become a brown. That is the real finding: **the fix is not a darker orange, it is a different job for orange.**

## Proposed rule — accents and values

> **Brand orange and customer blue are accent colours. They may carry emphasis, structure and direction — rules, bullets, arrows, underlines, backgrounds, icons.**
>
> **They must not carry a value the reader has to act on**: a count, an identifier, a status, a quantity, a date, a required-or-not decision. Those take `--om-fg` or `--om-navy` on a light background, with the accent colour supplied by a rule, a background tint, or an icon beside the value.

This is the rule that would have caught every one of the four runs, and it needs no new token.

### Substitutions available in the system today

| instead of | use | on white |
| --- | --- | --- |
| `--om-orange-600` #EE7D00 (2.77) for pill and callout labels | `--om-warning` #B45309 | **5.02** |
| `--om-fg-faint` #9AA6AF (2.49) for the footer strip | `--om-fg-subtle` #6B7883 | **4.53** |
| a numeral in any accent colour | `--om-navy` #142430 | **15.85** |
| `--cust` #0090D4 on `--om-info-bg` (3.15) | keep the tint as background, set the label in `--om-fg-muted` #45535F | **7.91** |

Every one of these is an existing token. No addition to the palette is required.

## Blast radius

How many text-bearing elements would a change to each token alter:

| page | orange | orange-600 | blue | grey |
| --- | ---: | ---: | ---: | ---: |
| `pages/gewo-introduction.html` | 15 | 1 | 2 | 4 |
| `pages/gewo-requirements.html` | 12 | 13 | 3 | 12 |
| `pages/mds-introduction.html` | 15 | 1 | 2 | 4 |
| `pages/mds-requirements.html` | 12 | 13 | 3 | 12 |
| `pages/awm-data-model-guide.html` | 28 | 4 | 0 | 24 |
| `pages/awm-leitfaden-datenmodell.html` | 28 | 4 | 0 | 24 |
| `pages/awm-mirror-report.html` | 10 | 1 | 6 | 12 |
| `preview/components.html` | 8 | 2 | 3 | 2 |
| `preview/foundations.html` | 1 | 0 | 0 | 0 |
| **total elements** | **129** | **39** | **19** | **94** |
| **customer documents affected** | **7 of 7** | **7 of 7** | **5 of 7** | **7 of 7** |

**A token change is not a local edit.** It reaches every customer document in this project at once — all seven for three of the four tokens. That is an argument for changing the *rule* first and migrating documents deliberately, not for editing a token value tonight.

## The case that prompted this, and where it actually lives

The instance that motivated the review was described as a decision-critical numeral rendered at 26px in `--om-orange-600`. **It is not in this project.** The largest orange-600 text here is 10.5px, and no element of any of the four colours reaches 20px on any of the nine pages. That numeral belongs to a document in another project that consumes these tokens — which is precisely why the rule belongs here rather than in that document.

**The equivalent case in this project is the `.pill req` label — the word “Required” — set in `--om-orange-600` at 10.5px/700, 11 instances on the GEWO requirements page alone.** That is a value the reader must act on, at **2.77**, and it is the strongest argument for the rule above.
