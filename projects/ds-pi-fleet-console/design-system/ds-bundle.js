/* @ds-bundle: {"format":4,"namespace":"HerdrDesignSystem_db01ba","components":[{"name":"CapRow","sourcePath":"components/content/CapRow.jsx"},{"name":"EventPanel","sourcePath":"components/content/EventPanel.jsx"},{"name":"FigureHead","sourcePath":"components/content/FigureHead.jsx"},{"name":"FigureCaption","sourcePath":"components/content/FigureHead.jsx"},{"name":"PluginCard","sourcePath":"components/content/PluginCard.jsx"},{"name":"PostRow","sourcePath":"components/content/PostRow.jsx"},{"name":"Ribbon","sourcePath":"components/content/Ribbon.jsx"},{"name":"Stat","sourcePath":"components/content/Stat.jsx"},{"name":"StatStrip","sourcePath":"components/content/Stat.jsx"},{"name":"Teaser","sourcePath":"components/content/Teaser.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"CommandBox","sourcePath":"components/core/CommandBox.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Lockup","sourcePath":"components/core/Lockup.jsx"},{"name":"ModeToggle","sourcePath":"components/core/ModeToggle.jsx"},{"name":"StateDot","sourcePath":"components/core/StateDot.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"SearchInput","sourcePath":"components/forms/SearchInput.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteNav","sourcePath":"components/navigation/SiteNav.jsx"},{"name":"Toc","sourcePath":"components/navigation/Toc.jsx"},{"name":"AgentSidebar","sourcePath":"components/terminal/AgentSidebar.jsx"},{"name":"TermPane","sourcePath":"components/terminal/TermPane.jsx"},{"name":"TermTabs","sourcePath":"components/terminal/TermTabs.jsx"}],"sourceHashes":{"components/content/CapRow.jsx":"de48f6967087","components/content/EventPanel.jsx":"b2a0db1c52b6","components/content/FigureHead.jsx":"33646ffb8371","components/content/PluginCard.jsx":"bb0551b67a25","components/content/PostRow.jsx":"39d2309e7d5b","components/content/Ribbon.jsx":"d204ea184218","components/content/Stat.jsx":"e434d70d92b3","components/content/Teaser.jsx":"5e07df9069f5","components/core/Button.jsx":"5c25d7bc01c3","components/core/CommandBox.jsx":"0c4dbc9ef22b","components/core/Eyebrow.jsx":"697bf444de32","components/core/Icon.jsx":"f81e1f509399","components/core/IconButton.jsx":"dd4c0e447e9e","components/core/Lockup.jsx":"1366a1a1fa90","components/core/ModeToggle.jsx":"4e7faf0fe08a","components/core/StateDot.jsx":"471cdf13131b","components/core/Tag.jsx":"9fcc45edef8e","components/forms/SearchInput.jsx":"9bcd5e3d5827","components/forms/Select.jsx":"fe32dbf90d72","components/navigation/SiteFooter.jsx":"47004e48154e","components/navigation/SiteNav.jsx":"d78f1c5705d8","components/navigation/Toc.jsx":"54f5b44daa35","components/terminal/AgentSidebar.jsx":"c6d72d755ab0","components/terminal/TermPane.jsx":"dbdc22e231c5","components/terminal/TermTabs.jsx":"d42986afec40","ui_kits/tui/HerdView.jsx":"6b01edf030d0","ui_kits/tui/herdData.jsx":"2f8a37a2db2b","ui_kits/website/Blog.jsx":"c78fdacb1f21","ui_kits/website/Home.jsx":"34b216b090e4","ui_kits/website/Plugins.jsx":"d2cee7685c0e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.HerdrDesignSystem_db01ba = window.HerdrDesignSystem_db01ba || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/CapRow.jsx
try { (() => {
function CapRow({
  n,
  title,
  children,
  href,
  aside
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-cap",
    href: href
  }, /*#__PURE__*/React.createElement("div", {
    className: "n"
  }, n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, title, "\xA0", /*#__PURE__*/React.createElement("b", {
    className: "arw"
  }, "\u2192")), /*#__PURE__*/React.createElement("p", null, children)), aside || /*#__PURE__*/React.createElement("div", null));
}
Object.assign(__ds_scope, { CapRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CapRow.jsx", error: String((e && e.message) || e) }); }

// components/content/EventPanel.jsx
try { (() => {
function EventPanel({
  rows = [],
  note,
  tape,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-ev"
  }, tape && /*#__PURE__*/React.createElement("div", {
    className: "hd-tape"
  }, /*#__PURE__*/React.createElement("b", null, "$"), /*#__PURE__*/React.createElement("span", null, tape)), rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "hd-ev-row",
    key: i
  }, /*#__PURE__*/React.createElement("span", null, r.name), /*#__PURE__*/React.createElement("b", null, /*#__PURE__*/React.createElement("i", {
    className: 'hd-dot hd-dot--' + r.state
  }), r.label || r.state))), children, note && /*#__PURE__*/React.createElement("div", {
    className: "hd-ev-note"
  }, note));
}
Object.assign(__ds_scope, { EventPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EventPanel.jsx", error: String((e && e.message) || e) }); }

// components/content/FigureHead.jsx
try { (() => {
function FigureHead({
  index,
  children,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-fighd"
  }, index && /*#__PURE__*/React.createElement("i", null, index), /*#__PURE__*/React.createElement("span", null, children), right && /*#__PURE__*/React.createElement("span", {
    className: "r"
  }, right));
}
function FigureCaption({
  children
}) {
  return /*#__PURE__*/React.createElement("p", {
    className: "hd-figcap"
  }, children);
}
Object.assign(__ds_scope, { FigureHead, FigureCaption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FigureHead.jsx", error: String((e && e.message) || e) }); }

// components/content/PluginCard.jsx
try { (() => {
function PluginCard({
  owner,
  name,
  description,
  stars,
  lang,
  langColor = 'var(--spot)',
  updated,
  href
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-plugin",
    href: href
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd-plugin-head"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "hd-plugin-owner"
  }, owner, "/"), /*#__PURE__*/React.createElement("span", {
    className: "hd-plugin-name"
  }, name)), /*#__PURE__*/React.createElement("span", {
    className: "hd-plugin-go"
  }, "\u2197")), /*#__PURE__*/React.createElement("p", {
    className: "hd-plugin-desc"
  }, description), /*#__PURE__*/React.createElement("div", {
    className: "hd-plugin-meta"
  }, stars != null && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "star"
  }, "\u2605"), " ", stars), lang && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "lang",
    style: {
      background: langColor
    }
  }), lang), updated && /*#__PURE__*/React.createElement("span", {
    className: "upd"
  }, updated)));
}
Object.assign(__ds_scope, { PluginCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PluginCard.jsx", error: String((e && e.message) || e) }); }

// components/content/PostRow.jsx
try { (() => {
function PostRow({
  date,
  title,
  excerpt,
  href,
  onClick
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-post",
    href: href,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("time", null, date), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, title), excerpt && /*#__PURE__*/React.createElement("p", null, excerpt)), /*#__PURE__*/React.createElement("span", {
    className: "go"
  }, "\u2192"));
}
Object.assign(__ds_scope, { PostRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PostRow.jsx", error: String((e && e.message) || e) }); }

// components/content/Ribbon.jsx
try { (() => {
function Ribbon({
  children,
  href
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-ribbon",
    href: href
  }, children, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2197"));
}
Object.assign(__ds_scope, { Ribbon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Ribbon.jsx", error: String((e && e.message) || e) }); }

// components/content/Teaser.jsx
try { (() => {
function Teaser({
  label,
  note,
  title,
  children,
  cta,
  href
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-teaser",
    href: href
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "lbl"
  }, label, note && /*#__PURE__*/React.createElement("span", null, note)), /*#__PURE__*/React.createElement("h2", null, title), children && /*#__PURE__*/React.createElement("p", null, children)), cta && /*#__PURE__*/React.createElement("span", {
    className: "cta"
  }, cta, " ", /*#__PURE__*/React.createElement("span", null, "\u2192")));
}
Object.assign(__ds_scope, { Teaser });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Teaser.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'ghost',
  size = 'md',
  href,
  children,
  className = '',
  ...rest
}) {
  const cls = ['hd-btn', variant === 'solid' && 'hd-btn--solid', size === 'sm' && 'hd-btn--sm', className].filter(Boolean).join(' ');
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href
  }, rest), children);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/CommandBox.jsx
try { (() => {
function CommandBox({
  command,
  prompt = '$',
  copyLabel = 'copy'
}) {
  const [label, setLabel] = React.useState(copyLabel);
  const copy = () => {
    try {
      navigator.clipboard.writeText(command);
    } catch (e) {}
    setLabel('copied');
    setTimeout(() => setLabel(copyLabel), 1400);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-cmd"
  }, /*#__PURE__*/React.createElement("code", null, /*#__PURE__*/React.createElement("b", null, prompt), command), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: copy,
    "aria-label": "Copy command"
  }, label));
}
Object.assign(__ds_scope, { CommandBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/CommandBox.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-eyebrow"
  }, /*#__PURE__*/React.createElement("s", null), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
const PATHS = {
  github: ['0 0 16 16', /*#__PURE__*/React.createElement("path", {
    d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.470 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.64 7.64 0 0 1 8 3.870c.68 0 1.36.09 2 .26 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
  })],
  x: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z"
  })],
  discord: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M19.73 4.87a18.2 18.2 0 0 0-4.51-1.4l-.56 1.14a16.8 16.8 0 0 0-5.32 0l-.56-1.14a18.2 18.2 0 0 0-4.51 1.4C1.42 9.09.65 13.2 1.030 17.25a18.3 18.3 0 0 0 5.53 2.79c.45-.61.85-1.26 1.19-1.94-.65-.24-1.28-.54-1.88-.9l.46-.36a13.1 13.1 0 0 0 11.34 0l.46.36c-.6.36-1.23.66-1.88.9.34.68.74 1.33 1.19 1.94a18.3 18.3 0 0 0 5.53-2.79c.45-4.69-.77-8.76-3.24-12.38ZM8.35 14.77c-1.1 0-2-1.01-2-2.25s.88-2.25 2-2.25 2.02 1.02 2 2.25c0 1.24-.88 2.25-2 2.25Zm7.3 0c-1.1 0-2-1.01-2-2.25s.88-2.25 2-2.25 2.02 1.02 2 2.25c0 1.24-.88 2.25-2 2.25Z"
  })],
  star: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z"
  })],
  download: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M12 3v10m0 0l-4-4m4 4l4-4M4 17v3h16v-3",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "square"
  })],
  grid: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  })],
  prompt: ['0 0 24 24', /*#__PURE__*/React.createElement("path", {
    d: "M4 6l6 6-6 6M13 18h7",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "square"
  })]
};
function Icon({
  name,
  size = 14,
  className,
  style
}) {
  const p = PATHS[name];
  if (!p) return null;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: p[0],
    width: size,
    height: size,
    fill: "currentColor",
    "aria-hidden": "true",
    className: className,
    style: style
  }, p[1]);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/Stat.jsx
