# TUI Web CLI — pages

The page canvases of the browser-served CLI sessions. Every page links the design system through the
byte-identical copy in `_ds/tui-web-cli-design-system-f42d0360-a1c5-43d2-8eba-321cc3c1a7b0/` — one direction only: change the system in the design-system
project ("TUI Web CLI Design System", e35e318f-1be5-4b26-ade5-476083108f10) first, re-copy the changed
css files into `_ds/` here, and the two must never differ.

| page | what it is |
| --- | --- |
| `app.dc.html` | the Claude page — sidebar, status bar, terminal, banner, drop overlay |
| `app-codex.dc.html` | the Codex variant — no archive controls, machine folded into the header chip |
| `states.dc.html` | every state in place — idle, running, exited, refused, filtered, dragging |
| `links.dc.html` | session links — the `?session=kind:id` contract, where a link is minted (directions A · bar, B · row, C · both), the measured price, the states a link lands in |

The served pages (`public/index.html`, `deploy/codex-mac/index.html`) are these compositions with real
data bound; their injector lives in the claude-cli-web repository and inlines the same system.
