# Herdr Agents Design System

The visual system for **Herdr Agents**, the Claude Code supervisor (herdr pane `wH:p1`) that watches a fleet of Pi and Claude agent panes, asks Jev at each decision, and reports with "Report context" blocks. Its first consumer is the **Herdr Agents Console** portal, a read-only dashboard of that chat.

**Direction:** a sibling of the Pi Fleet TUI (`Pi Session TUI — Design System`).
- Warm-neutral ink on near-black, with one cool accent (`--ha-acc`).
- Terminal status glyphs, and a mono-forward type stack.
- Dark is the default. Light comes from `prefers-color-scheme`, or force it with `<html data-theme="light|dark">`.

## Files
| File | What |
|---|---|
| `tokens.css` | Every custom property: color (core + semantic), type scale, spacing, radius, gutter. |
| `components.css` | All `ha-*` component classes. Requires `tokens.css`. |
| `preview/*.html` | One card per token group or component, rendered by the portal renderers from a synthetic fixture feed (invented panes and tasks, real data shapes). |
| `Herdr Agents Design System.html` | Overview of every preview card. |

Load the fonts and both stylesheets:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

## Tokens
**Core color:** `--ha-bg`, `--ha-panel`, `--ha-panel-2`, `--ha-sel`, `--ha-line`, `--ha-line-strong`, `--ha-fg`, `--ha-mut`, `--ha-dim`, `--ha-acc`, `--ha-ok`, `--ha-warn`, `--ha-err`, `--ha-orph`, `--ha-on-acc`.

**Semantic tokens.** Use these, never core colors, for meaning:
| Token | Meaning |
|---|---|
| `--ha-st-working`, `--ha-st-idle`, `--ha-st-done`, `--ha-st-blocked`, `--ha-st-unknown` | herdr pane state |
| `--ha-jev-decided`, `--ha-jev-unresolved`, `--ha-jev-reject` | Jev outcome |
| `--ha-needs-user` | waiting on the human (amber) |
| `--ha-delivered`, `--ha-blocked` | delivery line |
| `--ha-monitor` | change-monitor events |
| `--ha-human` | the user's own words and answers (violet) |

**Type:**
- Fonts: `--ha-font-mono` (JetBrains Mono) for ids, numbers, labels and data; `--ha-font-sans` (IBM Plex Sans) for prose.
- Scale: `--ha-fs-xs` 11, `-sm` 12, `-md` 13.5, `-lg` 16, `-xl` 22, `-hero` 40.

**Space:** `--ha-s1`…`--ha-s7` (4, 8, 12, 16, 24, 32, 48), `--ha-r1` 3, `--ha-r2` 6, `--ha-gutter` 16, `--ha-maxw` 1680.

## Components
| Class | Use |
|---|---|
| `ha-shell`, `ha-topbar`, `ha-brand`, `ha-badge` (`.is-live`, `.is-sample`) | Page frame. The badge always says where the data comes from. |
| `ha-panel` > `ha-panel-hd` (`ha-panel-title`, `ha-panel-count`, `ha-panel-tools`) + `ha-panel-bd` (`.flush`) | Every block. Titles are mono caps in the accent color. |
| `ha-grid` (`.cols-2`, `.cols-3`), `ha-stack`, `ha-scroll`, `ha-stacked` | Layout. `ha-stacked` turns a table into stacked rows at any width. |
| `ha-seg` | View-only segmented control (window, filter, mode). It never acts on panes. |
| `ha-st` (`.working`, `.idle`, `.done`, `.blocked`, `.unknown`) + `ha-src` | Status glyph and label, plus a quiet source note ("herdr (screen-detected)"). |
| `ha-jev` (`.decided`, `.unresolved`, `.reject`, `.error`) > `ha-jev-tag`, `ha-meter` (`-fill`, `-bar`), `ha-jev-num`; `ha-decid` | Jev verdict, confidence against its bar, and the decision id. |
| `ha-events` > `ha-ev.k-<kind>` | One row per event kind; the glyph color encodes the kind. |
| `ha-chain` > `ha-chain-step.s-event` / `.s-jev` / `.s-act` (`.s-none`) | The causal chain: monitor event → Jev → action. "held — nothing sent" is a real outcome. |
| `details.ha-report` | A Report context block: request + tags; expands to digest, evidence, blockers, next state and body. |
| `ha-ask` > `ha-opt` (`.chosen`), `ha-ask-ans` | A question to the user, its options and the answer, in `--ha-human`. |
| `ha-need` (`.k-ask`, `.k-ledger`, `.k-blocked`, `.k-blocker`) | A needs-you item. The topic always reads "Project (pane): topic". |
| `ha-mon` (`.low`, `.out`) | Monitor pill: the space plus its expiry countdown. |
| `ha-stats` > `ha-stat` (`.ok`, `.warn`, `.err`) | Counters. |
| `ha-lanes` > `ha-lane` (`.is-supervisor`), `ha-table`, `ha-kv` | Fleet cards, the ledger table and key–value lists. |
| `ha-empty`, `ha-unknown`, `ha-absent` | The three different "nothing" states. |

## Rules
1. **Absent ≠ unknown ≠ empty.** `null` renders `—` (`ha-absent`). `"unknown"` renders *unknown* (`ha-unknown`), never as idle. `[]` renders an explicit `ha-empty` sentence.
2. **Read-only.** Nothing in this system acts on a pane. Controls change only the view.
3. **Provenance stays visible.** Show the data source (`ha-badge`), screen-detected status (`ha-src`) and the Jev decision id wherever a verdict appears.
4. **Color carries meaning, not decoration.** Amber means only "needs you", violet means only "the human said", and the accent marks titles and pane ids.
5. **Phone width:** 16px gutter and no horizontal scroll. Tables stack under 640px or inside `ha-stacked`.
6. **Escape all text.** Inline markdown is limited to `` `code` `` and `**bold**`.

---

## Color Palette

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| background | Design System Background | `#FBFAF7` | --design-system-background |
| surface | Design System Surface | `#FFFFFF` | --design-system-surface |
| surface | Design System Surface Muted | `#F4F1EC` | --design-system-surface-muted |
| foreground | Design System Foreground | `#1F1D1B` | --design-system-foreground |
| muted | Design System Muted | `#706B65` | --design-system-muted |
| border | Design System Border | `#DDD8D0` | --design-system-border |
| accent | Design System Accent | `#D66F4D` | --design-system-accent |
| success | Design System Success | `#5D8F5A` | --design-system-success |

## Typography

- **Body:** Inter — fallbacks: ui-sans-serif, system-ui, -apple-system
- **Mono:** SFMono-Regular — fallbacks: Consolas, Liberation Mono, monospace
