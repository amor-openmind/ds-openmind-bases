/* @jsx React.createElement */

const Header = ({lang, setLang, t}) => {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef(null);
  const current = LANGS.find(l => l.code === lang) || LANGS[0];

  React.useEffect(() => {
    const onDoc = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className="site-header">
      <div className="page">
        <div className="site-header__row">
          <a className="site-header__brand" href="#top" aria-label="fishja">
            <Logomark size={26}/>
            <span className="site-header__wordmark">fishja</span>
          </a>

          <div className="site-header__actions">
            <div style={{position: "relative"}} ref={menuRef}>
              <button
                className="icon-btn"
                aria-expanded={open}
                aria-haspopup="menu"
                onClick={() => setOpen(o => !o)}
              >
                <IGlobe/>
                <span className="lang-code">{current.code}</span>
                <span style={{color: "var(--fg-2)", fontSize: 13}} className="native" lang={current.code}>
                  {current.native}
                </span>
                <span className="lang-caret" aria-hidden="true">▾</span>
              </button>
              {open && (
                <div className="lang-menu" role="menu">
                  {LANGS.map(l => (
                    <button
                      key={l.code}
                      role="menuitem"
                      aria-current={l.code === lang}
                      onClick={() => { setLang(l.code); setOpen(false); }}
                    >
                      <span className="lang-code">{l.code}</span>
                      <span className="native" lang={l.code}>{l.native}</span>
                      {l.code === lang
                        ? <span className="lang-menu__check"><ICheck/></span>
                        : <span className="lang-menu__code">{l.dir}</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a className="btn btn--ghost btn--sm" href="#signin" style={{gap: 8}}>
              <ILogIn/>
              <span>{t.signIn}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

Object.assign(window, { Header });
