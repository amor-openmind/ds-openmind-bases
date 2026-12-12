# Herdr Design System

Herdr is **the runtime your coding agents live on** — an open-source (Apache 2.0), single-binary Rust terminal multiplexer that is *agent-aware*. It holds real terminals open in a background server so agents (Claude Code, Codex, Cursor, opencode, Grok, Copilot, Pi, Hermes… 22 detected) keep working when you close the laptop, and marks every agent **working / blocked / idle / done** so you never hunt for the stuck one. Agents drive Herdr too, through the same CLI + socket API. Herdr, Inc. raised a $6M seed (Sep 2026) and has Herdr Cloud "coming soon".

## Products / surfaces
1. **herdr TUI** — the multiplexer itself, rendered in whatever terminal you already use: sidebar of *spaces* (workspaces) and *agents*, tab strip, split panes, theme picker. 18 built-in themes; default **catppuccin** (Mocha).
2. **herdr.dev** — marketing site + blog + plugin marketplace + compare page; docs are Starlight and share the ink/paper ground key.

## Sources
- Website (live, fetched Oct 4 2026): https://herdr.dev/ — `css/site.css` (v64, the chassis) and `css/style.css` (v59, palettes + hero "herd mock"). Copies kept in `_src/` for reference.
- Repo: https://github.com/herdrdev/herdr (public) — `assets/` (logo, screenshot, og-card), `src/config/theme.rs` (theme names, token names), `src/ui/*`.
- Pages read: `/`, `/blog/`, `/plugins/`, `/blog/connecting-the-machines/`.
- No Figma, no slide decks were provided.