try { (() => {
function Stat({
  value,
  label,
  icon,
  live,
  href
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-stat",
    href: href
  }, /*#__PURE__*/React.createElement("b", null, value), /*#__PURE__*/React.createElement("span", null, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    className: "ic"
  }), label, live && /*#__PURE__*/React.createElement("i", {
    className: "hd-dot hd-dot--live"
  })));
}
function StatStrip({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-strip"
  }, children);
}
Object.assign(__ds_scope, { Stat, StatStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  count,
  href,
  label,
  children,
  className = '',
  ...rest
}) {
  const cls = ['hd-ico', count != null && 'wide', className].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon
  }) : children, count != null && /*#__PURE__*/React.createElement("b", null, count));
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href,
    "aria-label": label
  }, rest), inner);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    "aria-label": label
  }, rest), inner);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Lockup.jsx
try { (() => {
function Lockup({
  href = '/',
  size = 25,
  showWord = true
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "hd-lock",
    href: href
  }, /*#__PURE__*/React.createElement("span", {
    className: "hd-ram",
    style: {
      width: size,
      height: size
    }
  }), showWord && /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: size * 0.8
    }
  }, "herdr"));
}
Object.assign(__ds_scope, { Lockup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Lockup.jsx", error: String((e && e.message) || e) }); }

// components/core/ModeToggle.jsx
try { (() => {
function ModeToggle({
  value = 'ink',
  onChange,
  options = ['ink', 'paper']
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-mode"
  }, options.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    type: "button",
    "aria-pressed": o === value,
    onClick: () => onChange && onChange(o)
  }, o)));
}
Object.assign(__ds_scope, { ModeToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ModeToggle.jsx", error: String((e && e.message) || e) }); }

// components/core/StateDot.jsx
try { (() => {
function StateDot({
  state = 'idle',
  label
}) {
  const dot = /*#__PURE__*/React.createElement("i", {
    className: 'hd-dot hd-dot--' + state
  });
  if (!label) return dot;
  return /*#__PURE__*/React.createElement("span", {
    className: "hd-state"
  }, dot, label);
}
Object.assign(__ds_scope, { StateDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StateDot.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  variant = 'spot',
  children
}) {
  const cls = 'hd-tag' + (variant === 'outline' ? ' hd-tag--outline' : variant === 'code' ? ' hd-tag--code' : '');
  return variant === 'code' ? /*#__PURE__*/React.createElement("code", {
    className: cls
  }, children) : /*#__PURE__*/React.createElement("span", {
    className: cls
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchInput.jsx
try { (() => {
function SearchInput({
  value,
  onChange,
  placeholder = 'search plugins'
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "hd-search"
  }, /*#__PURE__*/React.createElement("i", null, "/"), /*#__PURE__*/React.createElement("input", {
    value: value,
    placeholder: placeholder,
    onChange: e => onChange && onChange(e.target.value)
  }));
}
Object.assign(__ds_scope, { SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  value,
  onChange,
  options = []
}) {
  const sel = /*#__PURE__*/React.createElement("select", {
    className: "hd-select",
    value: value,
    onChange: e => onChange && onChange(e.target.value)
  }, options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o)));
  return label ? /*#__PURE__*/React.createElement("label", {
    className: "hd-select-wrap"
  }, /*#__PURE__*/React.createElement("span", null, label), sel) : sel;
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  version = 'v0.9.3'
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "hd-foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hd-ram"
  }), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "docs"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "plugins"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "blog"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "compare"), /*#__PURE__*/React.createElement("span", null, "built in the terminal \xB7 \xA9 2026 Herdr, Inc."), /*#__PURE__*/React.createElement("span", null, version, " \xB7 Apache 2.0"), /*#__PURE__*/React.createElement("span", {
    className: "out"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "GitHub"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "github"
  })), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "X"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x"
  })), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "Discord"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "discord"
  }))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteNav.jsx
