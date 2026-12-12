/* @jsx React.createElement */
// Header + language menu + app shell

const Lockup = ({paper}) => (
  <a href="#" aria-label="fishja" style={{display: 'inline-flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'inherit'}}>
    <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={paper ? '#1F6E78' : '#8FC2C7'} />
      <path d="M15,17 q5,0 5,5 t5,5 q5,0 5,-5 t5,-5" stroke={paper ? '#F6F2EC' : '#12434C'} strokeWidth="2.5" fill="none" />
    </svg>
    <span style={{fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em'}}>fishja</span>
  </a>
);

const LANGS = [
  {code: 'de', label: 'Deutsch',  dir: 'ltr'},
  {code: 'en', label: 'English',  dir: 'ltr'},
  {code: 'fa', label: 'فارسی',    dir: 'rtl'},
  {code: 'ar', label: 'العربية',   dir: 'rtl'},
  {code: 'ru', label: 'Русский',  dir: 'ltr'},
];

const LangMenu = ({value, onChange}) => {
  const [open, setOpen] = React.useState(false);
  const current = LANGS.find(l => l.code === value) || LANGS[0];
  return (
    <div style={{position: 'relative'}}>
      <button
        className="btn btn--ghost btn--sm"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <span className="lang-chip" style={{border: 'none', padding: 0, textTransform: 'uppercase', fontFamily: 'var(--font-mono)'}}>{current.code}</span>
        <span style={{color: 'var(--fg-2)', fontSize: 13}}>{current.label}</span>
        <span aria-hidden="true" style={{color: 'var(--fg-3)'}}>▾</span>
      </button>
      {open && (
        <div className="menu" style={{position: 'absolute', insetInlineEnd: 0, marginBlockStart: 6, zIndex: 10}}>
          {LANGS.map(l => (
            <div
              key={l.code}
              className="menu__item"
              aria-current={l.code === value}
              onClick={() => { onChange(l.code); setOpen(false); }}
            >
              <span>{l.label}</span>
              <span className="mono" style={{marginInlineStart: 'auto', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-3)'}}>{l.code}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Header = ({lang, setLang, onNav, route}) => (
  <header style={{
    display: 'flex', alignItems: 'center', gap: 24,
    paddingInline: 32, paddingBlock: 16,
    borderBlockEnd: '1px solid var(--hairline)',
  }}>
    <Lockup />
    <nav style={{display: 'flex', gap: 4, marginInlineStart: 16}}>
      {[['home', 'Start'], ['practice', 'Üben'], ['review', 'Prüfen'], ['chat', 'Assistent']].map(([k, label]) => (
        <button
          key={k}
          onClick={() => onNav(k)}
          className="btn btn--ghost btn--sm"
          style={{color: route === k ? 'var(--fg)' : 'var(--fg-2)', fontWeight: route === k ? 500 : 400}}
        >{label}</button>
      ))}
    </nav>
    <div style={{marginInlineStart: 'auto', display: 'flex', gap: 8, alignItems: 'center'}}>
      <LangMenu value={lang} onChange={setLang} />
      <Button variant="ghost" size="sm">Abmelden</Button>
    </div>
  </header>
);

const AppShell = ({children, lang, setLang, onNav, route}) => (
  <div style={{minBlockSize: '100vh', display: 'flex', flexDirection: 'column'}}>
    <Header lang={lang} setLang={setLang} onNav={onNav} route={route} />
    <main style={{flex: 1}}>{children}</main>
  </div>
);

Object.assign(window, {Lockup, LangMenu, Header, AppShell, LANGS});
