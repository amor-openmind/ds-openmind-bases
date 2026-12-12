/* Pi Fleet Console — TUI design system + screens (Claude Design source of truth).
 * Every screen is drawn into a cell buffer that mirrors ratatui::buffer::Buffer:
 * one monospace cell = { ch, fg, bg, mod }, mod ∈ {bold, dim, rev, ul}. No pixel layout.
 * Rust implementers: reproduce draw calls 1:1 with ratatui widgets; colors come from TOKENS. */
(function () {
  var TOKENS = {
    name: "pi-fleet-tui",
    version: 1,
    grid: { cols: 120, rows: 36, min_cols: 80, min_rows: 24 },
    color: {
      bg:     { hex: "#0e100f", ansi256: 233, ansi16: "black" },
      panel:  { hex: "#141715", ansi256: 234, ansi16: "black" },
      line:   { hex: "#2f3631", ansi256: 237, ansi16: "brightblack" },
      fg:     { hex: "#d6d3c7", ansi256: 252, ansi16: "white" },
      mut:    { hex: "#a3a69b", ansi256: 248, ansi16: "white" },
      dim:    { hex: "#6e736a", ansi256: 242, ansi16: "brightblack" },
      acc:    { hex: "#7fc4c9", ansi256: 116, ansi16: "cyan" },
      selbg:  { hex: "#173030", ansi256: 23,  ansi16: "reverse" },
      ok:     { hex: "#8cc06a", ansi256: 107, ansi16: "green" },
      warn:   { hex: "#e3a548", ansi256: 179, ansi16: "yellow" },
      err:    { hex: "#e5735f", ansi256: 167, ansi16: "red" },
      fail:   { hex: "#b5503f", ansi256: 131, ansi16: "red" },
      orph:   { hex: "#b892c9", ansi256: 140, ansi16: "magenta" }
    },
    status: {
      ACTIVE:   { glyph: "●", fg: "ok" },
      CREATED:  { glyph: "●", fg: "mut" },
      IDLE:     { glyph: "○", fg: "mut" },
      DONE:     { glyph: "✓", fg: "ok" },
      BLOCKED:  { glyph: "!", fg: "err", mod: "bold" },
      FAILED:   { glyph: "!", fg: "err", mod: "bold" },
      ABORTED:  { glyph: "×", fg: "fail" },
      ARCHIVED: { glyph: "◇", fg: "dim" },
      ORPHANED: { glyph: "?", fg: "orph" },
      UNKNOWN:  { glyph: "·", fg: "dim" }
    },
    freshness: {
      fresh:   { glyph: " ", fg: "dim",  rule: "source_fresh_at <= 5s" },
      lagging: { glyph: "~", fg: "warn", rule: "5s < age <= 30s" },
      stale:   { glyph: "~", fg: "err",  rule: "age > 30s or agent heartbeat missed" },
      offline: { glyph: "⊘", fg: "err",  rule: "worker online=false; row text dims" }
    },
    authorization: {
      DIRECT_READ_ONLY:     { label: "DIRECT READ-ONLY",      fg: "ok" },
      GOVERNED:             { label: "GOVERNED / JEV REQUIRED", fg: "acc" },
      EMERGENCY_OVERRIDE:   { label: "EMERGENCY OVERRIDE",    fg: "err", mod: "bold" },
      UNSUPPORTED:          { label: "UNSUPPORTED BY THIS PI/AGENT", fg: "dim" }
    },
    quota_confidence: { EXACT: "=", ESTIMATED: "≈", UNKNOWN: "?" },
    herdr: {
      role: "primary session registry (all harnesses); Pi detail joined from agent_session.kind=path -> pi session JSONL",
      status_map: { working: "ACTIVE", idle: "IDLE", done: "DONE", blocked: "BLOCKED", unknown: "UNKNOWN" },
      states: {
        working: { herdr: "◐", domain: "ACTIVE", glyph: "●", fg: "ok", role: "herdr working -> ACTIVE; herdr's own ◐ mark is never drawn in ST" },
        blocked: { herdr: "×", domain: "BLOCKED", glyph: "!", fg: "err", mod: "bold", role: "herdr blocked -> BLOCKED; herdr's own × mark is never drawn in ST" },
        done:    { herdr: "✓", domain: "DONE", glyph: "✓", fg: "ok", role: "herdr done -> DONE; distinct from IDLE ○ (was mapped to IDLE by the now-superseded decision)" },
        idle:    { herdr: "○", domain: "IDLE", glyph: "○", fg: "mut", role: "herdr idle -> IDLE" },
        unknown: { herdr: "·", domain: "UNKNOWN", glyph: "·", fg: "dim", role: "herdr unknown -> UNKNOWN; no status claim is made" }
      },
      status_text: "raw herdr agent_status is always kept and shown in the status text (e.g. 'done · <label>')",
      not_applicable: "— for Pi-only fields on non-Pi rows (task/run, role, model, quota) and for any non-Claude harness; COST is SHOWN for Claude rows because Claude Code records token usage but no cost, so it is an ESTIMATE from the transcript usage, labelled `est. cost` where the design draws the cost label (the inspector TOKENS section) instead of being printed as a measured figure; '?' only for unknown values",
      agentless_panes: "panes with agent=null are not sessions",
      placement: "unified_table",
      decisions: {
        placement: "dec_750d9ba80f7a40538c54a0ff544d",
        done_status: "dec_0fa1fa40b838429d8a3128ca8a33",
        done_status_note: "superseded by the user's 2026-10-04 round, item 1: herdr done must not share IDLE's ○; done now maps to the distinct DONE ✓",
        unknown_status: "dec_7e7a3e6d9bf04837a8de4a59c2df"
      }
    },
    columns: {
      resizable: "fleet tables; ST/FR are fixed 2-cell glyph columns; LAST is the flex column",
      default_policy: "full_fit_cap96",
      decision: "dec_27e929863a8d43dc9c477902bd92",
      supersedes: "dec_84d1f15c35f34d018035950b3de9 (content_fit_capped: p90 + SESSION cap 40 truncated titles; rejected by the user)",
      design_width_cols: 120,
      content_fit: { grow_order: ["sess", "m", "model"], caps: { sess: 96, m: 14, model: 16 }, stat: "max (p100) of rendered cell text: titles show complete", last_min: 30, freeze: "re-fit when a longer cell appears: with nothing saved the console recomputes the Jev default every frame from the p100 of the rendered cell text, up to the caps; frozen once the user resizes: a layout left by a completed drag, a header-gap double-click or w+↵ wins over that auto-fit (columns.cache) and stops re-fitting under a longer cell; reset with 0: in the resize mode 0 restores the pending width to the auto-fit default at the terminal width in force and only ↵ writes it, so Esc abandons it (a header-gap double-click resets the same way and saves it as a completed resize)" },
      min: { agt: 3, pane: 5, sess: 10, tr: 5, role: 4, m: 5, model: 6, age: 3, cost: 5, q: 4, last: 12 },
      max: 200,
      max_rule: "user widths: only the terminal bounds them (LAST shrinks to its minimum); content_fit.caps limit the Jev default only",
      wide: { after: "agt", cols: { space: 12, tab: 6, jira: 22, sig: 10 }, min_cols: { space: 121, tab: 121, jira: 176, sig: 186 }, rule: "above design_width_cols the unified table adds SPACE and TAB (from 121 cols), then JIRA (from 176) and SIG (from 186) after AGT, in that order, each with its own separator, only while LAST still keeps last_min; at or below it the designed columns are unchanged" },
      cache: { path: "$XDG_STATE_HOME/pi-fleet-console/columns.json (fallback ~/.local/state/pi-fleet-console/columns.json)", key: "<view>/<placement>", write: "atomic tmp+rename when leaving resize mode with ↵", read: "on startup; unknown keys ignored; clamped to min/max; unreadable file -> defaults + footer note" }
    },
    deliverable: {
      glyph: "➤",
      fg: "acc",
      mod: "bold",
      mark: "the LAST cell is prefixed '➤ ' in acc bold and its text is drawn fg (not mut); the ST glyph and the row's status never change",
      window: "the newest 8 tool calls of the session; only Pi rows carry tool calls, so a herdr-only row can never be marked",
      kinds: {
        RELEASE:    "git tag | gh release | npm publish | a release script",
        MERGE:      "git merge | git push (including push to main) | gh pr merge",
        JIRA:       "atlassian createJiraIssue | editJiraIssue | addCommentToJiraIssue | transitionJiraIssue",
        CONFLUENCE: "atlassian createConfluencePage | updateConfluencePage | createConfluenceInlineComment | createConfluenceFooterComment",
        DEPLOY:     "a deploy or reload script | docker ... up/restart | kubectl apply | systemctl restart"
      },
      precedence: "the NEWEST matching call in the window decides the kind",
      inspector: "the Summary tab gains a DELIVERABLE section naming the kind, the matched call and when it happened"
    },
    jira: {
      key_regex: "[A-Z][A-Z0-9]+-\\d+",
      source: "the session title/label first, then the Pi session name; herdr-only rows use the herdr label",
      cache: "$XDG_STATE_HOME/pi-fleet-console/jira.json (fallback ~/.local/state/pi-fleet-console/jira.json), {version, projects:{KEY: name}}; read-only here, an external lookup fills it",
      fallback: "no cached entry -> the key's own project prefix (HBDEV-3153 -> HBDEV) drawn dim instead of the project name",
      column: { label: "JIRA", w: 22, wide_only: true, cell: "<KEY> in acc + space + project name in mut; '—' in dim when the row carries no ticket" }
    },
    signals: {
      cell: "wide-only SIG column; marks in this order: ?n open questions (err bold) · ⟳n subagents running (acc) / ⟳+n recent (mut) · ✦ Jev prompt suggestion (warn) · → decided next action (acc)",
      states: {
        none:           { glyph: "·", fg: "dim", rule: "every source was read and is empty (the pi-mcp stores and herdr's pane tokens)" },
        not_applicable: { glyph: "—", fg: "dim", rule: "the row has no Pi session JSONL (non-Pi harness): the pi-mcp stores are not applicable" },
        unreadable:     { glyph: "⊘", fg: "err", rule: "the row has a Pi JSONL but no signal source could be read this refresh" },
        pending:        { glyph: "", fg: "warn", rule: "at least one signal is waiting on a person or a Jev decision" }
      },
      inspector: "the Summary tab gains a SIGNALS section listing question, suggest, subagents and next_action, each with its state word; a live row draws all four lines on every refresh, so a source that was read and is empty keeps its line with the dim — and that source's own none wording (e.g. 'next action: none decided yet'), so an absent signal is never a blank line and never borrows another state's word; only question and subagents have a readable/unreadable split, because only they are read from the pi-mcp stores, so an unreadable one keeps its line with ⊘ and the unreadable state word, while suggest and next_action have no unreadable state and always show their own none wording when absent",
      herdr_summary: "herdr pane tokens.summary (e.g. '⟳ 1 subagent (reviewer)') is shown in the SIGNALS section for herdr-only rows, named as herdr's own token; a live row shows its pane's own token verbatim and the section is omitted when the pane has none, so the example token is sample data and is never drawn for live rows"
    },
    spaces: {
      source: "herdr workspace list -> {workspace_id, number, label}; number = herdr sidebar order (top first)",
      changed: "herdr agent list -> state_change_seq (monotonic, every harness); higher = changed more recently",
      group_header: "space label + (n), e.g. MNJA (3), in sidebar order",
      sort_space: "number asc, then pane order inside the space",
      sort_changed: "state_change_seq desc (most recently changed first)"
    },
    mouse: {
      capture: "on in interactive mode; off with --no-mouse",
      click_row: "select the row",
      open_pane: "click the underlined PANE cell, double-click a row, or press o -> herdr agent focus <pane_id> (herdr --machine <id> for remote rows)",
      no_pane: "headless rows have no pane: footer says 'no herdr pane (headless pi)', nothing is focused",
      click_tab: "switch view",
      header_drag: "drag the gap right of a header label to resize that column (same cache as w)",
      wheel: "scroll the focused table"
    },
    border: { plain: "┌─┐│└┘├┤┬┴┼", focused_fg: "acc", unfocused_fg: "line" },
    gauge: { full: "█", partial: "▏▎▍▌▋▊▉", empty: "·" },
    rules: [
      "Only fg/bg + bold/dim/reverse/underline. No rounded corners, shadows, gradients, or mixed type sizes.",
      "Selection = selbg background across the full row width + acc ▸ in column 0.",
      "Focused block border = acc; every other border = line.",
      "Stale/offline is a separate FR column, never re-mapped to IDLE.",
      "Unsupported actions show the missing capability/source, never a bare disabled state.",
      "Destructive actions always open a confirm step; no single-key destruction.",
      "A deliverable is a mark (➤) on the row, never a status change: ST keeps the herdr-derived status.",
      "A signal is shown with its own state (none / n/a / unreadable / pending); a missing store is never drawn as an empty one."
    ]
  };

  // ---------- buffer ----------
  function Buf(w, h) {
    this.w = w; this.h = h; this.c = [];
    for (var y = 0; y < h; y++) { var r = []; for (var x = 0; x < w; x++) r.push({ ch: " ", fg: "fg", bg: "bg", mod: "" }); this.c.push(r); }
  }
  Buf.prototype.put = function (x, y, str, fg, mod) {
    if (y < 0 || y >= this.h) return x;
    var chars = Array.from(String(str));
    for (var i = 0; i < chars.length; i++, x++) {
      if (x < 0 || x >= this.w) continue;
      var cell = this.c[y][x]; cell.ch = chars[i]; cell.fg = fg || "fg"; cell.mod = mod || "";
    }
    return x;
  };
  Buf.prototype.bgfill = function (x, y, w, h, bg) {
    for (var j = y; j < y + h; j++) for (var i = x; i < x + w; i++)
      if (j >= 0 && j < this.h && i >= 0 && i < this.w) this.c[j][i].bg = bg;
  };
  Buf.prototype.clear = function (x, y, w, h, bg) {
    for (var j = y; j < y + h; j++) for (var i = x; i < x + w; i++)
      if (j >= 0 && j < this.h && i >= 0 && i < this.w) this.c[j][i] = { ch: " ", fg: "fg", bg: bg || "bg", mod: "" };
  };
  Buf.prototype.dimAll = function () {
    for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) { var c = this.c[y][x]; c.fg = "dim"; c.mod = ""; if (c.bg === "selbg") c.bg = "panel"; }
  };
  Buf.prototype.toText = function () { return this.c.map(function (r) { return r.map(function (c) { return c.ch; }).join(""); }).join("\n"); };
  Buf.prototype.toHTML = function () {
    var out = [];
    for (var y = 0; y < this.h; y++) {
      var row = this.c[y], run = "", key = null;
      for (var x = 0; x <= this.w; x++) {
        var c = row[x], k = c ? ("f-" + c.fg + " b-" + c.bg + (c.mod ? " m-" + c.mod.split(" ").join(" m-") : "")) : null;
        if (k !== key) { if (key !== null) out.push('<span class="' + key + '">' + esc(run) + "</span>"); run = ""; key = k; }
        if (c) run += c.ch;
      }
      out.push("\n");
    }
    return out.join("");
  };
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // ---------- primitives (map to ratatui widgets) ----------
  function fit(s, n, align) {
    s = String(s == null ? "—" : s); var a = Array.from(s);
    if (a.length > n) return a.slice(0, Math.max(0, n - 1)).join("") + (n > 0 ? "…" : "");
    var pad = new Array(n - a.length + 1).join(" ");
    return align === "r" ? pad + s : s + pad;
  }
  function rep(ch, n) { return n > 0 ? new Array(n + 1).join(ch) : ""; }
  // Block { borders: ALL, title } — title segments: [[text, fg, mod], ...], right: same
  function block(b, x, y, w, h, o) {
    o = o || {}; var bf = o.focused ? "acc" : "line";
    b.put(x, y, "┌" + rep("─", w - 2) + "┐", bf);
    for (var j = 1; j < h - 1; j++) { b.put(x, y + j, "│", bf); b.put(x + w - 1, y + j, "│", bf); }
    b.put(x, y + h - 1, "└" + rep("─", w - 2) + "┘", bf);
    if (o.title) segs(b, x + 2, y, [[" ", bf]].concat(o.title).concat([[" ", bf]]));
    if (o.right) { var len = o.right.reduce(function (n, s) { return n + Array.from(s[0]).length; }, 0) + 2; segs(b, x + w - 2 - len, y, [[" ", bf]].concat(o.right).concat([[" ", bf]])); }
    if (o.bottom) segs(b, x + 2, y + h - 1, [[" ", bf]].concat(o.bottom).concat([[" ", bf]]));
  }
  function divider(b, x, y, w, focused) { var f = focused ? "acc" : "line"; b.put(x, y, "├" + rep("─", w - 2) + "┤", f); }
  function segs(b, x, y, list) { for (var i = 0; i < list.length; i++) x = b.put(x, y, list[i][0], list[i][1], list[i][2]); return x; }
  // Tabs widget: active tab = acc + rev; others mut; counters warn/err
  function tabs(b, x, y, items, active) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i], on = i === active, label = " " + it[0] + " ";
      x = b.put(x, y, label, on ? "acc" : "mut", on ? "rev bold" : "");
      if (it[1]) x = b.put(x, y, it[1] + " ", it[2] || "warn", "bold");
      x = b.put(x, y, " ", "dim");
    }
    return x;
  }
  function gauge(b, x, y, w, ratio, fg) {
    if (ratio == null) { b.put(x, y, fit("unknown", w), "dim"); return; }
    var cells = ratio * w, full = Math.floor(cells), part = Math.round((cells - full) * 7);
    var s = rep("█", full) + (part > 0 && full < w ? TOKENS.gauge.partial[part - 1] : "");
    b.put(x, y, s, fg); b.put(x + Array.from(s).length, y, rep("·", w - Array.from(s).length), "line");
  }
  function kv(b, x, y, k, v, vfg, kw, maxw) { b.put(x, y, fit(k, kw || 14), "dim"); return b.put(x + (kw || 14), y, maxw ? fit(v, maxw - (kw || 14)) : v, vfg || "fg"); }
  function hint(b, x, y, keys) {
    for (var i = 0; i < keys.length; i++) { x = b.put(x, y, keys[i][0], "acc", "bold"); x = b.put(x, y, " " + keys[i][1] + "  ", "mut"); }
    return x;
  }

  // ---------- sample read model (fields from crates/domain SessionSnapshot / WorkerSnapshot) ----------
  // jl = the row has a Pi session JSONL (signal stores apply); qopen/sub/subrec/sug/next are the
  // collected signals; jira/jproj the ticket key and its cached project name; dlv the deliverable kind.
  var S = [
    { id: "91af", h: "pi", pane: "w2:p1", ws: "w2", tab: "w2:t1", name: "api-gateway",   task: "T-42", run: "R-3", role: "build",  m: "macmini", prof: "cx-p1", model: "gpt-6.1-sol",     eff: "med",  st: "ACTIVE",   fr: "fresh",   age: "12m", cost: 3.41, q: 0.62, qc: "EXACT",     jl: true, qopen: 0, sub: 0, subrec: 0, jira: "HBDEV-3153", jproj: "Hummingbird", last: "edit crates/hub/src/api.rs" },
    { id: "1c03", h: "pi", pane: "w2:p2", ws: "w2", tab: "w2:t1", name: "test-runner",   task: "T-42", run: "R-3", role: "test",   m: "om-26",   prof: "an-m2", model: "claude-opus-5-5", eff: "high", st: "BLOCKED",  fr: "fresh",   age: "4m",  cost: 0.88, q: 0.18, qc: "ESTIMATED", jl: true, qopen: 1, sub: 1, subrec: 3, subag: "reviewer", qtxt: "Ship the wire fixture?", jira: "HBDEV-3153", jproj: "Hummingbird", last: "BLOCKED tests: 3 failing in protocol::wire" },
    { id: "2b7d", h: "pi", pane: "w2:p4", ws: "w2", tab: "w2:t1", name: "scout",         task: "T-42", run: "R-3", role: "scout",  m: "macmini", prof: "cx-p1", model: "gpt-6-astra",     eff: "low",  st: "ACTIVE",   fr: "fresh",   age: "2m",  cost: 0.21, q: 0.62, qc: "EXACT",     jl: true, qopen: 0, sub: 0, subrec: 1, sug: "run the protocol tests", jira: "NAT-2079", last: "read docs/PROTOCOL.md" },
    { id: "77e0", h: "pi", pane: "w6:p2", ws: "w6", tab: "w6:t1", name: "rust-engineer", task: "T-58", run: "R-2", role: "build",  m: "om-26",   prof: "an-m2", model: "claude-opus-5-5", eff: "high", st: "ACTIVE",   fr: "lagging", age: "31m", cost: 7.92, q: 0.18, qc: "ESTIMATED", jl: true, qopen: 0, sub: 0, subrec: 2, last: "cargo test -p pi-fleet-store" },
    { id: "f81e", h: "pi", pane: "w3:p1", ws: "w3", tab: "w3:t2", name: "review",        task: "T-51", run: "R-1", role: "review", m: "om-23",   prof: "or-1",  model: "deepseek-v4",     eff: "med",  st: "IDLE",     fr: "stale",   age: "8m",  cost: 0.12, q: null, qc: "UNKNOWN",   jl: true, qopen: 0, sub: 0, subrec: 0, last: "idle · awaiting HANDOFF" },
    { id: "c4f2", h: "pi", pane: "w7:p2", ws: "w7", tab: "w7:t1", name: "fleet-tui",     task: "T-60", run: "R-1", role: "build",  m: "macmini", prof: "cx-p2", model: "gpt-6.1-sol",     eff: "med",  st: "ACTIVE",   fr: "fresh",   age: "47m", cost: 5.06, q: 0.41, qc: "EXACT",     jl: true, qopen: 0, sub: 2, subrec: 2, subag: "reviewer,scout", jira: "HBDEV-3153", jproj: "Hummingbird", last: "write crates/tui/src/fleet.rs" },
    { id: "0d4a", h: "pi", pane: null, ws: null, tab: null, name: null,            task: null,   run: null,  role: "—",      m: "om-23",   prof: "or-1",  model: "deepseek-v4",     eff: "—",    st: "ORPHANED", fr: "stale",   age: "2h",  cost: 0.04, q: null, qc: "UNKNOWN",   jl: false, last: "parent 6e1b missing; no heartbeat" },
    { id: "5e19", h: "pi", pane: null, ws: null, tab: null, name: "migrate-store", task: "T-37", run: "R-4", role: "build",  m: "cloud-1", prof: "cx-p1", model: "gpt-6-astra",     eff: "med",  st: "ABORTED",  fr: "fresh",   age: "1h",  cost: 1.77, q: 0.62, qc: "EXACT",     jl: true, qopen: 0, sub: 0, subrec: 0, last: "aborted by JEV lease expiry" },
    { id: "a903", h: "pi", pane: null, ws: null, tab: null, name: "docs-sweep",    task: "T-30", run: "R-2", role: "docs",   m: "cloud-1", prof: "cx-p1", model: "gpt-6-astra",     eff: "low",  st: "ARCHIVED", fr: "fresh",   age: "1d",  cost: 0.58, q: 0.62, qc: "EXACT",     jl: true, qopen: 0, sub: 0, subrec: 0, last: "RESULT delivered · archived" }
  ];
  var WORKERS = [
    { id: "macmini", host: "macmini.lan",   online: true,  pi: "0.71.2", maint: false, hb: "1s",  load: 0.46, caps: "jsonl_v3 rpc_v1 fork compact abort resume usage herdr" },
    { id: "om-26",   host: "om-26-tb",      online: true,  pi: "0.71.2", maint: false, hb: "2s",  load: 0.71, caps: "jsonl_v3 rpc_v1 fork compact abort usage herdr" },
    { id: "om-23",   host: "om-23",         online: false, pi: "0.70.9", maint: false, hb: "41s", load: null, caps: "jsonl_v3" },
    { id: "cloud-1", host: "cloud-1.fleet", online: true,  pi: "0.71.2", maint: true,  hb: "3s",  load: 0.08, caps: "jsonl_v3 rpc_v1 abort usage herdr" }
  ];
  var DECISIONS = [
    { id: "dec_7ad9", q: "Route T-42 test retry to which profile?", opt: "an-m2 · claude-opus-5-5 · high", conf: 0.91, margin: 0.34, fb: false, sess: "1c03", task: "T-42", reasons: ["QUOTA_HEADROOM", "PRIOR_PASS_RATE", "SAME_WORKSPACE"], missing: [] },
    { id: "dec_41c0", q: "Compact 77e0 context before next tool call?", opt: "compact now", conf: 0.78, margin: 0.12, fb: false, sess: "77e0", task: "T-58", reasons: ["CTX_ABOVE_85PCT", "IDLE_WINDOW"], missing: ["recent diff size"] },
    { id: "dec_0b2e", q: "Abort 5e19 after lease expiry?", opt: "abort + reconcile", conf: 0.64, margin: 0.05, fb: true, sess: "5e19", task: "T-37", reasons: ["LEASE_EXPIRED", "NO_PROGRESS_15M"], missing: ["cloud-1 process state"] },
    { id: "dec_93f4", q: "Fork scout for T-42 protocol reading?", opt: "fork from 91af", conf: 0.88, margin: 0.29, fb: false, sess: "2b7d", task: "T-42", reasons: ["PARALLELIZABLE", "LOW_EFFORT_ROLE"], missing: [] },
    { id: "dec_c210", q: "Place T-60 TUI build locally or cloud?", opt: "local · macmini", conf: 0.83, margin: 0.22, fb: false, sess: "c4f2", task: "T-60", reasons: ["WORKSPACE_LOCAL", "INTERACTIVE"], missing: [] }
  ];
  // Non-Pi sessions: herdr pane data only (harness, pane, workspace/tab, status, label, cwd). No task/run/route/usage/JEV.
  // hs = raw herdr agent_status; st = domain status (herdr "done" -> IDLE with "done" kept in the status text).
  var X = [
    { id: "951d", h: "claude", pane: "w7:p1", ws: "w7", tab: "w7:t1", m: "macmini", st: "ACTIVE",  hs: "working", fr: "fresh", age: "52m", name: "fleet-babysitter", label: "Pi Fleet Console design", cwd: "~/Projects/pi-fleet-console-codex" },
    { id: "cd21", h: "codex",  pane: "w2:p3", ws: "w2", tab: "w2:t1", m: "om-26",   st: "BLOCKED", hs: "blocked", fr: "fresh", age: "6m",  name: "codex-review",     label: "waiting for tool approval", cwd: "~/work/pi-fleet" },
    { id: "0b07", h: "claude", pane: "w3:p2", ws: "w3", tab: "w3:t1", m: "macmini", st: "ACTIVE",  hs: "working", fr: "fresh", age: "1h",  name: "browser-mcp",      label: "Native Browser MCP and Chrome extension", cwd: "~" },
    { id: "2e61", h: "claude", pane: "w4:pG", ws: "w4", tab: "w4:t1", m: "macmini", st: "DONE",    hs: "done",    fr: "fresh", age: "25m", name: "camdepot-reload",  label: "Camdepot reload", cwd: "~/Projects/camdepot" },
    { id: "e946", h: "claude", pane: "w5:p5", ws: "w5", tab: "w5:t2", m: "macmini", st: "UNKNOWN", hs: "unknown", fr: "fresh", age: "4h",  name: "opus-panes",       label: "herdr could not detect", cwd: "~" },
    { id: "7a45", h: "claude", pane: "w1:pN", ws: "w1", tab: "w1:t1", m: "macmini", st: "IDLE",    hs: "idle",    fr: "fresh", age: "3h",  name: "session-json",     label: "claude-438450fe session JSON still full", cwd: "~" }
  ];
  var ALL = S.concat(X);
  // Predefined herdr data placements. The active one is selected by the Jev decision loop (PLACEMENT_DECISION).
  var PLACEMENTS = {
    unified_table: "Fleet = one table of all herdr sessions + headless Pi; AGT/PANE columns; non-Pi rows herdr-only with — for Pi-only fields",
    split_sections: "Fleet = PI SESSIONS (detailed) section over OTHER HARNESSES · herdr section, independently scrolling",
    panes_view: "Fleet stays Pi-only; new Panes tab lists every herdr pane of every harness",
    herdr_tree: "Fleet = machine → workspace → pane tree; Pi rows carry detail columns"
  };
  var PLACEMENT_DECISION = { selected: TOKENS.herdr.placement, decision_id: TOKENS.herdr.decisions.placement, status: "DECIDED" };
  // Blocked view carriers: [group, groupFg, [[glyph, glyphFg, session, code, summary, since, evidence], ...]]
  var G = [
    ["BLOCKED", "err", [["!", "err", "1c03·test-runner", "TEST_FAILURE", "3 failing in protocol::wire", "4m", "ev:cargo-test#4471"], ["!", "err", "cd21·codex-review", "HERDR_BLOCKED", "codex · waiting for tool approval", "6m", "herdr:w2:p3"]]],
    ["ORPHANED", "orph", [["?", "orph", "0d4a·(unnamed)", "PARENT_MISSING", "parent 6e1b not in registry; no heartbeat", "2h", "jsonl om-23:…/0d4a.jsonl"]]],
    ["UNRECONCILED", "warn", [["×", "fail", "5e19·migrate-store", "COMMAND_UNKNOWN", "abort cmd 01J9…Q2 DISPATCHED → UNKNOWN", "58m", "rcpt:01J9…Q2"]]],
    ["QUOTA PRESSURE", "warn", [["●", "ok", "77e0·rust-engineer", "QUOTA_LOW", "an-m2 ≈18% remaining · resets 16:00", "—", "usage:an-m2"], ["!", "err", "1c03·test-runner", "QUOTA_LOW", "an-m2 ≈18% remaining (shared profile)", "—", "usage:an-m2"]]],
    ["HIGH COST", "warn", [["●", "ok", "77e0·rust-engineer", "COST_ABOVE_BUDGET", "$7.92 > T-58 soft budget $6.00", "31m", "usage:77e0"]]],
    ["STALE", "dim", [["○", "mut", "f81e·review", "SOURCE_STALE", "om-23 offline 41s · state frozen at 14:01:30", "41s", "worker:om-23"]]]
  ];
  var VIEWS = ["Fleet", "Machines", "Lineage", "Blocked", "Decisions", "Usage"];
  // ---------- derived numbers (never hand-write counts/totals; compute from the read model) ----------
  function count(f) { return S.filter(f).length; }
  function countAll(f) { return ALL.filter(f).length; }
  function sum(list, f) { return Math.round(list.reduce(function (n, x) { return n + f(x); }, 0) * 100) / 100; }
  function carriers() { return G.reduce(function (n, g) { return n + g[2].length; }, 0); }
  function carrierSessions() { var seen = {}; G.forEach(function (g) { g[2].forEach(function (r) { seen[r[2].split("·")[0]] = 1; }); }); return Object.keys(seen).length; }
  function offline() { return WORKERS.filter(function (w) { return !w.online; }).length; }
  function tabItems() { return [["Fleet"], ["Machines", offline() ? offline() + "⊘" : "", "err"], ["Lineage"], ["Blocked", String(carrierSessions()), "err"], ["Decisions", String(DECISIONS.length), "acc"], ["Usage"]].concat(PLACEMENT_DECISION.selected === "panes_view" ? [["Panes", String(ALL.length), "acc"]] : []); }

  // ---------- chrome ----------
  function frame(b, active, o) {
    o = o || {}; var W = b.w, H = b.h;
    block(b, 0, 0, W, H, {
      title: [["Pi Fleet", "fg", "bold"], [" ─ ", "line"], ["hub ", "dim"], o.disconnected ? ["⊘ lost", "err", "bold"] : ["●", "ok"], [" · ", "dim"], ["herdr ", "dim"], ["●", o.disconnected ? "dim" : "ok"],
              [" · ", "dim"], ["agents ", "dim"], [(WORKERS.length - offline()) + "/" + WORKERS.length, offline() ? "warn" : "ok"], [" ─ ", "line"], [String(ALL.length), "fg"], [" sessions · pi ", "dim"], [String(S.length), "fg"], [" · other ", "dim"], [String(X.length), "fg"],
              ["  ●", "ok"], [String(countAll(function (s) { return s.st === "ACTIVE"; })), "ok"], ["  !", "err", "bold"], [String(countAll(function (s) { return s.st === "BLOCKED"; })), "err"]],
      right: [[o.disconnected ? "held " : "cursor ", o.disconnected ? "warn" : "dim"], ["981223", "mut"], [" ─ ", "line"], ["14:02:11", "mut"]]
    });
    tabs(b, 2, 1, tabItems(), active);
    divider(b, 0, 2, W);
  }
  function footer(b, left, keys) {
    var y = b.h - 2; divider(b, 0, y - 1, b.w);
    var x = segs(b, 2, y, left); hint(b, Math.max(x + 2, b.w - 2 - keysLen(keys)), y, keys);
  }
  function keysLen(keys) { return keys.reduce(function (n, k) { return n + Array.from(k[0]).length + Array.from(k[1]).length + 3; }, 0); }
  function stGlyph(b, x, y, s) { var t = TOKENS.status[s.st]; b.put(x, y, t.glyph, t.fg, t.mod); }
  function frGlyph(b, x, y, s) { var t = TOKENS.freshness[s.fr]; b.put(x, y, t.glyph, t.fg); }
  function sid(s) { return s.id + "·" + (s.name || "(unnamed)"); }
  function isPi(s) { return s.h === "pi"; }
  function herdrLast(s) { return s.hs + " · " + s.label; }
  function tr(s) { return s.task ? s.task + "/" + s.run : "—"; }
  function money(v) { return v == null ? "—" : "$" + v.toFixed(2); }
  function quota(s) { return !isPi(s) ? "—" : s.q == null ? "?" : TOKENS.quota_confidence[s.qc] + Math.round(s.q * 100) + "%"; }
  function qfg(s) { return s.q == null ? "dim" : s.q < 0.25 ? "warn" : "mut"; }

  // ---------- Fleet table ----------
  var FCOLS = [
    { k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "sess", l: "SESSION", w: 18 }, { k: "tr", l: "TASK/RUN", w: 9 },
    { k: "role", l: "ROLE", w: 7 }, { k: "m", l: "MACHINE", w: 8 }, { k: "prof", l: "PROFILE", w: 7 }, { k: "model", l: "MODEL", w: 15 },
    { k: "age", l: "AGE", w: 4, a: "r" }, { k: "cost", l: "COST", w: 6, a: "r" }, { k: "q", l: "QUOTA", w: 5, a: "r" }, { k: "last", l: "LAST MEANINGFUL EVENT", w: 0 }
  ];
  function fleetTable(b, x, y, w, h, sel, cols, focused, rows) {
    cols = cols || FCOLS; rows = rows || S; var cx = x + 2, pos = [];
    var fixed = cols.reduce(function (n, c) { return n + c.w + 1; }, 0);
    for (var i = 0; i < cols.length; i++) { var c = cols[i], cw = c.w || Math.max(6, w - 3 - fixed); pos.push([cx, cw]); b.put(cx, y, fit(c.l, cw, c.a), "dim", "bold"); cx += cw + 1; }
    for (var r = 0; r < rows.length && r < h - 1; r++) {
      var s = rows[r], yy = y + 1 + r, on = r === sel, dimRow = s.st === "ARCHIVED" || s.fr === "stale";
      if (on) { b.bgfill(x, yy, w, 1, "selbg"); b.put(x, yy, "▸", "acc", "bold"); }
      var base = dimRow ? "dim" : "fg";
      for (var i2 = 0; i2 < cols.length; i2++) {
        var col = cols[i2], px = pos[i2][0], pw = pos[i2][1];
        if (col.k === "st") stGlyph(b, px, yy, s);
        else if (col.k === "fr") frGlyph(b, px, yy, s);
        else if (col.k === "sess") b.put(px, yy, fit(sid(s), pw), on ? "acc" : base, on ? "bold" : "");
        else if (col.k === "tr") b.put(px, yy, fit(tr(s), pw), base);
        else if (col.k === "agt") b.put(px, yy, fit(s.h, pw), isPi(s) ? "acc" : "mut");
        else if (col.k === "pane") { var pt = fit(s.pane || "—", pw).trimEnd(); b.put(px, yy, pt, s.pane ? "mut" : "dim", s.pane ? "ul" : ""); b.put(px + Array.from(pt).length, yy, fit("", pw - Array.from(pt).length), "mut"); }
        else if (col.k === "wstab") b.put(px, yy, fit(s.tab || "—", pw), "mut");
        else if (col.k === "space") b.put(px, yy, fit(s.space || s.ws || "—", pw), "mut");
        else if (col.k === "tab") b.put(px, yy, fit(s.tabl || "", pw), "dim");
        else if (col.k === "hs") b.put(px, yy, fit(s.hs, pw), s.hs === "blocked" ? "err" : s.hs === "working" ? "ok" : "mut");
        else if (col.k === "label") b.put(px, yy, fit(s.label, pw), "fg");
        else if (col.k === "cwd") b.put(px, yy, fit(s.cwd, pw), "dim");
        else if (!isPi(s) && (col.k === "tr" || col.k === "role" || col.k === "model" || col.k === "prof")) b.put(px, yy, fit("—", pw, col.a), "dim");
        else if (col.k === "cost") b.put(px, yy, fit(money(s.cost), pw, "r"), s.cost == null ? "dim" : s.cost > 5 ? "warn" : base);
        else if (col.k === "q") b.put(px, yy, fit(quota(s), pw, "r"), dimRow ? "dim" : qfg(s));
        else if (col.k === "jira") {
          // Ticket key from the session title/label; the project name comes from the read-only
          // jira.json cache, else the key's own prefix (HBDEV-3153 -> HBDEV) drawn dim.
          if (!s.jira) b.put(px, yy, fit("—", pw), "dim");
          else {
            var ktx = b.put(px, yy, s.jira + " ", "acc");
            var kused = Array.from(s.jira).length + 1;
            if (kused < pw) b.put(ktx, yy, fit(s.jproj || s.jira.split("-")[0], pw - kused), s.jproj ? "mut" : "dim");
          }
        }
        else if (col.k === "sig") sigCell(b, px, yy, pw, s);
        else if (col.k === "last") {
          var lv = isPi(s) ? s.last : herdrLast(s), dlv = isPi(s) && s.dlv, lx = px, lw = pw;
          if (dlv) { lx = b.put(px, yy, TOKENS.deliverable.glyph + " ", TOKENS.deliverable.fg, TOKENS.deliverable.mod); lw = pw - 2; }
          b.put(lx, yy, fit(lv, lw), s.st === "BLOCKED" ? "err" : s.st === "ORPHANED" ? "orph" : dimRow ? "dim" : dlv ? "fg" : "mut");
        }
        else b.put(px, yy, fit(s[col.k], pw, col.a), col.k === "model" || col.k === "prof" ? (dimRow ? "dim" : "mut") : base);
      }
    }
  }
  // unified_table: all harnesses in one table (PROFILE moves to inspector/usage to make room for AGT + PANE)
  var UCOLS = [
    { k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "agt", l: "AGT", w: 6 }, { k: "pane", l: "PANE", w: 6 }, { k: "sess", l: "SESSION", w: 18 }, { k: "tr", l: "TASK/RUN", w: 9 },
    { k: "role", l: "ROLE", w: 6 }, { k: "m", l: "MACHINE", w: 8 }, { k: "model", l: "MODEL", w: 13 },
    { k: "age", l: "AGE", w: 4, a: "r" }, { k: "cost", l: "COST", w: 6, a: "r" }, { k: "q", l: "QUOTA", w: 5, a: "r" }, { k: "last", l: "LAST EVENT / HERDR STATUS", w: 0 }
  ];
  var XCOLS = [
    { k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "agt", l: "AGT", w: 6 }, { k: "pane", l: "PANE", w: 6 }, { k: "wstab", l: "WS/TAB", w: 6 }, { k: "sess", l: "SESSION", w: 20 },
    { k: "m", l: "MACHINE", w: 8 }, { k: "age", l: "AGE", w: 4, a: "r" }, { k: "hs", l: "HERDR", w: 7 }, { k: "label", l: "LABEL", w: 34 }, { k: "cwd", l: "CWD", w: 0 }
  ];
  var PCOLS = [
    { k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "pane", l: "PANE", w: 6 }, { k: "sess", l: "SESSION", w: 18 }, { k: "tr", l: "TASK/RUN", w: 9 },
    { k: "role", l: "ROLE", w: 7 }, { k: "m", l: "MACHINE", w: 8 }, { k: "prof", l: "PROFILE", w: 7 }, { k: "model", l: "MODEL", w: 15 },
    { k: "age", l: "AGE", w: 4, a: "r" }, { k: "cost", l: "COST", w: 6, a: "r" }, { k: "q", l: "QUOTA", w: 5, a: "r" }, { k: "last", l: "LAST MEANINGFUL EVENT", w: 0 }
  ];
  // unified order: herdr panes by pane id, Pi-only (headless, no pane) rows last
  function unifiedRows() { return ALL.slice().sort(function (a, c) { return (a.st === "UNKNOWN" ? 1 : 0) - (c.st === "UNKNOWN" ? 1 : 0) || (a.pane ? 0 : 1) - (c.pane ? 0 : 1) || String(a.pane).localeCompare(String(c.pane)); }); }
  function drawUnified(b, o) {
    o = o || {}; frame(b, 0, o); var rows = unifiedRows();
    fleetTable(b, 1, o.disconnected ? 4 : 3, b.w - 2, b.h - 8, o.sel == null ? rows.indexOf(S[1]) : o.sel, UCOLS, true, rows);
    footer(b, [["Source ", "dim"], ["herdr", "acc"], [" + ", "dim"], ["pi jsonl", "acc"], ["  Sort ", "dim"], ["pane", "fg"], ["  " + rows.length + " rows", "dim"]],
      [["↵", "inspect"], ["/", "search"], ["f", "filter"], ["s", "sort"], ["a", "actions"], ["?", "help"], ["q", "quit"]]);
  }
  function drawSplit(b, o) {
    o = o || {}; frame(b, 0, o); var x = 3, y = 3;
    segs(b, x, y, [["PI SESSIONS ", "acc", "bold"], ["(" + S.length + ")", "dim"], ["  detail from pi session JSONL", "dim"]]);
    fleetTable(b, 1, y + 1, b.w - 2, S.length + 1, 1, PCOLS, true, S);
    var y2 = y + S.length + 3;
    segs(b, x, y2, [["OTHER HARNESSES · herdr ", "acc", "bold"], ["(" + X.length + ")", "dim"], ["  herdr pane data only", "dim"]]);
    fleetTable(b, 1, y2 + 1, b.w - 2, X.length + 1, -1, XCOLS, false, X);
    footer(b, [["Source ", "dim"], ["herdr", "acc"], [" + ", "dim"], ["pi jsonl", "acc"], ["  " + S.length + " + " + X.length + " rows", "dim"]],
      [["⇥", "section"], ["↵", "inspect"], ["/", "search"], ["f", "filter"], ["?", "help"]]);
  }
  function herdrStatus(s) { return s.st === "ACTIVE" ? "working" : s.st === "BLOCKED" ? "blocked" : "idle"; }
  function drawPanes(b, o) {
    o = o || {}; frame(b, 6, o); var rows = unifiedRows().map(function (s) { return isPi(s) ? Object.assign({}, s, { hs: s.pane ? herdrStatus(s) : "—", label: s.last, cwd: "—" }) : s; });
    fleetTable(b, 1, 3, b.w - 2, b.h - 8, 1, XCOLS, true, rows);
    footer(b, [["Panes ", "dim"], ["herdr", "acc"], ["  pi rows: ↵ opens Fleet detail", "dim"]], [["↵", "open"], ["/", "search"], ["?", "help"]]);
  }
  function drawTree(b, o) {
    o = o || {}; frame(b, 0, o); var y = 3, x = 3, byM = {};
    unifiedRows().forEach(function (s) { (byM[s.m] = byM[s.m] || []).push(s); });
    b.put(x, y, "HERDR TREE", "dim", "bold"); b.put(48, y, "AGT    TASK/RUN  MODEL            COST LAST", "dim", "bold"); y++;
    Object.keys(byM).forEach(function (m) {
      if (y >= b.h - 4) return; b.put(x, y++, "▾ " + m, "fg", "bold");
      var byW = {}; byM[m].forEach(function (s) { var k = s.ws || "(no pane · jsonl only)"; (byW[k] = byW[k] || []).push(s); });
      Object.keys(byW).forEach(function (w) {
        if (y >= b.h - 4) return; b.put(x + 2, y++, "▾ " + w, "mut");
        byW[w].forEach(function (s) {
          if (y >= b.h - 4) return; var on = s === S[1];
          if (on) { b.bgfill(1, y, b.w - 2, 1, "selbg"); b.put(1, y, "▸", "acc", "bold"); }
          b.put(x + 4, y, "└ ", "line"); stGlyph(b, x + 6, y, s); b.put(x + 8, y, fit((s.pane ? s.pane.split(":")[1] + " " : "") + sid(s), 36), on ? "acc" : "fg", on ? "bold" : "");
          b.put(48, y, fit(s.h, 6), isPi(s) ? "acc" : "mut"); b.put(55, y, fit(isPi(s) ? tr(s) : "—", 9), isPi(s) ? "fg" : "dim"); b.put(65, y, fit(isPi(s) ? s.model : "—", 15), isPi(s) ? "mut" : "dim");
          b.put(81, y, fit(money(s.cost), 6, "r"), "fg"); b.put(88, y, fit(isPi(s) ? s.last : herdrLast(s), b.w - 90), s.st === "BLOCKED" ? "err" : "mut"); y++;
        });
      });
    });
    footer(b, [["Tree ", "dim"], ["machine → workspace → pane", "fg"], ["  rows clipped", "warn"]], [["←/→", "collapse"], ["↵", "inspect"], ["?", "help"]]);
  }
  var PLACEMENT_DRAW = { unified_table: drawUnified, split_sections: drawSplit, panes_view: drawFleetPi, herdr_tree: drawTree };
  function drawFleet(b, o) { PLACEMENT_DRAW[PLACEMENT_DECISION.selected](b, o); }
  function drawFleetPi(b, o) {
    o = o || {}; frame(b, 0, o);
    fleetTable(b, 1, o.disconnected ? 4 : 3, b.w - 2, b.h - 8, o.sel == null ? 1 : o.sel, null, true);
    footer(b, [["Filter ", "dim"], ["all", "fg"], ["  Sort ", "dim"], ["last_event ↓", "fg"], ["  Group ", "dim"], ["none", "fg"], ["  " + S.length + " rows", "dim"]],
      [["↵", "inspect"], ["/", "search"], ["f", "filter"], ["s", "sort"], ["a", "actions"], ["?", "help"], ["q", "quit"]]);
  }

  // ---------- Session inspector ----------
  var ITABS = ["Summary", "Timeline", "Lineage", "Usage", "Decisions", "Evidence", "Raw refs"];
  function drawInspector(b, o) {
    o = o || {}; frame(b, 0, o); var s = S[1], LW = 40, RX = 1 + LW, RW = b.w - 1 - RX;
    var mini = [{ k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "sess", l: "SESSION", w: 18 }, { k: "m", l: "MACHINE", w: 8 }, { k: "age", l: "AGE", w: 4, a: "r" }];
    fleetTable(b, 1, 3, LW, b.h - 7, 1, mini, false);
    for (var j = 3; j < b.h - 3; j++) b.put(RX, j, "│", "acc");
    var x = RX + 2, y = 3;
    // header line: status | session | task/run | worker | workspace | provider/profile/model | age | freshness
    x = b.put(x, y, "! BLOCKED", "err", "bold"); x = b.put(x, y, " │ ", "line"); x = b.put(x, y, "1c03·test-runner", "acc", "bold");
    x = b.put(x, y, " │ ", "line"); x = b.put(x, y, "T-42/R-3", "fg"); x = b.put(x, y, " │ ", "line"); x = b.put(x, y, "om-26", "fg");
    x = b.put(x, y, " │ ", "line"); x = b.put(x, y, "~/work/pi-fleet", "mut");
    y = 4; x = RX + 2; x = b.put(x, y, "anthropic/an-m2/claude-opus-5-5·high", "mut"); x = b.put(x, y, " │ ", "line"); x = b.put(x, y, "age 4m", "fg");
    x = b.put(x, y, " │ ", "line"); b.put(x, y, "fresh 1s", "ok");
    b.put(RX, 5, "├" + rep("─", RW) , "acc"); b.put(b.w - 1, 5, "┤", "line");
    var t = o.tab || 0; tabs(b, RX + 2, 6, ITABS.map(function (n) { return [n]; }), t);
    b.put(RX + 1, 7, rep("─", RW - 1), "line");
    var cx = RX + 2, cy = 8;
    INSPECT[ITABS[t]](b, cx, cy, RW - 3, s);
    footer(b, [["Inspecting ", "dim"], ["1c03", "acc"], ["  pane ", "dim"], ["right", "fg"]],
      [["←/→", "tab"], ["Tab", "next view"], ["a", "actions"], ["y", "copy id"], ["Esc", "back"]]);
  }
  function section(b, x, y, w, title) { b.put(x, y, title, "acc", "bold"); b.put(x + Array.from(title).length + 1, y, rep("─", w - Array.from(title).length - 1), "line"); return y + 1; }
  function drawInspectorExternal(b) {
    frame(b, 0, {}); var rows = unifiedRows(), s = X[1], LW = 40, RX = 1 + LW, RW = b.w - 1 - RX;
    var mini = [{ k: "st", l: "ST", w: 2 }, { k: "agt", l: "AGT", w: 6 }, { k: "sess", l: "SESSION", w: 18 }, { k: "age", l: "AGE", w: 4, a: "r" }];
    fleetTable(b, 1, 3, LW, b.h - 7, rows.indexOf(s), mini, false, rows);
    for (var j = 3; j < b.h - 3; j++) b.put(RX, j, "│", "acc");
    var x = RX + 2; x = b.put(x, 3, "! BLOCKED", "err", "bold"); x = b.put(x, 3, " │ ", "line"); x = b.put(x, 3, sid(s), "acc", "bold"); x = b.put(x, 3, " │ ", "line"); x = b.put(x, 3, s.h, "fg"); x = b.put(x, 3, " │ ", "line"); b.put(x, 3, s.pane + " on " + s.m, "fg");
    b.put(RX + 2, 4, "source herdr only · status may be screen-detected (non-authoritative)", "warn");
    b.put(RX, 5, "├" + rep("─", RW), "acc"); b.put(b.w - 1, 5, "┤", "line");
    var cx = RX + 2, y = section(b, cx, 7, RW - 3, "HERDR");
    kv(b, cx, y++, "harness", s.h, "fg"); kv(b, cx, y++, "pane", s.pane + "  (workspace " + s.ws + " · tab " + s.tab + ")", "fg"); kv(b, cx, y++, "machine", s.m, "fg");
    kv(b, cx, y++, "agent_status", s.hs + "  → domain " + s.st, "err"); kv(b, cx, y++, "label", s.label, "fg"); kv(b, cx, y++, "cwd", s.cwd, "mut"); kv(b, cx, y++, "session ref", "id cd21… (codex)", "mut");
    y++; y = section(b, cx, y, RW - 3, "NOT AVAILABLE FOR NON-PI SESSIONS");
    var NA = ["task / run", "route · model", "usage · quota", "JEV decisions", "lineage"];
    for (var i = 0; i < NA.length; i++) kv(b, cx, y++, NA[i], "—  needs a pi session JSONL · not a Pi harness", "dim", 14, RW - 3);
    y++; y = section(b, cx, y, RW - 3, "SIGNALS");
    kv(b, cx, y++, "herdr tokens.summary", "⟳ 1 subagent (reviewer)", "fg", 21, RW - 3);
    footer(b, [["Inspecting ", "dim"], ["cd21", "acc"], ["  herdr-only", "warn"]], [["o", "open pane"], ["Tab", "next view"], ["y", "copy id"], ["Esc", "back"]]);
  }
  var INSPECT = {
    Summary: function (b, x, y, w, s) {
      var c2 = x + Math.floor(w / 2) + 1, hw = Math.floor(w / 2) - 1;
      var y1 = section(b, x, y, hw, "IDENTITY");
      kv(b, x, y1++, "pi_session_id", "1c03e9a2-55f1-7c0d-b8aa-91d3c2f04e17", "mut", 14, hw); kv(b, x, y1++, "parent", "91af·api-gateway", "fg", 14, hw); kv(b, x, y1++, "children", "none", "dim", 14, hw); kv(b, x, y1++, "purpose", "run protocol test suite", "fg", 14, hw); kv(b, x, y1++, "pi / gov", "0.71.2 / v7.2", "mut", 14, hw);
      var y2 = section(b, c2, y, hw, "ROUTE");
      kv(b, c2, y2++, "placement", "LOCAL", "fg", 14, hw); kv(b, c2, y2++, "worker", "om-26", "fg", 14, hw); kv(b, c2, y2++, "provider", "anthropic", "mut", 14, hw); kv(b, c2, y2++, "profile", "an-m2", "mut", 14, hw); kv(b, c2, y2++, "model·effort", "claude-opus-5-5·high", "mut", 14, hw);
      y = Math.max(y1, y2) + 1;
      y1 = section(b, x, y, w, "BLOCKER");
      b.put(x, y1, "TEST_FAILURE", "err", "bold"); b.put(x + 14, y1++, "3 failing in protocol::wire · since 13:58:02 (4m)", "fg");
      kv(b, x, y1++, "evidence", "ev:cargo-test#4471  ev:diff#88", "acc", 14, hw);
      y = y1 + 1;
      y1 = section(b, x, y, hw, "SUPERVISION"); y2 = section(b, c2, y, hw, "JEV");
      kv(b, x, y1++, "last event", "13:58:02 tool_result (fail)", "fg", 14, hw); kv(b, x, y1++, "next deadline", "14:06:00 · in 3m49s", "warn", 14, hw); kv(b, x, y1++, "process", "pid 51822 · healthy", "ok", 14, hw);
      kv(b, c2, y2++, "decision", "dec_7ad9 · conf 0.91", "acc", 14, hw); kv(b, c2, y2++, "lease", "lse_2c81 · valid 41m", "ok", 14, hw); kv(b, c2, y2++, "fallback", "no", "mut", 14, hw);
      y = Math.max(y1, y2) + 1;
      y1 = section(b, x, y, w, "USAGE");
      kv(b, x, y1, "tokens in/out", "412k / 9.8k  cache r 2.1M", "fg", 14, hw); b.put(c2, y1, "cost ", "dim"); b.put(c2 + 5, y1, "$0.88", "fg"); y1++;
      b.put(x, y1, fit("quota an-m2", 14), "dim"); gauge(b, x + 14, y1, 24, 0.18, "warn"); b.put(x + 39, y1, "≈18%  resets 16:00 · ESTIMATED", "warn");
      y = y1 + 1;
      y1 = section(b, x, y, w, "SIGNALS");
      b.put(x, y1, "? 1", "err", "bold"); b.put(x + 6, y1++, "open question · \"Ship the wire fixture?\"", "fg");
      b.put(x, y1, "⟳ 1", "acc"); b.put(x + 6, y1++, "subagent running (reviewer) · 3 seen in 24h", "fg");
      b.put(x, y1, "✦ —", "dim"); b.put(x + 6, y1++, "no prompt suggestion pending", "dim");
      b.put(x, y1, "→ —", "dim"); b.put(x + 6, y1, "next action: none decided yet", "dim");
      var yd = section(b, c2, y, hw, "DELIVERABLE");
      b.put(c2, yd, TOKENS.deliverable.glyph + " JIRA", TOKENS.deliverable.fg, TOKENS.deliverable.mod);
      b.put(c2 + 8, yd++, "atlassian createJiraIssue", "fg");
      kv(b, c2, yd, "matched", "newest of the last 8 tool calls", "mut", 14, hw);
    },
    Timeline: function (b, x, y, w) {
      var ev = [["13:54:10", "STATUS", "ok", "started · route an-m2/claude-opus-5-5"], ["13:54:12", "DECISION_REF", "acc", "dec_7ad9 route selected (0.91)"], ["13:55:40", "TOOL", "mut", "bash cargo test -p pi-fleet-protocol"],
        ["13:57:51", "EVIDENCE", "mut", "ev:cargo-test#4471 · 41 passed 3 failed"], ["13:58:02", "BLOCKER", "err", "TEST_FAILURE protocol::wire::roundtrip_*"], ["13:58:03", "REQUEST", "warn", "→ 91af: need fixture for msgpack envelope"], ["14:01:20", "HANDOFF", "dim", "pending · no reply from 91af"]];
      y = section(b, x, y, w, "ACTIVITY  newest last");
      for (var i = 0; i < ev.length; i++) { b.put(x, y, ev[i][0], "dim"); b.put(x + 10, y, fit(ev[i][1], 13), ev[i][2], "bold"); b.put(x + 24, y, fit(ev[i][3], w - 24), "fg"); y++; }
    },
    Lineage: function (b, x, y, w) {
      y = section(b, x, y, w, "LINEAGE"); var L = [["G-7 ", "fleet console v1", "mut"], ["└─ T-42 ", "hub protocol", "fg"], ["   └─ R-3 ", "run 3 · started 13:31", "fg"], ["      ├─ ● 91af·api-gateway ", "parent", "ok"], ["      │  ├─ ● 2b7d·scout ", "fork", "ok"], ["      │  └─ ! 1c03·test-runner ", "this session", "err"]];
      for (var i = 0; i < L.length; i++) { var e = b.put(x, y, L[i][0], L[i][2]); b.put(e, y, L[i][1], "dim"); y++; }
    },
    Usage: function (b, x, y, w) {
      y = section(b, x, y, w, "TOKENS"); kv(b, x, y++, "input", "412,118", "fg"); kv(b, x, y++, "output", "9,804", "fg"); kv(b, x, y++, "cache read", "2,104,330", "mut"); kv(b, x, y++, "cache write", "88,210", "mut"); kv(b, x, y++, "est. cost", "$0.88", "fg"); y++;
      y = section(b, x, y, w, "QUOTA"); b.put(x, y, fit("an-m2", 14), "dim"); gauge(b, x + 14, y, 30, 0.18, "warn"); b.put(x + 46, y, "≈18% · ESTIMATED · resets 16:00", "warn");
    },
    Decisions: function (b, x, y, w) {
      y = section(b, x, y, w, "JEV DECISIONS FOR THIS SESSION"); var d = DECISIONS[0];
      kv(b, x, y++, "dec_7ad9", d.q, "fg"); kv(b, x, y++, "selected", d.opt, "acc"); kv(b, x, y++, "confidence", "0.91  margin 0.34", "ok"); kv(b, x, y++, "reasons", d.reasons.join(" · "), "mut"); kv(b, x, y++, "lease", "lse_2c81 · scope test:T-42/R-3 · valid 41m", "fg");
    },
    Evidence: function (b, x, y, w) {
      y = section(b, x, y, w, "EVIDENCE REFS"); var E = [["ev:cargo-test#4471", "TEST", "41 passed · 3 failed"], ["ev:diff#88", "GIT", "crates/protocol/src/lib.rs +14 −3"], ["ev:files#12", "FILES", "3 changed"]];
      for (var i = 0; i < E.length; i++) { b.put(x, y, fit(E[i][0], 22), "acc"); b.put(x + 22, y, fit(E[i][1], 7), "dim", "bold"); b.put(x + 29, y++, E[i][2], "fg"); }
    },
    "Raw refs": function (b, x, y, w) {
      y = section(b, x, y, w, "RAW SOURCE REFERENCES  (no secrets)");
      kv(b, x, y++, "herdr pane", "w2:p2 · agent_session kind=path (join key)", "mut"); kv(b, x, y++, "jsonl", "om-26:~/.pi/agent/sessions/…/1c03e9a2.jsonl", "mut"); kv(b, x, y++, "offset", "line 1184 · seq 10422", "mut"); kv(b, x, y++, "agent stream", "om-26/boot-4f1e · cursor 981219", "mut"); kv(b, x, y++, "source", "pi_session_jsonl_v3 + pi_rpc_v1", "mut");
    }
  };

  // ---------- Machines ----------
  function drawMachines(b, o) {
    o = o || {}; frame(b, 1, o); var x = 3, y = 3;
    var H = [["ST", 2], ["WORKER", 9], ["HOST", 15], ["PI", 7], ["HEARTBEAT", 9], ["SESS", 4], ["ACT", 3], ["LOAD", 16], ["STATE", 12], ["CAPABILITIES", 0]];
    var cx = x, pos = []; for (var i = 0; i < H.length; i++) { var w = H[i][1] || b.w - 3 - cx; pos.push([cx, w]); b.put(cx, y, fit(H[i][0], w), "dim", "bold"); cx += w + 1; }
    for (var r = 0; r < WORKERS.length; r++) {
      var k = WORKERS[r], ks = ALL.filter(function (s) { return s.m === k.id; }), yy = y + 1 + r, off = !k.online, on = r === (o.sel == null ? 2 : o.sel);
      if (on) { b.bgfill(1, yy, b.w - 2, 1, "selbg"); b.put(1, yy, "▸", "acc", "bold"); }
      b.put(pos[0][0], yy, off ? "⊘" : k.maint ? "◐" : "●", off ? "err" : k.maint ? "warn" : "ok");
      b.put(pos[1][0], yy, fit(k.id, pos[1][1]), on ? "acc" : off ? "dim" : "fg", on ? "bold" : "");
      b.put(pos[2][0], yy, fit(k.host, pos[2][1]), "mut"); b.put(pos[3][0], yy, fit(k.pi, pos[3][1]), k.pi !== "0.71.2" ? "warn" : "mut");
      b.put(pos[4][0], yy, fit(k.hb + " ago", pos[4][1]), off ? "err" : "mut"); b.put(pos[5][0], yy, fit(String(ks.length), pos[5][1], "r"), "fg"); b.put(pos[6][0], yy, fit(String(ks.filter(function (s) { return s.st === "ACTIVE"; }).length), pos[6][1], "r"), "fg");
      gauge(b, pos[7][0], yy, 10, k.load, k.load > 0.7 ? "warn" : "acc"); if (k.load != null) b.put(pos[7][0] + 11, yy, Math.round(k.load * 100) + "%", "mut");
      b.put(pos[8][0], yy, fit(off ? "OFFLINE" : k.maint ? "MAINT·DRAIN" : "ONLINE", pos[8][1]), off ? "err" : k.maint ? "warn" : "ok", off ? "bold" : "");
      b.put(pos[9][0], yy, fit(k.caps, pos[9][1]), off ? "dim" : "mut");
    }
    var py = y + WORKERS.length + 2, pw = b.w - 4;
    block(b, 2, py, pw, b.h - py - 4, { focused: true, title: [["om-23", "acc", "bold"], [" · capability & freshness detail", "dim"]] });
    var ix = 4, iy = py + 1;
    kv(b, ix, iy++, "connection", "OFFLINE since 14:01:30 (41s) · last cursor 981190 · resume pending", "err");
    kv(b, ix, iy++, "sessions", "2 rows marked stale (~) in Fleet — not re-mapped to IDLE", "warn");
    kv(b, ix, iy++, "pi version", "0.70.9  (fleet majority 0.71.2) — rpc_v1 not advertised", "warn");
    iy++; b.put(ix, iy++, "NEGOTIATED CAPABILITIES", "acc", "bold");
    var caps = [["pi_session_jsonl_v3", true], ["pi_rpc_v1", false], ["session_fork", false], ["session_compact", false], ["session_abort", false], ["session_resume", false], ["profile_usage", false], ["process_metrics", false]];
    for (var c = 0; c < caps.length; c++) { var cxx = ix + (c % 4) * 26, cyy = iy + Math.floor(c / 4); b.put(cxx, cyy, caps[c][1] ? "✓ " : "· ", caps[c][1] ? "ok" : "dim"); b.put(cxx + 2, cyy, caps[c][0], caps[c][1] ? "fg" : "dim"); }
    footer(b, [[WORKERS.length + " workers", "fg"], [" · ", "dim"], [offline() + " offline", "err"], [" · ", "dim"], [WORKERS.filter(function (w) { return w.maint; }).length + " draining", "warn"]],
      [["↵", "sessions on worker"], ["r", "refresh"], ["a", "actions"], ["?", "help"]]);
  }

  // ---------- Lineage ----------
  function drawLineage(b, o) {
    o = o || {}; frame(b, 2, o); var x = 3, y = 4;
    var T = [
      [0, "▾ G-7", "fleet console v1", "fg", "bold"],
      [1, "▾ T-42", "hub protocol · 3 sessions · $4.50", "fg"],
      [2, "▾ R-3", "started 13:31 · active", "mut"],
      [3, "● 91af·api-gateway", "build · macmini · cx-p1 · 12m", "ok", "", 1],
      [4, "● 2b7d·scout", "fork · scout · macmini · 2m", "ok"],
      [4, "! 1c03·test-runner", "test · om-26 · BLOCKED TEST_FAILURE", "err", "bold", 0, true],
      [1, "▾ T-58", "store persistence · 1 session · $7.92", "fg"],
      [2, "▾ R-2", "started 13:20 · active", "mut"],
      [3, "● 77e0·rust-engineer", "build · om-26 · an-m2 · ~ lagging 9s", "ok"],
      [1, "▸ T-51", "review queue · 1 session (collapsed)", "mut"],
      [1, "▾ T-60", "TUI · 1 session", "fg"],
      [2, "▾ R-1", "started 13:15", "mut"],
      [3, "● c4f2·fleet-tui", "build · macmini · cx-p2 · 47m", "ok"],
      [0, "▾ unparented", "sessions with no resolvable task/parent", "orph", "bold"],
      [1, "? 0d4a·(unnamed)", "om-23 · parent 6e1b missing · ~ stale", "orph"],
      [0, "▾ other harnesses · herdr", "no lineage data (not Pi)", "mut", "bold"],
      [1, "● 951d·fleet-babysitter", "claude · w7:p1", "ok"],
      [1, "! cd21·codex-review", "codex · w2:p3 · herdr blocked", "err"],
      [1, "● 0b07·browser-mcp", "claude · w3:p2", "ok"],
      [1, "✓ 2e61·camdepot-reload", "claude · w4:pG · done", "ok"],
      [1, "○ 7a45·session-json", "claude · w1:pN", "mut"],
      [1, "· e946·opus-panes", "claude · w5:p5 · unknown", "dim"]
    ];
    var stack = [];
    for (var i = 0; i < T.length; i++) {
      var n = T[i], d = n[0], yy = y + i, last = true;
      for (var k = i + 1; k < T.length; k++) { if (T[k][0] < d) break; if (T[k][0] === d) { last = false; break; } }
      stack[d] = last; var pre = "";
      for (var lv = 1; lv < d; lv++) pre += stack[lv] ? "   " : "│  ";
      if (d > 0) pre += last ? "└─ " : "├─ ";
      var sel = n[6]; if (sel) { b.bgfill(1, yy, b.w - 2, 1, "selbg"); b.put(1, yy, "▸", "acc", "bold"); }
      var ex = b.put(x, yy, pre, "line");
      var head = n[1], g = head.charAt(0), isSess = "●!?×◇○·✓➤".indexOf(g) >= 0;
      if (isSess) { ex = b.put(ex, yy, g, n[3], n[4]); ex = b.put(ex, yy, head.slice(1), sel ? "acc" : "fg", sel ? "bold" : ""); }
      else ex = b.put(ex, yy, head, n[3], n[4]);
      b.put(Math.max(ex + 2, 44), yy, n[2], n[3] === "err" ? "err" : n[3] === "orph" ? "orph" : "dim");
    }
    footer(b, [["Tree ", "dim"], ["Goal → Task → Run → parent → forks", "fg"]], [["←/→", "collapse/expand"], ["↵", "inspect"], ["t", "toggle tree"], ["?", "help"]]);
  }

  // ---------- Blocked ----------
  function drawBlocked(b, o) {
    o = o || {}; frame(b, 3, o); var x = 3, y = 3;
    var cols = [[2, ""], [20, "SESSION"], [18, "CODE"], [44, "SUMMARY"], [5, "SINCE"], [0, "EVIDENCE"]];
    var cx = x, pos = []; for (var i = 0; i < cols.length; i++) { var w = cols[i][0] || b.w - 3 - cx; pos.push([cx, w]); b.put(cx, y, fit(cols[i][1], w), "dim", "bold"); cx += w + 1; }
    y++; var row = 0, selRow = o.sel == null ? 0 : o.sel;
    for (var g = 0; g < G.length; g++) {
      var grp = G[g]; b.put(x, y, grp[0], grp[1], "bold"); b.put(x + Array.from(grp[0]).length + 1, y, "(" + grp[2].length + ")", "dim");
      b.put(x + Array.from(grp[0]).length + 5, y, rep("─", b.w - 8 - Array.from(grp[0]).length - 3), "line"); y++;
      for (var r = 0; r < grp[2].length; r++, row++, y++) {
        var it = grp[2][r], on = row === selRow;
        if (on) { b.bgfill(1, y, b.w - 2, 1, "selbg"); b.put(1, y, "▸", "acc", "bold"); }
        b.put(pos[0][0], y, it[0], it[1], "bold"); b.put(pos[1][0], y, fit(it[2], pos[1][1]), on ? "acc" : "fg", on ? "bold" : "");
        b.put(pos[2][0], y, fit(it[3], pos[2][1]), grp[1] === "dim" ? "mut" : grp[1], "bold"); b.put(pos[3][0], y, fit(it[4], pos[3][1]), "fg");
        b.put(pos[4][0], y, fit(it[5], pos[4][1], "r"), "mut"); b.put(pos[5][0], y, fit(it[6], pos[5][1]), "acc");
      }
    }
    footer(b, [[carriers() + " carriers ", "fg"], ["across " + carrierSessions() + " sessions", "dim"]], [["↵", "inspect"], ["e", "evidence"], ["a", "actions"], ["?", "help"]]);
  }

  // ---------- Decisions ----------
  function drawDecisions(b, o) {
    o = o || {}; frame(b, 4, o); var x = 3, y = 3, sel = o.sel == null ? 2 : o.sel;
    var cols = [[9, "DECISION"], [44, "QUESTION"], [22, "SELECTED"], [5, "CONF"], [6, "MARGIN"], [3, "FB"], [0, "SESSION/TASK"]];
    var cx = x, pos = []; for (var i = 0; i < cols.length; i++) { var w = cols[i][0] || b.w - 3 - cx; pos.push([cx, w]); b.put(cx, y, fit(cols[i][1], w, i === 3 || i === 4 ? "r" : ""), "dim", "bold"); cx += w + 1; }
    for (var r = 0; r < DECISIONS.length; r++) {
      var d = DECISIONS[r], yy = y + 1 + r, on = r === sel;
      if (on) { b.bgfill(1, yy, b.w - 2, 1, "selbg"); b.put(1, yy, "▸", "acc", "bold"); }
      b.put(pos[0][0], yy, fit(d.id, pos[0][1]), on ? "acc" : "mut", on ? "bold" : ""); b.put(pos[1][0], yy, fit(d.q, pos[1][1]), "fg");
      b.put(pos[2][0], yy, fit(d.opt, pos[2][1]), "acc"); b.put(pos[3][0], yy, fit(d.conf.toFixed(2), pos[3][1], "r"), d.conf < 0.7 ? "warn" : "ok");
      b.put(pos[4][0], yy, fit(d.margin.toFixed(2), pos[4][1], "r"), d.margin < 0.1 ? "warn" : "mut");
      b.put(pos[5][0], yy, d.fb ? "yes" : " no", d.fb ? "warn" : "dim", d.fb ? "bold" : ""); b.put(pos[6][0], yy, fit(d.sess + " · " + d.task, pos[6][1]), "mut");
    }
    var d2 = DECISIONS[sel], py = y + DECISIONS.length + 2;
    block(b, 2, py, b.w - 4, b.h - py - 4, { focused: true, title: [[d2.id, "acc", "bold"], [" · decision detail", "dim"]], right: [d2.fb ? ["FALLBACK USED", "warn", "bold"] : ["no fallback", "dim"]] });
    var ix = 4, iy = py + 1;
    kv(b, ix, iy++, "question", d2.q, "fg"); kv(b, ix, iy++, "selected", d2.opt, "acc");
    b.put(ix, iy, fit("confidence", 14), "dim"); gauge(b, ix + 14, iy, 30, d2.conf, d2.conf < 0.7 ? "warn" : "ok"); b.put(ix + 46, iy++, d2.conf.toFixed(2) + "   margin " + d2.margin.toFixed(2) + (d2.margin < 0.1 ? "  (narrow)" : ""), d2.margin < 0.1 ? "warn" : "mut");
    kv(b, ix, iy++, "reason codes", d2.reasons.join(" · "), "mut");
    kv(b, ix, iy++, "missing ctx", d2.missing.length ? d2.missing.join(" · ") : "none", d2.missing.length ? "warn" : "dim");
    kv(b, ix, iy++, "affects", "session " + d2.sess + " · task " + d2.task, "fg");
    footer(b, [[DECISIONS.length + " latest", "fg"], [" · " + DECISIONS.filter(function (d) { return d.fb; }).length + " fallback", "warn"]], [["↵", "open session"], ["y", "copy id"], ["?", "help"]]);
  }

  // ---------- Usage ----------
  function drawUsage(b, o) {
    o = o || {}; frame(b, 5, o); var x = 3, y = 3, LW = 56;
    b.put(x, y, "GROUP BY ", "dim"); tabs(b, x + 9, y, [["profile"], ["machine"], ["provider"], ["model"], ["task"], ["session"]], 0); y += 2;
    // profile metadata (provider, reset); sessions/cost/quota are derived from S
    var PM = [["cx-p1", "openai", "18:00"], ["cx-p2", "openai", "18:00"], ["an-m2", "anthropic", "16:00"], ["or-1", "openrouter", "—"]];
    var P = PM.map(function (m) { var ss = S.filter(function (s) { return s.prof === m[0]; }); return [m[0], m[1], ss.length, sum(ss, function (s) { return s.cost; }), ss[0].q, ss[0].qc, m[2]]; });
    var cols = [[8, "PROFILE"], [11, "PROVIDER"], [4, "SESS"], [8, "COST"], [0, "QUOTA REMAINING"]];
    var cx = x, pos = []; for (var i = 0; i < cols.length; i++) { var w = cols[i][0] || 60; pos.push([cx, w]); b.put(cx, y, fit(cols[i][1], w, i === 2 || i === 3 ? "r" : ""), "dim", "bold"); cx += w + 1; }
    for (var r = 0; r < P.length; r++) {
      var p = P[r], yy = y + 1 + r;
      b.put(pos[0][0], yy, fit(p[0], 8), "fg"); b.put(pos[1][0], yy, fit(p[1], 11), "mut"); b.put(pos[2][0], yy, fit(String(p[2]), 4, "r"), "fg"); b.put(pos[3][0], yy, fit(money(p[3]), 8, "r"), p[3] > 8 ? "warn" : "fg");
      var qf = p[4] == null ? "dim" : p[4] < 0.25 ? "warn" : "acc"; gauge(b, pos[4][0], yy, 30, p[4], qf);
      b.put(pos[4][0] + 31, yy, (p[4] == null ? "?" : TOKENS.quota_confidence[p[5]] + fit(Math.round(p[4] * 100) + "%", 4, "r")) + "  " + fit(p[5], 9) + "  resets " + p[6], qf === "acc" ? "mut" : qf);
    }
    y += P.length + 3;
    var half = Math.floor((b.w - 6) / 2);
    block(b, 2, y, half, b.h - y - 4, { title: [["TOKENS · last 24h", "fg", "bold"]] });
    block(b, 3 + half, y, b.w - 5 - half, b.h - y - 4, { title: [["TOP SESSIONS BY COST", "fg", "bold"]] });
    var ty = y + 1, tx = 4, M = [["input", 1840221, "fg"], ["output", 61402, "fg"], ["cache read", 9410332, "mut"], ["cache write", 402118, "mut"]];
    for (var m = 0; m < M.length; m++) { kv(b, tx, ty, M[m][0], fit(M[m][1].toLocaleString("en-US"), 11, "r"), M[m][2]); gauge(b, tx + 27, ty++, half - 30, M[m][1] / 9410332, "acc"); }
    ty++; kv(b, tx, ty, "est. cost", fit(money(sum(S, function (s) { return s.cost; })), 11, "r"), "fg"); b.put(tx + 27, ty, fit("≈ " + count(function (s) { return s.q == null; }) + " sessions UNKNOWN quota", half - 30), "dim");
    var top = S.slice().sort(function (a, c) { return c.cost - a.cost; }).slice(0, 5), sx = 5 + half;
    for (var t = 0; t < top.length; t++) { var s = top[t]; stGlyph(b, sx, y + 1 + t, s); b.put(sx + 2, y + 1 + t, fit(sid(s), 20), "fg"); b.put(sx + 23, y + 1 + t, fit(money(s.cost), 6, "r"), s.cost > 5 ? "warn" : "fg"); gauge(b, sx + 31, y + 1 + t, b.w - sx - 35, s.cost / top[0].cost, s.cost > 5 ? "warn" : "acc"); }
    footer(b, [["Totals are aggregates of ", "dim"], ["UsageSummary", "fg"], [" · = exact  ≈ estimated  ? unknown", "dim"]], [["g", "group"], ["s", "sort"], ["?", "help"]]);
  }

  // ---------- Overlays ----------
  function modal(b, w, h, o) { var x = Math.floor((b.w - w) / 2), y = Math.floor((b.h - h) / 2); b.clear(x, y, w, h, "panel"); block(b, x, y, w, h, o); b.bgfill(x, y, w, h, "panel"); return [x, y]; }
  function drawActions(b, o) {
    drawFleet(b, { sel: 1 }); b.dimAll();
    var p = modal(b, 96, 16, { focused: true, title: [["Actions", "fg", "bold"], [" · 1c03·test-runner on om-26", "mut"]], bottom: [["↑↓", "acc", "bold"], [" select  ", "mut"], ["↵", "acc", "bold"], [" choose  ", "mut"], ["Esc", "acc", "bold"], [" close", "mut"]] });
    var x = p[0] + 2, y = p[1] + 2, A = TOKENS.authorization;
    var rows = [
      ["inspect", "DIRECT_READ_ONLY", "open session inspector"], ["copy canonical id", "DIRECT_READ_ONLY", "1c03e9a2-55f1-…"], ["request snapshot", "DIRECT_READ_ONLY", "hub refresh for om-26"],
      ["compact context", "GOVERNED", "needs dec + lease · cap session_compact ✓"], ["fork session", "GOVERNED", "needs dec + lease · cap session_fork ✓"], ["send typed message", "GOVERNED", "REQUEST/HANDOFF via JEV"],
      ["resume session", "UNSUPPORTED", "om-26 lacks session_resume (pi 0.71.2)"],
      ["pause", "EMERGENCY_OVERRIDE", "human id + audit ref · confirm step"], ["kill", "EMERGENCY_OVERRIDE", "human id + audit ref · type session id"]
    ];
    var sel = o && o.sel != null ? o.sel : 3;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], a = A[r[1]], yy = y + i + (i >= 3 ? 1 : 0) + (i >= 6 ? 1 : 0) + (i >= 7 ? 1 : 0), on = i === sel;
      if (on) { b.bgfill(p[0] + 1, yy, 94, 1, "selbg"); b.put(p[0] + 1, yy, "▸", "acc", "bold"); }
      b.put(x, yy, fit(r[0], 20), r[1] === "UNSUPPORTED" ? "dim" : on ? "acc" : "fg", on ? "bold" : "");
      b.put(x + 21, yy, fit(a.label, 29), a.fg, a.mod || ""); b.put(x + 51, yy, fit(r[2], 41), r[1] === "UNSUPPORTED" ? "dim" : "mut");
    }
  }
  function drawHelp(b) {
    drawFleet(b, { sel: 1 }); b.dimAll();
    var p = modal(b, 84, 26, { focused: true, title: [["Help", "fg", "bold"], [" · keyboard", "mut"]], bottom: [["Esc", "acc", "bold"], [" close", "mut"]] });
    var K1 = [["j/k ↑↓", "move"], ["↵", "inspect"], ["Tab/⇧Tab", "next / prev view"], ["/", "search"], ["f", "filter palette"], ["s", "sort palette"], ["g", "group palette"], ["w", "resize columns"], ["Esc", "close pane / back"], ["?", "help"], ["q", "quit"]];
    var K2 = [["t", "lineage tree"], ["m", "machines"], ["b", "blocked"], ["d", "decisions"], ["u", "usage"], ["r", "request snapshot"], ["y", "copy canonical id"], ["o", "open pane · or click it"], ["a", "action palette"]];
    var x = p[0] + 3, y = p[1] + 2; b.put(x, y, "NAVIGATE", "acc", "bold"); b.put(x + 40, y, "VIEWS & ACTIONS", "acc", "bold");
    for (var i = 0; i < K1.length; i++) { b.put(x, y + 2 + i, fit(K1[i][0], 10), "acc", "bold"); b.put(x + 11, y + 2 + i, K1[i][1], "fg"); }
    for (var j = 0; j < K2.length; j++) { b.put(x + 40, y + 2 + j, fit(K2[j][0], 10), "acc", "bold"); b.put(x + 51, y + 2 + j, K2[j][1], "fg"); }
    var gy = y + 3 + Math.max(K1.length, K2.length); b.put(x, gy, "GLYPHS", "acc", "bold");
    var GL = [["●", "ok", "active"], ["○", "mut", "idle"], ["✓", "ok", "done"], ["!", "err", "blocked/failed"], ["×", "fail", "aborted"], ["◇", "dim", "archived"], ["?", "orph", "orphan"], ["·", "dim", "status unknown"], ["➤", "acc", "deliverable"], ["~", "warn", "lagging/stale (FR)"], ["⊘", "err", "offline worker"], ["AGT", "acc", "harness (herdr)"]];
    for (var g = 0; g < GL.length; g++) { var gx = x + (g % 4) * 19, gyy = gy + 2 + Math.floor(g / 4); b.put(gx, gyy, GL[g][0], GL[g][1], "bold"); b.put(gx + Array.from(GL[g][0]).length + 1, gyy, GL[g][2], "fg"); }
    b.put(x, gy + 6, "Destructive actions are never bound to a single unconfirmed key.", "dim");
  }
  function drawFilter(b) {
    drawFleet(b, { sel: 1 }); b.dimAll();
    var p = modal(b, 70, 17, { focused: true, title: [["Filter", "fg", "bold"]], bottom: [["space", "acc", "bold"], [" toggle  ", "mut"], ["↵", "acc", "bold"], [" apply  ", "mut"], ["Esc", "acc", "bold"], [" cancel", "mut"]] });
    var x = p[0] + 3, y = p[1] + 2;
    b.put(x, y, "/ ", "acc", "bold"); b.put(x + 2, y, "om-26", "fg"); b.put(x + 7, y, "▏", "acc"); b.put(x + 30, y, "ids · names · paths · tasks · blockers", "dim");
    var F = [["status", ["active", 1], ["idle", 0], ["blocked", 1], ["failed", 0], ["archived", 0], ["orphan", 0]], ["freshness", ["stale", 0]], ["placement", ["local", 0], ["cloud", 0]],
      ["pressure", ["high-cost", 0], ["quota-pressure", 0], ["unreconciled", 0]], ["relation", ["parent", 0], ["child", 0]], ["scope", ["task", 0], ["run", 0], ["worker", 0], ["account", 0], ["provider", 0], ["model", 0], ["role", 0]]];
    for (var i = 0; i < F.length; i++) {
      var yy = y + 2 + i * 2, xx = x + 12; b.put(x, yy, F[i][0], "dim");
      for (var k = 1; k < F[i].length; k++) { var on = F[i][k][1]; var lbl = (on ? "[x] " : "[ ] ") + F[i][k][0]; if (xx + lbl.length > p[0] + 66) { yy++; xx = x + 12; } b.put(xx, yy, lbl, on ? "acc" : "mut", on ? "bold" : ""); xx += lbl.length + 2; }
    }
  }

  // Sort / Group palettes: same modal pattern as Filter; one radio choice, cursor ▸ on the focused option.
  function radioPalette(b, title, groups, cur, notes) {
    var rows = 0; for (var g = 0; g < groups.length; g++) rows += groups[g][2] ? 1 : groups[g][1].length;
    var h = 4 + rows + (groups.length - 1) + (notes.length ? notes.length + 1 : 0);
    drawFleet(b, { sel: 1 }); b.dimAll();
    var p = modal(b, 70, h, { focused: true, title: [[title, "fg", "bold"]], bottom: [["j/k", "acc", "bold"], [" move  ", "mut"], ["space", "acc", "bold"], [" select  ", "mut"], ["↵", "acc", "bold"], [" apply  ", "mut"], ["Esc", "acc", "bold"], [" cancel", "mut"]] });
    var x = p[0] + 3, y = p[1] + 2;
    for (var g = 0; g < groups.length; g++) {
      var G = groups[g], inline = G[2], xx = x + 14; b.put(x, y, G[0], "dim");
      for (var i = 0; i < G[1].length; i++) {
        var o = G[1][i];
        if (g === cur[0] && i === cur[1]) b.put(xx - 2, y, "▸", "acc", "bold");
        b.put(xx, y, (o[1] ? "(•) " : "( ) ") + o[0], o[1] ? "acc" : "mut", o[1] ? "bold" : "");
        if (inline) { xx += 4 + Array.from(o[0]).length + 4; continue; }
        if (o[2]) b.put(x + 34, y, o[2], "dim");
        y++;
      }
      if (inline) y++;
      y++;
    }
    for (var n = 0; n < notes.length; n++) b.put(x, y + n, notes[n], "dim");
  }
  function drawSort(b) {
    radioPalette(b, "Sort", [
      ["by", [["pane", 1, "herdr · default"], ["space", 0, "herdr sidebar order"], ["changed", 0, "herdr state change · all"], ["session", 0], ["harness", 0], ["status", 0, "herdr agent_status"], ["age", 0], ["last_event", 0, "pi only"], ["cost", 0, "pi only"], ["quota", 0, "pi only"], ["machine", 0], ["model", 0, "pi only"]]],
      ["direction", [["ascending ↑", 1], ["descending ↓", 0]], true]
    ], [0, 5], ["pi only: non-Pi rows have no jsonl value and sort last as —"]);
  }
  function drawGroup(b) {
    radioPalette(b, "Group", [
      ["group by", [["none", 1, "default"], ["harness", 0, "same sections as Placement B"], ["space", 0, "herdr space label · sidebar order"], ["machine", 0], ["status", 0], ["model", 0, "pi only"], ["task", 0, "pi only"], ["provider", 0, "pi only"]]]
    ], [0, 1], ["groups render as section rules inside the Fleet table;", "the default layout stays Jev " + PLACEMENT_DECISION.decision_id]);
  }

  // Column resize mode (w): focused column header = acc rev; acc │ guide on its right edge; widths persist on ↵.
  function colLayout(cols, x, w) {
    var cx = x + 2, pos = {}, fixed = cols.reduce(function (n, c) { return n + c.w + 1; }, 0);
    cols.forEach(function (c) { var cw = c.w || Math.max(6, w - 3 - fixed); pos[c.k] = [cx, cw]; cx += cw + 1; });
    return pos;
  }
  // full_fit_cap96 (Jev dec_27e9…): design widths at <=120 cols; wider, grow sess → m → model to the longest cell (p100), capped, LAST >= last_min.
  function cellText(s, k) { return k === "sess" ? sid(s) : k === "model" ? (isPi(s) ? s.model : "—") : String(s[k] == null ? "—" : s[k]); }
  function maxLen(list) { return list.reduce(function (m, x) { return Math.max(m, x); }, 0); }
  // Wide frames add SPACE and TAB after AGT (tokens.columns.wide); the designed 120-col layout is untouched.
  // Signals: the SIG column and the inspector section share one state function, so a store that was
  // read and is empty (none), a harness that has no jsonl (n/a) and a store that failed (unreadable)
  // are never drawn as each other.
  function sigState(s) {
    if (!isPi(s) || !s.jl) return "not_applicable";
    if (s.qopen == null || s.sub == null) return "unreadable";
    return (s.qopen > 0 || s.sub > 0 || s.subrec > 0 || s.sug || s.next) ? "pending" : "none";
  }
  function sigMarks(s) {
    var m = [];
    if (s.qopen > 0) m.push(["?" + s.qopen, "err", "bold"]);
    if (s.sub > 0) m.push(["⟳" + s.sub, "acc", ""]);
    else if (s.subrec > 0) m.push(["⟳+" + s.subrec, "mut", ""]);
    if (s.sug) m.push(["✦", "warn", ""]);
    if (s.next) m.push(["→", "acc", ""]);
    return m;
  }
  function sigCell(b, x, y, w, s) {
    var st = sigState(s), SS = TOKENS.signals.states;
    if (st === "not_applicable") { b.put(x, y, fit(SS.not_applicable.glyph, w), SS.not_applicable.fg); return; }
    if (st === "unreadable") { b.put(x, y, SS.unreadable.glyph, SS.unreadable.fg, "bold"); return; }
    if (st === "none") { b.put(x, y, SS.none.glyph, SS.none.fg); return; }
    var m = sigMarks(s), cx = x;
    for (var i = 0; i < m.length; i++) { if (cx - x >= w) break; cx = b.put(cx, y, m[i][0], m[i][1], m[i][2]); cx = b.put(cx, y, " ", "dim"); }
  }
  // deliverable classifier: the NEWEST matching call in the newest 8 tool calls decides the kind.
  function classifyDeliverable(call) {
    if (!call) return null;
    var c = call.toLowerCase();
    if (/gh release|\bgit tag|npm publish|release script|cargo release/.test(c)) return "RELEASE";
    if (/gh pr merge|\bgit merge|\bgit push\b|push to main/.test(c)) return "MERGE";
    if (/createjiraissue|editjiraissue|addcommenttojiraissue|transitionjiraissue/.test(c)) return "JIRA";
    if (/createconfluencepage|updateconfluencepage|createconfluenceinlinecomment|createconfluencefootercomment/.test(c)) return "CONFLUENCE";
    if (/deploy|reload|docker .*\bup\b|kubectl apply|systemctl restart/.test(c)) return "DEPLOY";
    return null;
  }
  function wideCols(cols, inner) {
    var W = TOKENS.columns.wide, out = cols.slice();
    if (inner + 2 <= TOKENS.columns.design_width_cols) return out;
    var at = out.map(function (c) { return c.k; }).indexOf(W.after) + 1;
    var add = [{ k: "space", l: "SPACE", w: W.cols.space }, { k: "tab", l: "TAB", w: W.cols.tab }];
    // JIRA then SIG join only when this terminal has room for them and LAST keeps its minimum.
    if (inner + 2 >= W.min_cols.jira) add.push({ k: "jira", l: "JIRA", w: W.cols.jira });
    if (inner + 2 >= W.min_cols.sig) add.push({ k: "sig", l: "SIG", w: W.cols.sig });
    Array.prototype.splice.apply(out, [at, 0].concat(add));
    return out;
  }
  function contentFit(cols, rows, inner) {
    var C = TOKENS.columns, out = cols.map(function (c) { return Object.assign({}, c); });
    if (inner + 2 <= C.design_width_cols) return out;
    var used = out.reduce(function (n, c) { return n + c.w + 1; }, 0), spare = inner - 3 - used - C.content_fit.last_min;
    C.content_fit.grow_order.forEach(function (k) {
      var c = out.filter(function (x) { return x.k === k; })[0]; if (!c || spare <= 0) return;
      var want = Math.min(C.content_fit.caps[k], maxLen(rows.map(function (s) { return Array.from(cellText(s, k)).length; })));
      var add = Math.max(0, Math.min(spare, want - c.w)); c.w += add; spare -= add;
    });
    return out;
  }
  function drawFleetWide(b) {
    frame(b, 0, {}); var rows = unifiedRows(), cols = contentFit(wideCols(UCOLS, b.w - 2), rows, b.w - 2);
    fleetTable(b, 1, 3, b.w - 2, b.h - 8, rows.indexOf(S[1]), cols, true, rows);
    var w = function (k) { return cols.filter(function (c) { return c.k === k; })[0].w; };
    footer(b, [["Widths ", "dim"], ["full_fit_cap96", "fg"], ["  sess " + w("sess") + " · machine " + w("m") + " · model " + w("model"), "dim"], ["  Jev dec_27e9", "dim"]],
      [["w", "resize"], ["↵", "inspect"], ["?", "help"], ["q", "quit"]]);
  }
  // Group by harness: section rule = Blocked-view group header (label acc bold · (n) dim · line rule); rows keep the Fleet table columns.
  function drawFleetGrouped(b) {
    frame(b, 0, {}); var rows = unifiedRows(), x = 1, w = b.w - 2, y = 3, sel = S[1];
    var order = [], by = {}; rows.forEach(function (s) { if (!by[s.h]) { by[s.h] = []; order.push(s.h); } by[s.h].push(s); });
    fleetTable(b, x, y, w, 1, -1, UCOLS, true, []); y++;
    order.forEach(function (h) {
      if (y >= b.h - 5) return;
      var g = by[h], lbl = h.toUpperCase(); b.put(3, y, lbl, "acc", "bold"); b.put(3 + lbl.length + 1, y, "(" + g.length + ")", "dim");
      b.put(3 + lbl.length + 5, y, rep("─", b.w - 8 - lbl.length - 3), "line"); y++;
      var n = Math.min(g.length, b.h - 5 - y); if (n <= 0) return;
      // header row of fleetTable is reused as the first data row slot, so draw rows one table-call per group without a header
      var top = y - 1, saved = b.c[top].map(function (c) { return Object.assign({}, c); });
      fleetTable(b, x, top, w, n + 1, g.indexOf(sel), UCOLS, true, g);
      b.c[top] = saved; y += n;
    });
    footer(b, [["Group ", "dim"], ["harness", "fg"], ["  " + order.length + " groups · " + rows.length + " rows", "dim"]], [["g", "group"], ["↵", "inspect"], ["?", "help"], ["q", "quit"]]);
  }
  function drawFleetResize(b) {
    var focus = "sess", def = 18, now = 24, C = TOKENS.columns;
    var cols = UCOLS.map(function (c) { return c.k === focus ? Object.assign({}, c, { w: now }) : c; });
    frame(b, 0, {}); var rows = unifiedRows(), top = 3, h = b.h - 8;
    fleetTable(b, 1, top, b.w - 2, h, rows.indexOf(S[1]), cols, true, rows);
    var pos = colLayout(cols, 1, b.w - 2), f = pos[focus], lbl = cols.filter(function (c) { return c.k === focus; })[0].l;
    b.put(f[0], top, fit(lbl, f[1]), "acc", "rev bold");
    var gx = f[0] + f[1], n = Math.min(rows.length, h - 1);
    for (var y = top; y <= top + n; y++) b.put(gx, y, "│", "acc");
    footer(b, [["Resize ", "dim"], [lbl, "acc", "bold"], ["  " + now + " cols", "fg"], ["  default " + def, "dim"], ["  min " + C.min[focus] + " · max " + C.max, "dim"]],
      [["←/→", "column"], ["+/-", "width"], ["0", "reset"], ["↵", "save"], ["Esc", "cancel"]]);
  }

  // ---------- States ----------
  function drawDisconnected(b) {
    drawFleet(b, { sel: 1, disconnected: true });
    for (var y = 5; y < b.h - 3; y++) for (var x = 1; x < b.w - 1; x++) { var c = b.c[y][x]; if (c.fg !== "acc" || c.ch !== "▸") c.fg = "dim"; c.mod = ""; }
    b.clear(1, 3, b.w - 2, 1, "panel"); b.bgfill(1, 3, b.w - 2, 1, "panel");
    segs(b, 2, 3, [["⊘ HUB STREAM LOST ", "err", "bold"], ["13s · retry 4 in 2s · showing last snapshot @ cursor 981223 · all rows frozen, not IDLE", "fg"]]);
  }
  function drawEmpty(b) {
    frame(b, 0, {}); var cx = Math.floor(b.w / 2), cy = Math.floor(b.h / 2) - 3;
    var L = [["No sessions match", "fg", "bold"], ["filter: blocked · worker:om-26", "mut", ""], ["", "", ""], ["press  f  to change filter   ·   Esc  to clear", "dim", ""]];
    for (var i = 0; i < L.length; i++) b.put(cx - Math.floor(Array.from(L[i][0]).length / 2), cy + i, L[i][0], L[i][1], L[i][2]);
    footer(b, [["Filter ", "dim"], ["blocked, worker:om-26", "acc"], ["  0 / " + S.length + " rows", "dim"]], [["f", "filter"], ["Esc", "clear"], ["?", "help"]]);
  }
  function drawNarrow(b) {
    block(b, 0, 0, b.w, b.h, { title: [["Pi Fleet", "fg", "bold"], [" ● ", "ok"], [ALL.length + " · ", "fg"], ["!" + countAll(function (s) { return s.st === "BLOCKED"; }), "err", "bold"]], right: [["14:02", "mut"]] });
    tabs(b, 1, 1, [["Fleet"], ["Mach"], ["Lin"], ["Blk", String(carrierSessions()), "err"], ["Dec"], ["Use"]], 0); divider(b, 0, 2, b.w);
    var cols = [{ k: "st", l: "ST", w: 2 }, { k: "fr", l: "FR", w: 2 }, { k: "agt", l: "AGT", w: 6 }, { k: "sess", l: "SESSION", w: 18 }, { k: "age", l: "AGE", w: 4, a: "r" }, { k: "last", l: "LAST", w: 0 }];
    var nrows = unifiedRows(); fleetTable(b, 1, 3, b.w - 2, b.h - 7, nrows.indexOf(S[1]), cols, true, nrows);
    divider(b, 0, b.h - 3, b.w); hint(b, 2, b.h - 2, [["↵", "inspect"], ["?", "help"], ["q", "quit"]]); b.put(b.w - 24, b.h - 2, "80×24 · cols collapsed", "dim");
  }

  // ---------- Round 3 references: herdr states, deliverable rows, JIRA + SIG, signal states ----------
  function drawHerdrStates(b) {
    frame(b, 0, {}); var x = 3, y = 3;
    b.put(x, y, "HERDR STATES", "acc", "bold"); b.put(x + 14, y, "the five raw agent_status values and the ST glyph each maps to", "dim"); y += 2;
    var cols = [[5, "HERDR"], [13, "agent_status"], [4, "ST"], [10, "DOMAIN"], [24, "STATUS TEXT"], [0, "RULE"]];
    var cx = x, pos = []; for (var i = 0; i < cols.length; i++) { var w = cols[i][0] || b.w - 3 - cx; pos.push([cx, w]); b.put(cx, y, fit(cols[i][1], w), "dim", "bold"); cx += w + 1; }
    y++;
    var order = ["working", "blocked", "done", "idle", "unknown"];
    for (var i = 0; i < order.length; i++) {
      var k = order[i], t = TOKENS.herdr.states[k], yy = y + i;
      b.put(pos[0][0], yy, t.herdr, t.fg, "bold");
      b.put(pos[1][0], yy, fit(k, pos[1][1]), "fg", "bold");
      b.put(pos[2][0], yy, t.glyph, k === "done" ? "ok" : k === "blocked" ? "err" : t.fg, k === "done" || k === "blocked" ? "bold" : "");
      b.put(pos[3][0], yy, fit(t.domain, pos[3][1]), k === "done" ? "ok" : "mut");
      b.put(pos[4][0], yy, fit(k + " · <label>", pos[4][1]), "mut");
      b.put(pos[5][0], yy, fit(t.role, pos[5][1]), "dim");
    }
    var ny = y + order.length + 1;
    b.put(x, ny++, "ST carries the console's own glyphs: ● active · ○ idle · ✓ done · ! blocked/failed · × aborted · ◇ archived · ? orphaned · · unknown.", "fg");
    b.put(x, ny++, "herdr's own mark (◐ working, × blocked) stays visible in the HERDR column and in the raw status text, never in ST.", "dim");
    ny++;
    b.put(x, ny, "SUPERSEDES ", "warn", "bold"); b.put(x + 11, ny, "dec_0fa1fa40b838429d8a3128ca8a33 mapped herdr done to IDLE ○.", "warn");
    b.put(x, ny + 1, "This round maps done to the distinct DONE ✓, so a finished pane can never read as an idle one.", "fg");
    footer(b, [["herdr ", "dim"], ["agent list → agent_status", "acc"], ["  5 raw states → 5 distinct ST glyphs", "dim"]], [["?", "help"], ["q", "quit"]]);
  }
  // Deliverable rows: the newest matching call of the last 8 tool calls decides the kind; LAST gets ➤.
  function dv(id, name, pane, st, role, model, age, cost, dlv, last) {
    return { id: id, h: "pi", pane: pane, ws: "w9", tab: "w9:t1", name: name, task: "T-71", run: "R-2", role: role, m: "macmini",
             prof: "cx-p1", model: model, eff: "med", st: st, fr: "fresh", age: age, cost: cost, q: 0.55, qc: "EXACT",
             jl: true, qopen: 0, sub: 0, subrec: 0, dlv: dlv, last: last, label: last };
  }
  function drawFleetDeliverable(b) {
    frame(b, 0, {});
    var rows = [
      dv("b101", "web7-deploy", "w9:p1", "ACTIVE", "build", "gpt-6.1-sol", "3m", 1.24, "DEPLOY", "bash /opt/web7/deploy.sh --prod"),
      dv("b102", "hbdev-3153", "w9:p2", "ACTIVE", "docs", "gpt-6-astra", "9m", 0.42, "JIRA", "atlassian createJiraIssue HBDEV-3153"),
      dv("b103", "merge-train", "w9:p3", "ACTIVE", "build", "claude-opus-5-5", "14m", 2.10, "MERGE", "bash gh pr merge 212"),
      dv("b104", "release-ops", "w9:p4", "IDLE", "build", "gpt-6.1-sol", "26m", 0.77, "RELEASE", "bash gh release create v0.4.0"),
      dv("b105", "confluence-docs", "w9:p5", "ACTIVE", "docs", "gpt-6-astra", "31m", 0.18, "CONFLUENCE", "atlassian createConfluencePage Pi Fleet Console"),
      S[2], S[0]
    ];
    fleetTable(b, 1, 3, b.w - 2, b.h - 8, 0, UCOLS, true, rows);
    footer(b, [["Deliverable ", "dim"], [TOKENS.deliverable.glyph + " deploy · jira · confluence · merge · release", "acc"], ["  newest match of the last 8 tool calls marks LAST", "dim"]],
      [["↵", "inspect"], ["?", "help"], ["q", "quit"]]);
  }
  // Wide-only JIRA (key + project, prefix fallback) and SIG (signal marks) columns.
  function drawFleetJira(b) {
    frame(b, 0, {}); var rows = unifiedRows(), cols = contentFit(wideCols(UCOLS, b.w - 2), rows, b.w - 2);
    fleetTable(b, 1, 3, b.w - 2, b.h - 8, 0, cols, true, rows);
    footer(b, [["JIRA ", "dim"], ["key [A-Z][A-Z0-9]+-\\d+", "acc"], ["  project from the read-only jira.json cache, else the key prefix in dim", "dim"], ["  (SIG joins from 186 cols)", "dim"]],
      [["↵", "inspect"], ["?", "help"], ["q", "quit"]]);
  }
  function drawSignalsStates(b) {
    frame(b, 0, {}); var x = 3, y = 3, SS = TOKENS.signals.states;
    b.put(x, y, "SIGNALS", "acc", "bold"); b.put(x + 9, y, "the collected per-session signals, their four states, and where each is drawn", "dim"); y += 2;
    var cols = [[11, "MARK"], [15, "STATE"], [0, "RULE"]];
    var cx = x, pos = []; for (var i = 0; i < cols.length; i++) { var w = cols[i][0] || b.w - 3 - cx; pos.push([cx, w]); b.put(cx, y, fit(cols[i][1], w), "dim", "bold"); cx += w + 1; }
    y++;
    var order = ["none", "not_applicable", "unreadable", "pending"];
    for (var i = 0; i < order.length; i++) {
      var k = order[i], t = SS[k], yy = y + i;
      if (k === "pending") { b.put(pos[0][0], yy, "?n", "err", "bold"); b.put(pos[0][0] + 3, yy, " ⟳n ✦ →", "warn"); }
      else b.put(pos[0][0], yy, t.glyph, t.fg, k === "unreadable" ? "bold" : "");
      b.put(pos[1][0], yy, fit(k, pos[1][1]), "fg", "bold");
      b.put(pos[2][0], yy, fit(t.rule, pos[2][1]), "dim");
    }
    y += order.length + 1;
    b.put(x, y++, "MARKS IN SIG (left to right)", "acc", "bold");
    var marks = [["?n", "err", "n open questions (the pi-mcp question store, or herdr's blocked token)"], ["⟳n", "acc", "n subagents running (⟳+n when only recent runs exist)"],
                 ["✦", "warn", "the Jev-selected prompt suggestion, cleared by the next user message"], ["→", "acc", "a decided next action; none yet means the row waits on a decision"]];
    for (var i = 0; i < marks.length; i++) { b.put(x + 2, y + i, marks[i][0], marks[i][1], "bold"); b.put(x + 12, y + i, marks[i][2], "fg"); }
    y += marks.length + 1;
    b.put(x, y++, "EXAMPLE ROWS", "acc", "bold");
    var cols2 = [[26, "SESSION"], [10, "SIG"], [0, "STATE / DETAIL"]];
    var cx2 = x, pos2 = []; for (var i = 0; i < cols2.length; i++) { var w = cols2[i][0] || b.w - 3 - cx2; pos2.push([cx2, w]); b.put(cx2, y, fit(cols2[i][1], w), "dim", "bold"); cx2 += w + 1; }
    y++;
    var unreadable = Object.assign({}, S[0], { id: "unrd", name: "(store)", qopen: null, sub: null });
    var ex = [[S[1], "pending", "1 open question · 1 subagent running · 3 recent"], [S[2], "pending", "suggestion: run the protocol tests"],
              [S[0], "none", "read and empty: no question, no subagent, no suggestion"], [unreadable, "unreadable", "a Pi jsonl exists but the signal store could not be read"],
              [X[0], "not_applicable", "non-Pi harness: the pi-mcp stores do not apply"]];
    for (var i = 0; i < ex.length; i++) {
      var s = ex[i][0], yy = y + i;
      b.put(pos2[0][0], yy, fit(sid(s), pos2[0][1]), "fg");
      sigCell(b, pos2[1][0], yy, pos2[1][1], s);
      b.put(pos2[2][0], yy, fit(ex[i][2], pos2[2][1]), "mut");
    }
    footer(b, [["SIG is wide-only ", "dim"], [">120 cols", "fg"], ["  · the inspector Summary carries the full section", "dim"]], [["?", "help"], ["q", "quit"]]);
  }

  var SCREENS = {
    fleet: { title: "Fleet", draw: drawFleet },
    inspector: { title: "Session Inspector · Summary", draw: function (b) { drawInspector(b, { tab: 0 }); } },
    "inspector-external": { title: "Session Inspector · non-Pi (herdr only)", draw: drawInspectorExternal },
    "placement-unified_table": { title: "Placement A · unified table", draw: drawUnified },
    "placement-split_sections": { title: "Placement B · split sections", draw: drawSplit },
    "placement-panes_view": { title: "Placement C · Panes tab", draw: drawPanes },
    "placement-herdr_tree": { title: "Placement D · herdr tree", draw: drawTree },
    "inspector-timeline": { title: "Session Inspector · Timeline", draw: function (b) { drawInspector(b, { tab: 1 }); } },
    machines: { title: "Machines", draw: drawMachines },
    lineage: { title: "Lineage", draw: drawLineage },
    blocked: { title: "Blocked", draw: drawBlocked },
    decisions: { title: "Decisions", draw: drawDecisions },
    usage: { title: "Usage", draw: drawUsage },
    actions: { title: "Action palette", draw: drawActions },
    help: { title: "Help overlay", draw: drawHelp },
    filter: { title: "Filter palette", draw: drawFilter },
    "fleet-resize": { title: "Fleet · column resize mode", draw: drawFleetResize },
    "fleet-grouped": { title: "Fleet · grouped by harness", draw: drawFleetGrouped },
    "fleet-wide": { title: "Fleet · 200 cols · Jev default widths", draw: drawFleetWide, w: 200, h: 36 },
    "fleet-deliverable": { title: "Fleet · deliverable rows", draw: drawFleetDeliverable },
    "fleet-jira": { title: "Fleet · JIRA column (180 cols)", draw: drawFleetJira, w: 180, h: 36 },
    "herdr-states": { title: "Reference · herdr state map", draw: drawHerdrStates },
    "signals-states": { title: "Reference · signal states", draw: drawSignalsStates },
    sort: { title: "Sort palette", draw: drawSort },
    group: { title: "Group palette", draw: drawGroup },
    disconnected: { title: "State · hub disconnected", draw: drawDisconnected },
    empty: { title: "State · empty result", draw: drawEmpty },
    narrow: { title: "State · 80×24 minimum", draw: drawNarrow, w: 80, h: 24 }
  };
  function render(name, o) { var sc = SCREENS[name], b = new Buf(sc.w || TOKENS.grid.cols, sc.h || TOKENS.grid.rows); sc.draw(b, o || {}); return b; }
  function css() {
    var c = TOKENS.color, out = [":root{"];
    for (var k in c) out.push("--pft-" + k + ":" + c[k].hex + ";");
    out.push("}");
    for (var k2 in c) { out.push(".f-" + k2 + "{color:var(--pft-" + k2 + ")}"); out.push(".b-" + k2 + "{background:var(--pft-" + k2 + ")}"); }
    out.push(".m-bold{font-weight:700}.m-dim{opacity:.6}.m-ul{text-decoration:underline}.m-rev{filter:invert(0)}");
    out.push(".f-acc.m-rev{color:var(--pft-bg);background:var(--pft-acc)}");
    out.push(".pft-term{margin:0;font:13px/1.25 'JetBrains Mono',ui-monospace,Menlo,monospace;background:var(--pft-bg);color:var(--pft-fg);white-space:pre;display:inline-block;font-variant-ligatures:none}");
    return out.join("");
  }
  var api = { PLACEMENTS: PLACEMENTS, PLACEMENT_DECISION: PLACEMENT_DECISION, TOKENS: TOKENS, SCREENS: SCREENS, VIEWS: VIEWS, render: render, css: css, Buf: Buf };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") {
    window.PFT = api;
    if (typeof document !== "undefined" && !document.getElementById("pft-css")) { var st = document.createElement("style"); st.id = "pft-css"; st.textContent = css(); document.head.appendChild(st); }
  }
})();