## Index
- `styles.css` — entry point (imports only)
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css` (opt-in `.hd` body, `.hd-frame`, `.hd-ram`, `.hd-display`, `.hd-label`)
- `components/components.css` — class styles for every component (`.hd-*`), ported from site.css
- `components/` — React primitives (see list below), one `@dsCard` per folder
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand)
- `ui_kits/website/` — herdr.dev: Home, Plugins, Blog, Article (`index.html`, `Home.jsx`, `Plugins.jsx`, `Blog.jsx`)
- `ui_kits/tui/` — herdr TUI: `index.html`, `HerdView.jsx`, `herdData.jsx`
- `assets/` — `ram.svg` (mark, used as CSS mask), `herdr-mask.svg`, `logo.svg`/`logo.png` (app icon), `logo-site.png`, `favicon.png`, `og-card-v9.png`, `og-card.png`, `screenshot.png`, `agent-icons/*.svg`
- `fonts/` — JetBrains Mono (herdr.dev subset), Archivo 600/800/900, Inter 400/500/600
- `thumbnail.html`, `SKILL.md`

## Components
- **core/**: `Button`, `IconButton`, `Icon`, `ModeToggle`, `CommandBox`, `Eyebrow`, `Tag`, `StateDot`, `Lockup`
- **content/**: `Stat`, `StatStrip`, `CapRow`, `EventPanel`, `PluginCard`, `PostRow`, `Teaser`, `FigureHead`, `FigureCaption`, `Ribbon`
- **forms/**: `SearchInput`, `Select`
- **navigation/**: `SiteNav`, `SiteFooter`, `Toc`
- **terminal/**: `AgentSidebar`, `TermTabs`, `TermPane`

There is no React component library in the source — herdr.dev is static HTML/CSS. The inventory above is every distinct UI family in `site.css` / the herd mock, turned into components.
**Intentional additions:** `Icon` (wraps the handful of inline SVGs the site repeats, so components don't duplicate path data).

---

## CONTENT FUNDAMENTALS
- **Voice:** plain, confident, a little dry. Short declarative sentences that end in periods, often in pairs: "Run them anywhere. Leave them running." "Always running." "Agent-native."
- **Person:** "you / your agents" for the reader; "we" for the company ("We're building it next.", "We raised $6M."); blog posts are first-person "I" from the founder.
- **Agents are "them"**, a herd: "Give them somewhere to live." "The whole herd in one terminal." "Built by the herd." "Notes from the herd." Herding metaphors are used lightly, never punny.
- **Concrete over abstract.** Name real tools and real numbers: "Claude Code, Codex, Cursor, opencode, Grok and the rest", "41,670 github stars", "22 agent CLIs detected", "95% less CPU". Show real commands (`herdr machine add workbox`).
- **Says what it doesn't do:** "Herdr doesn't wrap them or replace them, it just owns their terminals." "Listings aren't reviewed by Herdr, so install at your own discretion."
- **Casing:** product name "Herdr" in prose, **always lowercase "herdr"** in the wordmark, CLI and code. Headlines sentence case. UI labels, eyebrows, sidebar titles lowercase ("the agent runtime", "spaces", "agents", "click an agent"), rendered uppercase via CSS on the site. Agent names keep their own casing ("opencode", "Claude Code").
- **Punctuation:** em dashes with spaces ( — ), middots as separators ("macOS · Linux · Windows · Apache 2.0", "working · claude"), arrows for links (→, ↗ for external, ← Blog).
- **Emoji:** never. Unicode glyphs only (● ◉ ○ ❯ $ → ↗ ✓ ┃ └ ⠋).
- **Agent-state vocabulary is fixed:** working, blocked, idle, done. "Attached / nobody attached", "connected", "up".
- Examples: "You never hunt for the stuck one." · "Three workspaces, four agents, two of them mid-task. Nobody is attached to any of it right now." · "No submission, no review queue." · footer: "built in the terminal".

## VISUAL FOUNDATIONS
- **Overall vibe:** an engineering drawing of a terminal. Dark, square, ruled, mono-labelled, one lilac accent. Feels like a spec sheet / blueprint: "FIG"-style figure heads, captions, graph paper.
- **Grounds:** two — **ink** (default, `#17171a`) and **paper** (`#efece5`, warm off-white), switched by `data-mode` on `<html>` with a segmented "ink | paper" toggle. Each ground has one **spot** accent: mauve `#cba6f7` on ink, violet `#8839ef` on paper.
- **Neutrals** are named by role: `bg → panel → mass` surfaces, `ink → dim → faint → faint2` text, `line / line2` rules. `mass` is the colour of ghost numerals and the oversized ram.
- **Colour use:** monochrome + spot. Spot marks: prompts (`$`, `❯`), `<em>` words in headlines (not italic — colour), eyebrows, links in meta text, hover fills, focused panes, active tabs. State colours (red/yellow/green/teal from catppuccin) appear only for agent state. The one off-system colour is the green `#a6e3a1` announcement ribbon.
- **Type:** Archivo 900 display, extremely tight (−.055em, line-height .88) — big and heavy. Archivo 800 for row/section heads. Inter 400 for prose (bold only lifts colour to ink, weight stays 400/500). JetBrains Mono for everything that is an identifier, label, command, figure, button or nav item — usually 10–11.5px uppercase with .07–.3em tracking.
- **Backgrounds:** a faint **72px graph-paper grid** (`--grid` lines) behind a centred **1440px frame** bordered left/right in `line2`. No photos, no gradients, no illustrations. The only imagery is the giant **ghost ram** mark in `--mass` bleeding off the hero and closing sections, and the live terminal mock.
- **Layout:** full-bleed bands stacked inside the frame, separated by 1px `line2` rules; inner rows separated by `line`. Gutter `--gut` 34px (20 / 16 on small screens). Grids divide with border-right rules rather than gaps (stat strip). Sticky nav is not used on the new chassis; the article TOC is sticky.
- **Corners:** **0 everywhere** on the site. Terminal overlays use radius 2px / 2px borders. Status dots are the only circles.
- **Borders:** 1px solid, `line2` for structure and controls, `line` for internal dividers; hover/focus switches border to spot.
- **Shadows:** none on the chassis. Only floating menus (`0 12px 40px rgba(0,0,0,.12)`) and the terminal overlay (`0 24px 80px rgba(0,0,0,.4)`).
- **Cards:** flat `panel` fill + 1px `line2` border, square. Hover: border → spot, background → 6% spot mix.
- **Hover states:** text links go dim → ink (nav, footer) or → spot (content links). Buttons/ghost controls fill with spot and text flips to `spot-ink`. Row links get a 4–5% spot tint and the headline turns spot while its → nudges 4px right. Solid buttons invert to ink on hover.
- **Press states:** none special (no shrink). Mobile sheet rows tint 8% spot on `:active`.
- **Transparency / blur:** the install command box sits on `bg` at 80% with `blur(6px)`; theme hint chip 92% + blur(8px). Otherwise opaque.
- **Animation:** minimal and terminal-native. 120ms ease colour fades; 2.2s opacity pulse on "live"/"up" dots; 1.05s stepped block caret on typed commands; braille spinner (⠋⠙⠹…) at 80ms; counter tween 900ms ease-out-cubic; mock sidebar rows attach with 300ms fade-up staggered ~70ms; pane swap 180ms fade. All disabled under `prefers-reduced-motion`.
- **Imagery colour:** none beyond UI. Third-party agent logos are rendered as single-colour masks in `faint`.
- **TUI:** catppuccin Mocha by default — crust bg, mantle sidebar, base for active rows, surface0 borders. Active tab = accent fill with bold dark text. Focused pane = accent 1px frame with the pane title inset into the border. Glyphs ● working, ◉ blocked, ○ idle, ● done (coloured).

## ICONOGRAPHY
- Herdr is **icon-light**. Meaning is carried by mono text and unicode glyphs: `●` `◉` `○` for state, `❯` / `$` / `›` prompts, `→` `↗` `←` for links, `·` separators, box-drawing (`┃ └ ──`) and block characters (`▐▛███▜▌`) inside panes, braille spinners for activity. The JetBrains Mono subset ships exactly these ranges.
- **Inline SVGs** (copied into `components/core/Icon.jsx`): GitHub, X, Discord marks (filled, 14px in 30px square buttons) and four stat icons — star (filled), download / grid / prompt (2px strokes, square caps). No icon font, no Lucide/Heroicons.
- **Brand mark:** `assets/ram.svg`, a ram's head containing a `>_` prompt, always applied as a CSS mask (`.hd-ram`) so it takes `currentColor`. `assets/logo.png` / `logo.svg` is the app-icon version (dark ram on lilac).
- **Agent logos:** `assets/agent-icons/*.svg` (Claude, Codex, Pi, opencode, Cursor, Grok, Copilot, Hermes) — used as masks at 15px in `--faint`.
- Emoji: never.

## Caveats
- The TUI kit follows the website's herd mock (the most detailed coded source). The real TUI (see `assets/screenshot.png`) has small differences: numbered workspaces, branch in accent colour, agent states right-aligned.
- Plugin cards in the website kit use sample data; the live marketplace loads from GitHub at runtime.
- Docs (Starlight) and the Compare page are not recreated.