try { (() => {
function SiteNav({
  links = ['Docs', 'Plugins', 'Blog', 'Compare'],
  current,
  onNavigate,
  stars = '41,670',
  mode = 'ink',
  onModeChange
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "hd-nav"
  }, /*#__PURE__*/React.createElement(__ds_scope.Lockup, null), /*#__PURE__*/React.createElement("div", {
    className: "sp"
  }), links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    className: "lnk",
    "aria-current": l === current ? 'page' : undefined,
    onClick: () => onNavigate && onNavigate(l)
  }, l)), /*#__PURE__*/React.createElement("div", {
    className: "social"
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "github",
    count: stars,
    label: "Herdr on GitHub"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Herdr on X"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "discord",
    label: "Herdr on Discord"
  })), /*#__PURE__*/React.createElement(__ds_scope.ModeToggle, {
    value: mode,
    onChange: onModeChange
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    href: "#install"
  }, "Install"));
}
Object.assign(__ds_scope, { SiteNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Toc.jsx
try { (() => {
function Toc({
  title = 'on this page',
  items = [],
  current,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "hd-toc"
  }, /*#__PURE__*/React.createElement("p", null, title), /*#__PURE__*/React.createElement("nav", null, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    "aria-current": it === current ? 'true' : undefined,
    onClick: () => onSelect && onSelect(it)
  }, it))));
}
Object.assign(__ds_scope, { Toc });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Toc.jsx", error: String((e && e.message) || e) }); }

// components/terminal/AgentSidebar.jsx
try { (() => {
const GLYPH = {
  working: '●',
  blocked: '◉',
  done: '●',
  idle: '○'
};
const DOT = {
  working: 'var(--st-working)',
  blocked: 'var(--st-blocked)',
  done: 'var(--st-done)',
  idle: 'var(--term-muted)'
};
function AgentSidebar({
  spaces = [],
  agents = [],
  activeSpace,
  activeAgent,
  onSpace,
  onAgent
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "hd-tsb"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd-tsb-half"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd-tsb-title"
  }, /*#__PURE__*/React.createElement("span", null, "spaces")), spaces.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    className: 'hd-tsb-row space' + (s.name === activeSpace ? ' active' : ''),
    onClick: () => onSpace && onSpace(s.name)
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot",
    style: {
      background: DOT[s.state]
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, s.name), /*#__PURE__*/React.createElement("small", null, s.branch))))), /*#__PURE__*/React.createElement("div", {
    className: "hd-tsb-half"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd-tsb-title"
  }, /*#__PURE__*/React.createElement("span", null, "agents"), /*#__PURE__*/React.createElement("span", null, "grouped")), agents.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.name,
    className: 'hd-tsb-row agent ' + a.state + (a.name === activeAgent ? ' active' : ''),
    onClick: () => onAgent && onAgent(a)
  }, /*#__PURE__*/React.createElement("span", null, GLYPH[a.state]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, a.name), /*#__PURE__*/React.createElement("small", null, a.state, " \xB7 ", a.kind))))));
}
Object.assign(__ds_scope, { AgentSidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/AgentSidebar.jsx", error: String((e && e.message) || e) }); }

// components/terminal/TermPane.jsx
try { (() => {
function TermPane({
  title,
  focused,
  framed = true,
  children,
  bottom,
  style
}) {
  const cls = ['hd-tpane', framed && 'framed', focused && 'focused'].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls,
    style: style
  }, framed && title && /*#__PURE__*/React.createElement("span", {
    className: "ttl"
  }, title), children, bottom && /*#__PURE__*/React.createElement("div", {
    className: "bottom"
  }, bottom));
}
Object.assign(__ds_scope, { TermPane });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/TermPane.jsx", error: String((e && e.message) || e) }); }

// components/terminal/TermTabs.jsx
try { (() => {
function TermTabs({
  tabs = [],
  active,
  onSelect,
  onAdd
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-ttabs"
  }, tabs.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: t === active ? 'active' : '',
    onClick: () => onSelect && onSelect(t)
  }, t)), /*#__PURE__*/React.createElement("span", {
    className: "add",
    onClick: onAdd
  }, "+"));
}
Object.assign(__ds_scope, { TermTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/TermTabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tui/HerdView.jsx
try { (() => {
// The herdr TUI layout: sidebar (spaces + agents) | tabs over panes. Composes DS terminal primitives.
function HerdView({
  style,
  sidebarWidth = 'minmax(150px, 17%)',
  onState
}) {
  const {
    AgentSidebar,
    TermTabs,
    TermPane
  } = window.HerdrDesignSystem_db01ba;
  const H = window.HERD;
  const [ws, setWs] = React.useState('herdr');
  const [tabBy, setTabBy] = React.useState(H.defaultTab);
  const [agent, setAgent] = React.useState('herdr');
  const tab = tabBy[ws];
  const panes = H.panes[ws + '/' + tab] || [];
  const split = panes.length > 1;
  const pickSpace = name => {
    setWs(name);
    const a = H.agents.find(a => a.space === name && a.tab === tabBy[name]);
    setAgent(a ? a.name : null);
  };
  const pickTab = t => {
    setTabBy(s => ({
      ...s,
      [ws]: t
    }));
    const a = H.agents.find(a => a.space === ws && a.tab === t);
    setAgent(a ? a.name : null);
  };
  const pickAgent = a => {
    setWs(a.space);
    setTabBy(s => ({
      ...s,
      [a.space]: a.tab
    }));
    setAgent(a.name);
  };
  React.useEffect(() => {
    onState && onState({
      ws,
      tab
    });
  }, [ws, tab]);
  return /*#__PURE__*/React.createElement("div", {
    className: "hd-term",
    style: {
      gridTemplateColumns: `${sidebarWidth} minmax(0,1fr)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement(AgentSidebar, {
    spaces: H.spaces,
    agents: H.agents,
    activeSpace: ws,
    activeAgent: agent,
    onSpace: pickSpace,
    onAgent: pickAgent
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto minmax(0,1fr)',
      minWidth: 0,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(TermTabs, {
    tabs: H.tabs[ws],
    active: tab,
    onSelect: pickTab
  }), /*#__PURE__*/React.createElement("div", {
    key: ws + tab,
    style: {
      display: 'grid',
      gridTemplateColumns: split ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)',
      gap: '1ch',
      minHeight: 0
    }
  }, panes.map((p, i) => /*#__PURE__*/React.createElement(TermPane, {
    key: i,
    title: p.title,
    framed: split,
    focused: i === 0,
    bottom: p.bottom,
    style: split ? null : {
      padding: '.5lh 1.4ch'
    }
  }, p.body)))));
}
Object.assign(window, {
  HerdView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tui/HerdView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tui/herdData.jsx
try { (() => {
// Herd content transcribed from the herdr.dev hero mock (index.html .herdr-ui-mock).
const CCLogo = () => /*#__PURE__*/React.createElement("pre", {
  className: "claude",
  style: {
    marginRight: '.6em'
  }
}, ' ▐▛███▜▌\n▝▜█████▛▘\n  ▘▘ ▝▝');
const CCHeader = ({
  cwd
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: '.6em'
  }
}, /*#__PURE__*/React.createElement(CCLogo, null), /*#__PURE__*/React.createElement("div", {
  style: {
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
  style: {
    color: 'var(--term-text)'
  }
}, "Claude Code"), " ", /*#__PURE__*/React.createElement("span", {
  className: "dim"
}, "v2.1.198")), /*#__PURE__*/React.createElement("div", {
  className: "dim"
}, "Fable 5 with high effort \xB7 Claude Max"), /*#__PURE__*/React.createElement("div", {
  className: "dim"
}, cwd)));
function Spinner() {
  const f = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % 10), 80);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("span", null, f[i]);
}
const HERD = {
  spaces: [{
    name: 'herdr',
    branch: 'master',
    state: 'working'
  }, {
    name: 'web-dashboard',
    branch: 'feat/usage-charts',
    state: 'blocked'
  }, {
    name: 'data-pipeline',
    branch: 'backfill/events-v2',
    state: 'done'
  }],
  agents: [{
    name: 'herdr',
    kind: 'claude',
    state: 'working',
    space: 'herdr',
    tab: 'herdr'
  }, {
    name: 'explore',
    kind: 'opencode',
    state: 'idle',
    space: 'herdr',
    tab: 'opencode'
  }, {
    name: 'web-dashboard',
    kind: 'claude',
    state: 'blocked',
    space: 'web-dashboard',
    tab: 'claude'
  }, {
    name: 'data-pipeline',
    kind: 'codex',
    state: 'done',
    space: 'data-pipeline',
    tab: 'codex'
  }],
  tabs: {
    'herdr': ['opencode', 'herdr'],
    'web-dashboard': ['claude', 'dev server'],
    'data-pipeline': ['codex', 'backfill']
  },
  defaultTab: {
    'herdr': 'herdr',
    'web-dashboard': 'claude',
    'data-pipeline': 'codex'
  },
  panes: {
    'herdr/herdr': [{
      title: 'claude',
      tui: true,
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CCHeader, {
        cwd: "~/Projects/herdr/website"
      }), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " make the herdr.dev hero mock look exactly like real claude code"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "claude"
      }, "\u25CF"), " Ha. I read the real pane over the socket \u2014 the mock was on v2.1.168, Claude Code is ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--cc-file)'
        }
      }, "v2.1.198"), " now. Missing the logo block and the whole rate-limit row."), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "claude"
      }, "\u25CF"), " Plan:"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0\xB7 index.html \u2014 swap \u273B for the real \u2590\u259B\u2588\u2588\u2588\u259C\u258C mark, bump the version"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0\xB7 css/style.css \u2014 coral bypass line, add the 5h / Week bars"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " perfect. and make the dialogue about this, obviously"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "claude"
      }, /*#__PURE__*/React.createElement(Spinner, null), " Baking\u2026"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "(13m 36s \xB7 esc to interrupt)"))),
      bottom: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "rule"
      }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " ", /*#__PURE__*/React.createElement("span", {
        className: "cursor"
      })), /*#__PURE__*/React.createElement("div", {
        className: "rule"
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          whiteSpace: 'nowrap',
          overflow: 'hidden'
        }
      }, "\xA0\xA0", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--cc-cyan)'
        }
      }, "~/Projects/herdr/website"), /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, " > "), /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--cc-yellow)'
        }
      }, "master *"), /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, " \u21911"), /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, " > ctx \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 "), /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "3%"), /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, " 31k/1M")), /*#__PURE__*/React.createElement("div", {
        style: {
          whiteSpace: 'nowrap',
          overflow: 'hidden'
        }
      }, "\xA0\xA0", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--cc-coral)'
        }
      }, "\u23F5\u23F5 bypass permissions on"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "(shift+tab to cycle)")))
    }, {
      title: 'bun',
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "prompt"
      }, "~/Projects/herdr ", /*#__PURE__*/React.createElement("em", null, "master")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " ", /*#__PURE__*/React.createElement("span", {
        className: "cmd"
      }, "bun"), " run dev"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "$ node scripts/prepare-docs.mjs && astro dev"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:10:44"), " ", /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "[types]"), " Generated 0ms"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:10:44"), " ", /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "[content]"), " Synced content"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "badge"
      }, "astro"), " ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "v5.18.1"), " ready in 668 ms"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, "\u2503 Local\xA0\xA0 ", /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "http://localhost:4321/")), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0Network\xA0 use --host to expose"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:10:44"), " ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "watching for file changes...")))
    }],
    'herdr/opencode': [{
      title: 'opencode',
      tui: true,
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: {
          color: 'var(--agent-opencode-y)'
        }
      }, "+ Thought: 468ms"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "\u2192"), " Read src/main.rs"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", {
        style: {
          color: 'var(--agent-opencode-y)'
        }
      }, "+ Thought: 292ms"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, "This is ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--agent-opencode-y)'
        }
      }, "src/main.rs"), " \u2014 the entry point for ", /*#__PURE__*/React.createElement("b", null, "herdr"), ". Here's what it does:"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "1."), " Arg parsing \u2014 ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--agent-opencode-y)'
        }
      }, "session::configure_from_args"), ", then remote args for the SSH bridge."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "2."), " Subcommand dispatch \u2014 server, client, update \u2014 each returns early."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "3."), " Session mode \u2014 ", /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--agent-opencode-y)'
        }
      }, "auto_detect_launch()"), " connects to a running server or spawns one."), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\u25A2\xA0 Build \xB7 MiMo V2.5 Free \xB7 16.6s")),
      bottom: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: {
          borderLeft: '.28em solid var(--agent-opencode)',
          borderBottom: '.18em solid var(--term-border)',
          background: 'var(--term-active-bg)',
          padding: '.4em .6em',
          minHeight: '4.6em',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "cursor"
      })), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--agent-opencode)'
        }
      }, "Build"), " \xB7 MiMo V2.5 Free OpenCode Zen")), /*#__PURE__*/React.createElement("div", {
        className: "dim",
        style: {
          textAlign: 'right',
          marginTop: '.35em'
        }
      }, "25.2K (13%)\xA0\xA0ctrl+p commands"))
    }],
    'web-dashboard/claude': [{
      title: 'claude',
      tui: true,
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CCHeader, {
        cwd: "~/Projects/web-dashboard"
      }), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " finish the usage chart and ship it to staging"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "claude"
      }, "\u25CF"), " Wrote src/components/UsageChart.tsx \u2014 stacked area, empty state, and the tooltip you asked for."), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "claude"
      }, "\u25CF"), " Typecheck and build are clean, 41.2 kB gzipped. Ready to push to staging.")),
      bottom: /*#__PURE__*/React.createElement("div", {
        className: "perm"
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
        style: {
          color: 'var(--term-text)'
        }
      }, "Bash command")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "cmd"
      }, "bunx"), " wrangler deploy --env staging"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "Deploy the dashboard to the staging environment"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, "Do you want to proceed?"), /*#__PURE__*/React.createElement("div", {
        className: "sel"
      }, "\u276F 1. Yes"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA02. No, and tell Claude what to do differently (esc)"))
    }],
    'web-dashboard/dev server': [{
      title: 'vite',
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "prompt"
      }, "~/Projects/web-dashboard ", /*#__PURE__*/React.createElement("em", null, "feat/usage-charts")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " ", /*#__PURE__*/React.createElement("span", {
        className: "cmd"
      }, "bun"), " run dev"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "VITE v6.3.1 ready in 412 ms"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "Local"), " ", /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "http://localhost:5173/")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:30:58"), " ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "hmr update"), " /src/components/UsageChart.tsx"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:04"), " ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "hmr update"), " /src/styles/chart.css"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:09"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "page reload"), " src/routes/usage.tsx"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:15"), " ", /*#__PURE__*/React.createElement("span", {
        className: "red"
      }, "WARN"), " chunk \"charts\" is 512 kB after minification"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:18"), " ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "hmr update"), " /src/components/UsageChart.tsx"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:33"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "\u2713 built in"), " 1.94s"))
    }],
    'data-pipeline/codex': [{
      title: 'codex',
      tui: true,
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "\u2022"), " ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: 'var(--term-text)'
        }
      }, "Explored")), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0\u2514 Read jobs/backfill_events.py"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "\u2022"), " ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: 'var(--term-text)'
        }
      }, "Ran")), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0\u2514 uv run pytest tests/test_backfill.py"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "\xA0\xA0\u2514 14 passed \xB7 0 failed \xB7 41.3s"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "\u2022"), " Checkpointing works, so the job resumes from the last committed offset instead of restarting. The backfill in the next tab has been running for six hours and is unaffected by your laptop."), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "blue"
      }, "\u2022"), " Next I can add the p95 lag alert to the nightly run. Want that?")),
      bottom: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "rule"
      }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u203A"), " ", /*#__PURE__*/React.createElement("span", {
        className: "cursor"
      })), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "gpt-5.5 medium \xB7 ~/data-pipeline \xB7 backfill/events-v2 \xB7 Context 6% used"))
    }],
    'data-pipeline/backfill': [{
      title: 'uv',
      body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "prompt"
      }, "~/data-pipeline ", /*#__PURE__*/React.createElement("em", null, "backfill/events-v2")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "\u276F"), " ", /*#__PURE__*/React.createElement("span", {
        className: "cmd"
      }, "uv"), " run jobs/backfill_events.py --from 2024-01-01"), /*#__PURE__*/React.createElement("div", {
        className: "dim"
      }, "connected \xB7 batch size 5,000 \xB7 checkpoint every 60s"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:28:41"), " batch 4,102 ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "ok"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "20,510,000 rows")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:29:03"), " batch 4,103 ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "ok"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "checkpoint written")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:29:25"), " batch 4,104 ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "ok")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:30:18"), " ", /*#__PURE__*/React.createElement("span", {
        className: "red"
      }, "WARN"), " upstream throttled, retrying in 2s"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:30:42"), " batch 4,106 ", /*#__PURE__*/React.createElement("span", {
        className: "green"
      }, "ok"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "checkpoint written")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "02:31:09"), " ", /*#__PURE__*/React.createElement("span", {
        className: "dim"
      }, "elapsed 6h 12m \xB7 68% complete \xB7 eta 2h 54m")))
    }]
  }
};
Object.assign(window, {
  HERD
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tui/herdData.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Blog.jsx
try { (() => {
// Blog index + article — copy verbatim from herdr.dev/blog.
const POSTS = [['Sep 8, 2026', "Herdr raised a $6M seed. We're hiring.", 'Herdr raised a $6M seed led by Bessemer Venture Partners. The runtime stays open, and the money goes to people.'], ['Sep 7, 2026', 'Connecting the machines', 'Herdr 0.9 brings local and remote machines into one TUI client. Why it took longer than I expected, and where Herdr Cloud comes next.'], ['Aug 6, 2026', 'Herdr is joining Y Combinator. The runtime stays open.', 'Herdr is joining Y Combinator. The runtime is Apache-2.0 and stays open, and here is what the funding is actually for.'], ['Aug 3, 2026', 'Ten agents, three clients, 95% less CPU', 'Herdr stopped animating its sidebar, drawing hidden panes, and repainting unchanged frames during mouse movement. The busiest sessions gained the most.'], ['Jun 10, 2026', 'Coding agents are becoming runtimes', 'Coding agent CLIs are becoming developer infrastructure. Project instructions, lifecycle state, hooks, and terminal runtimes need shared contracts.']];
function Blog({
  go
}) {
  const {
    PostRow
  } = window.HerdrDesignSystem_db01ba;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHead, {
    eyebrow: "the blog",
    title: "Notes from the herd."
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '22px 0 0',
      color: 'var(--dim)',
      fontSize: 15.5,
      lineHeight: 1.7,
      maxWidth: '62ch'
    }
  }, "Product decisions, implementation writeups, and what we learn running agents on machines nobody is watching.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--line2)'
    }
  }, POSTS.map(([d, t, e]) => /*#__PURE__*/React.createElement(PostRow, {
    key: t,
    date: d,
    title: t,
    excerpt: e,
    onClick: () => go('article')
  }))));
}
function Article({
  go
}) {
  const {
    Toc
  } = window.HerdrDesignSystem_db01ba;
  const [cur, setCur] = React.useState('Why this took longer');
  const P = ({
    children
  }) => /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0'
    }
  }, children);
  const H2 = ({
    children
  }) => /*#__PURE__*/React.createElement("h2", {
    style: {
      font: '800 25px var(--disp)',
      letterSpacing: '-.03em',
      color: 'var(--ink)',
      margin: '46px 0 0',
      paddingTop: 18,
      borderTop: '1px solid var(--line)'
    }
  }, children);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,76ch) 224px',
      gap: 60,
      justifyContent: 'center',
      padding: '54px var(--gut) 76px',
      borderBottom: '1px solid var(--line2)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("article", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      color: 'var(--faint)',
      fontFamily: 'var(--mono)',
      fontSize: 11,
      letterSpacing: '.14em',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--spot)',
      cursor: 'pointer'
    },
    onClick: () => go('blog')
  }, "\u2190 Blog"), /*#__PURE__*/React.createElement("time", null, "September 7, 2026")), /*#__PURE__*/React.createElement("h1", {
    className: "hd-display",
    style: {
      fontSize: 'clamp(30px,3.6vw,52px)',
      letterSpacing: '-.045em',
      lineHeight: .95,
      margin: '18px 0 0'
    }
  }, "Connecting the machines"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      color: 'var(--dim)',
      fontSize: 16.5,
      lineHeight: 1.7
    }
  }, "The next step for Herdr is connecting the machines."), /*#__PURE__*/React.createElement("hr", {
    style: {
      margin: '34px 0 0',
      border: 0,
      borderTop: '1px solid var(--line2)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--dim)',
      fontSize: 16,
      lineHeight: 1.75
    }
  }, /*#__PURE__*/React.createElement(P, null, "Herdr already has ", /*#__PURE__*/React.createElement("code", {
    className: "hd-tag hd-tag--code"
  }, "--remote"), ", so you can attach to a remote machine. As agents run for multiple hours, sometimes you want them on a machine that stays alive 24/7. You don\u2019t want to keep your laptop open just because an agent is still working."), /*#__PURE__*/React.createElement(P, null, "But until now, each machine needed a separate Herdr client, usually in a different terminal tab. You had to remember where each agent was running and switch between those tabs to check on them. That was the bottleneck."), /*#__PURE__*/React.createElement(H2, null, "Why this took longer"), /*#__PURE__*/React.createElement(P, null, "Multiplexers like tmux and Zellij don\u2019t support one TUI client managing independent servers across machines. That was a niche use case. Agents are changing that. Now we want to run agents anywhere and control them from wherever we are."), /*#__PURE__*/React.createElement(P, null, "With 0.9, Herdr\u2019s outer UI is rendered on the client. The servers still own their sessions and supply the terminal views. The client can now bring those independent servers into the same TUI, instead of attaching to one server\u2019s entire interface."), /*#__PURE__*/React.createElement(H2, null, "Connecting your machines"), /*#__PURE__*/React.createElement(P, null, "With this update, you can run:"), /*#__PURE__*/React.createElement("pre", {
    style: {
      background: 'var(--panel)',
      border: '1px solid var(--line2)',
      padding: '16px 18px',
      fontSize: 13.5,
      lineHeight: 1.7,
      margin: '20px 0 0',
      color: 'var(--ink)'
    }
  }, "herdr machine add workbox"), /*#__PURE__*/React.createElement(P, null, "Give it your SSH target, and that machine\u2019s workspaces, tabs, and agents become available alongside your local ones in the same Herdr TUI. Switch machines without opening another client. The agents keep running on their own machines when you disconnect."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 30
    }
  }, /*#__PURE__*/React.createElement(Toc, {
    items: ['Why this took longer', 'Connecting your machines'],
    current: cur,
    onSelect: setCur
  })));
}
Object.assign(window, {
  Blog,
  Article
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Blog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
// herdr.dev homepage — copy verbatim from herdr.dev (Oct 2026).
function Home({
  go
}) {
  const {
    Ribbon,
    Eyebrow,
    CommandBox,
    Tag,
    StatStrip,
    Stat,
    FigureHead,
    FigureCaption,
    CapRow,
    EventPanel,
    Teaser
  } = window.HerdrDesignSystem_db01ba;
  const agentIcon = (f, n) => /*#__PURE__*/React.createElement("span", {
    key: n
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      '--m': `url('../../assets/agent-icons/${f}.svg')`
    }
  }), n);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: '68px var(--gut) 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(Ribbon, {
    href: "#"
  }, "We raised $6M. We\u2019re hiring")), /*#__PURE__*/React.createElement("span", {
    className: "hd-ram",
    style: {
      position: 'absolute',
      right: '-14%',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 'min(880px,62vw)',
      height: 'min(880px,62vw)',
      color: 'var(--mass)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "the agent runtime"), /*#__PURE__*/React.createElement("h1", {
    className: "hd-display",
    style: {
      fontSize: 'clamp(38px,6.6vw,132px)',
      letterSpacing: '-.055em',
      lineHeight: .88,
      margin: '24px 0 0',
      maxWidth: '20ch'
    }
  }, "Run them ", /*#__PURE__*/React.createElement("em", null, "anywhere."), " Leave them running."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--dim)',
      fontSize: 16,
      lineHeight: 1.7,
      maxWidth: '56ch',
      margin: '32px 0 0'
    }
  }, "Herdr is where your coding agents live. However many you run, across however many projects, each in its own terminal. Walk away and they keep working. ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--ink)',
      fontWeight: 400
    }
  }, "Come back from any machine and they're where you left them.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 38
    }
  }, /*#__PURE__*/React.createElement(CommandBox, {
    command: "curl -fsSL https://herdr.dev/install.sh | sh"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 20,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--faint)',
      fontFamily: 'var(--mono)',
      fontSize: 11.5,
      letterSpacing: '.04em'
    }
  }, "macOS \xB7 Linux \xB7 Windows \xB7 Apache 2.0 \xA0\u2014\xA0 ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--spot)'
    }
  }, "windows, homebrew, nix and manual install \u2192")), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('article'),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      fontSize: 15,
      fontWeight: 500,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "New"), " Connecting the machines ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--spot)',
      fontSize: 20,
      fontWeight: 500
    }
  }, "\u2192"))))), /*#__PURE__*/React.createElement(StatStrip, null, /*#__PURE__*/React.createElement(Stat, {
    value: "41,670",
    label: "github stars",
    icon: "star",
    live: true
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "1,191,376",
    label: "installs to date",
    icon: "download"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "1,445",
    label: "community plugins",
    icon: "grid"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "22",
    label: "agent CLIs detected",
    icon: "prompt"
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '40px var(--gut) 46px',
      borderBottom: '1px solid var(--line2)'
    }
  }, /*#__PURE__*/React.createElement(FigureHead, {
    right: "click an agent"
  }, "the herd, from a client that isn't there"), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--line2)',
      aspectRatio: '1438 / 620',
      minHeight: 420
    }
  }, /*#__PURE__*/React.createElement(HerdView, {
    style: {
      height: '100%',
      border: 0,
      fontSize: 'clamp(10px, .92vw, 14px)'
    }
  })), /*#__PURE__*/React.createElement(FigureCaption, null, "Three workspaces, four agents, two of them mid-task. ", /*#__PURE__*/React.createElement("b", null, "Nobody is attached to any of it right now."))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--line2)'
    }
  }, /*#__PURE__*/React.createElement(CapRow, {
    n: "01",
    title: "Always running.",
    aside: /*#__PURE__*/React.createElement(EventPanel, {
      rows: [{
        name: 'herdr-server',
        state: 'beat',
        label: 'up'
      }],
      note: "3 workspaces \xB7 4 agents \xB7 nobody attached"
    })
  }, "Herdr isn't an app you keep open. It's a server running in the background, and the terminals live inside it. Close the lid or drop the network and the agents keep working; restart the machine and Herdr brings the layout back and resumes their sessions."), /*#__PURE__*/React.createElement(CapRow, {
    n: "02",
    title: "You never hunt for the stuck one.",
    aside: /*#__PURE__*/React.createElement(EventPanel, {
      rows: [{
        name: 'web-dashboard',
        state: 'blocked'
      }, {
        name: 'herdr',
        state: 'working'
      }, {
        name: 'data-pipeline',
        state: 'idle'
      }]
    })
  }, "Herdr reads every pane and marks each agent working, blocked or idle. When one stops and needs an answer it says so, so you don't go pane by pane looking for whoever is waiting on you."), /*#__PURE__*/React.createElement(CapRow, {
    n: "03",
    title: "Agent-native.",
    aside: /*#__PURE__*/React.createElement(EventPanel, {
      tape: "herdr wait agent-status web-dashboard --status blocked"
    })
  }, "The CLI and the socket API are the same surface agents drive. They split panes, start each other, prompt each other, and wait until another agent is genuinely blocked instead of firing keystrokes and hoping."), /*#__PURE__*/React.createElement(CapRow, {
    n: "04",
    title: "Runs what you already run.",
    aside: /*#__PURE__*/React.createElement(EventPanel, {
      note: "22 agents detected out of the box"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hd-herd"
    }, [['claude', 'Claude Code'], ['codex-mask', 'Codex'], ['pi', 'Pi'], ['opencode', 'opencode'], ['cursor', 'Cursor'], ['grok', 'Grok'], ['github-copilot', 'Copilot'], ['hermes', 'Hermes']].map(([f, n]) => agentIcon(f, n))))
  }, "Claude Code, Codex, Cursor, opencode, Grok and the rest. Herdr doesn't wrap them or replace them, it just owns their terminals \u2014 one binary for macOS, Linux, and Windows."), /*#__PURE__*/React.createElement(CapRow, {
    n: "05",
    title: "All your machines. One Herdr.",
    aside: /*#__PURE__*/React.createElement(EventPanel, {
      rows: [{
        name: 'local',
        state: 'beat',
        label: 'connected'
      }, {
        name: 'workbox',
        state: 'beat',
        label: 'connected'
      }]
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'var(--ink)',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        color: 'var(--spot)',
        fontWeight: 400
      }
    }, "$"), " herdr machine add workbox"))
  }, "Your laptop, the desktop upstairs, a server you rent. Add them over SSH and their workspaces and agents sit alongside your local ones. Switch machines without opening another client. Disconnect and they keep working.")), /*#__PURE__*/React.createElement(Teaser, {
    label: "Herdr Cloud",
    note: "coming soon",
    title: "Same machines. No SSH setup.",
    cta: "Join the waitlist"
  }, "Connect your own machines to Herdr without configuring SSH. We're building it next."), /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: '96px var(--gut) 104px',
      borderBottom: '1px solid var(--line2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "hd-ram",
    style: {
      position: 'absolute',
      right: '-6%',
      bottom: 'calc(min(560px,54vw) * -0.22)',
      width: 'min(560px,54vw)',
      height: 'min(560px,54vw)',
      color: 'var(--mass)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "hd-display",
    style: {
      fontSize: 'clamp(36px,5.4vw,70px)',
      lineHeight: .93,
      margin: 0,
      maxWidth: '13ch'
    }
  }, "Give them somewhere to live."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      color: 'var(--dim)',
      fontSize: 15,
      maxWidth: '52ch',
      lineHeight: 1.75
    }
  }, "One command, and nothing else about your setup changes \u2014 the agent CLIs you already run keep working exactly as they did, except now they don't stop when you do."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 38
    }
  }, /*#__PURE__*/React.createElement(CommandBox, {
    command: "curl -fsSL https://herdr.dev/install.sh | sh"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      color: 'var(--faint)',
      fontFamily: 'var(--mono)',
      fontSize: 11.5
    }
  }, "Windows: ", /*#__PURE__*/React.createElement(Tag, {
    variant: "code"
  }, "irm https://herdr.dev/install.ps1 | iex"), " \xA0\u2014\xA0 ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--spot)'
    }
  }, "endpoint-protected install"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--spot)'
    }
  }, "all install methods \u2192")))));
}
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Plugins.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Shared page head (.ph on herdr.dev) used by blog + plugins.
function PageHead({
  eyebrow,
  title,
  children,
  side
}) {
  const {
    Eyebrow
  } = window.HerdrDesignSystem_db01ba;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '68px var(--gut) 44px',
      borderBottom: '1px solid var(--line2)',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) auto',
      gap: 60,
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "hd-display",
    style: {
      fontSize: 'clamp(34px,5vw,72px)',
      margin: '22px 0 0',
      maxWidth: '18ch'
    }
  }, title), children), side);
}

// Plugin entries are illustrative — the live index loads from GitHub's herdr-plugin topic.
const PLUGINS = [{
  owner: 'herdrdev',
  name: 'pane-notify',
  description: 'Desktop notifications when an agent goes blocked, with a jump-to-pane action.',
  stars: 412,
  lang: 'TypeScript',
  c: '#3178c6',
  updated: '2d ago'
}, {
  owner: 'ogulcancelik',
  name: 'herdr-worktrees',
  description: 'Spawn a workspace per git worktree and keep agents out of each other’s checkouts.',
  stars: 388,
  lang: 'Rust',
  c: '#dea584',
  updated: '5d ago'
}, {
  owner: 'mkessler',
  name: 'usage-bar',
  description: 'Shows 5h and weekly rate-limit usage for Claude Code and Codex in the sidebar.',
  stars: 251,
  lang: 'TypeScript',
  c: '#3178c6',
  updated: '1d ago'
}, {
  owner: 'tsuki',
  name: 'handoff',
  description: 'Pipe one agent’s final message into another agent’s prompt over the socket API.',
  stars: 197,
  lang: 'Python',
  c: '#3572A5',
  updated: '3d ago'
}, {
  owner: 'b-ray',
  name: 'tailscale-machines',
  description: 'Discovers machines on your tailnet and offers them to herdr machine add.',
  stars: 164,
  lang: 'Go',
  c: '#00ADD8',
  updated: '1w ago'
}, {
  owner: 'lune',
  name: 'sidebar-tokens',
  description: 'Extra sidebar tokens: cost so far, context used, last tool call.',
  stars: 98,
  lang: 'Lua',
  c: '#000080',
  updated: '4d ago'
}];
function Plugins() {
  const {
    SearchInput,
    Select,
    PluginCard,
    Button,
    StateDot
  } = window.HerdrDesignSystem_db01ba;
  const [q, setQ] = React.useState('');
  const [sort, setSort] = React.useState('Popular');
  let list = PLUGINS.filter(p => (p.owner + p.name + p.description).toLowerCase().includes(q.toLowerCase()));
  if (sort === 'Name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PageHead, {
    eyebrow: "the marketplace",
    title: "Built by the herd."
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '22px 0 0',
      color: 'var(--dim)',
      fontSize: 15.5,
      lineHeight: 1.7,
      maxWidth: '62ch'
    }
  }, "Community plugins published on GitHub, discovered automatically from the ", /*#__PURE__*/React.createElement("code", {
    className: "hd-tag hd-tag--code"
  }, "herdr-plugin"), " topic. Install any of them with ", /*#__PURE__*/React.createElement("code", {
    className: "hd-tag hd-tag--code"
  }, "herdr plugin install"), ", or publish your own and get listed."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      color: 'var(--faint)',
      fontSize: 13.5,
      display: 'flex',
      alignItems: 'center',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement(StateDot, {
    state: "idle"
  }), " Listings aren't reviewed by Herdr, so install at your own discretion. ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--spot)'
    }
  }, "Trust guidance \u2192"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap',
      padding: '20px var(--gut)',
      borderBottom: '1px solid var(--line2)'
    }
  }, /*#__PURE__*/React.createElement(SearchInput, {
    value: q,
    onChange: setQ
  }), /*#__PURE__*/React.createElement(Select, {
    label: "sort",
    value: sort,
    onChange: setSort,
    options: ['Popular', 'Trending', 'Recently updated', 'Newest', 'Name']
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '13px var(--gut)',
      color: 'var(--faint)',
      fontFamily: 'var(--mono)',
      fontSize: 11.5,
      borderBottom: '1px solid var(--line)'
    }
  }, list.length, " plugins \xB7 sorted by ", sort.toLowerCase()), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))',
      gap: 14,
      padding: '26px var(--gut) 34px'
    }
  }, list.map(p => /*#__PURE__*/React.createElement(PluginCard, _extends({
    key: p.name
  }, p, {
    langColor: p.c
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '40px var(--gut) 48px',
      borderTop: '1px solid var(--line2)',
      borderBottom: '1px solid var(--line2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--line2)',
      padding: '26px 28px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: '900 26px var(--disp)',
      letterSpacing: '-.035em'
    }
  }, "Want your plugin listed?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      color: 'var(--dim)',
      fontSize: 13.5,
      lineHeight: 1.75,
      maxWidth: '70ch'
    }
  }, "Add the GitHub topic ", /*#__PURE__*/React.createElement("code", {
    className: "hd-tag hd-tag--code"
  }, "herdr-plugin"), " to a public repository with a ", /*#__PURE__*/React.createElement("code", {
    className: "hd-tag hd-tag--code"
  }, "herdr-plugin.toml"), " manifest. The index picks it up on the next refresh. No submission, no review queue."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 22,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "solid"
  }, "How publishing works"), /*#__PURE__*/React.createElement(Button, null, "Author a plugin")))));
}
Object.assign(window, {
  PageHead,
  Plugins
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Plugins.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CapRow = __ds_scope.CapRow;

__ds_ns.EventPanel = __ds_scope.EventPanel;

__ds_ns.FigureHead = __ds_scope.FigureHead;

__ds_ns.FigureCaption = __ds_scope.FigureCaption;

__ds_ns.PluginCard = __ds_scope.PluginCard;

__ds_ns.PostRow = __ds_scope.PostRow;

__ds_ns.Ribbon = __ds_scope.Ribbon;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.StatStrip = __ds_scope.StatStrip;

__ds_ns.Teaser = __ds_scope.Teaser;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CommandBox = __ds_scope.CommandBox;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Lockup = __ds_scope.Lockup;

__ds_ns.ModeToggle = __ds_scope.ModeToggle;

__ds_ns.StateDot = __ds_scope.StateDot;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteNav = __ds_scope.SiteNav;

__ds_ns.Toc = __ds_scope.Toc;

__ds_ns.AgentSidebar = __ds_scope.AgentSidebar;

__ds_ns.TermPane = __ds_scope.TermPane;

__ds_ns.TermTabs = __ds_scope.TermTabs;

})();
