/* global React, IHome, IPlay, IBookOpen, IExam, IChat, IAdmin, ILogOut, ILang, IChevronDown, STRINGS, isRTL */
const { useState, useEffect, useCallback, useMemo, useRef, createContext, useContext } = React;

/* ===== AppContext — locale, surface, device, overlay state ===== */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

function AppProvider({ children, initial }) {
  const [state, setState] = useState(() => ({
    locale: 'de',
    surface: 'catalog',
    device: 'desktop',         // desktop | mobile
    showKbd: false,
    ...initial,
  }));

  const patch = (p) => setState(s => ({ ...s, ...p }));

  // reflect lang + dir on root
  useEffect(() => {
    document.documentElement.lang = state.locale;
    document.documentElement.dir = isRTL(state.locale) ? 'rtl' : 'ltr';
    document.documentElement.dataset.device = state.device;
  }, [state.locale, state.device]);

  const t = STRINGS[state.locale] || STRINGS.de;

  return (
    <AppCtx.Provider value={{ ...state, set: patch, t, isRTL: isRTL(state.locale) }}>
      {children}
    </AppCtx.Provider>
  );
}

/* ===== BrandMark ===== */
function BrandMark({ size = 26 }) {
  return (
    <span className="brand">
      <span className="brand__mark" style={{inlineSize: size, blockSize: size}} aria-hidden="true">
        {/* simple fish glyph in teal on paper */}
        <svg width={size} height={size} viewBox="0 0 26 26" style={{position:'absolute', inset:0}}>
          <circle cx="13" cy="13" r="13" fill="var(--teal)"/>
          <path d="M6 13c2.5-3 5-4 8-4 2 0 3.5.8 5 2.5l2-1.5v6l-2-1.5C17.5 16.2 16 17 14 17c-3 0-5.5-1-8-4z" fill="var(--paper)"/>
          <circle cx="10.5" cy="12" r="0.9" fill="var(--ink)"/>
        </svg>
      </span>
      <span>fishja</span>
    </span>
  );
}

/* ===== Top nav ===== */
function TopNav() {
  const { surface, set, locale, t } = useApp();

  const tabs = [
    { id: 'catalog',  label: t.nav.catalog,  Icon: IBookOpen },
    { id: 'detail',   label: t.nav.catalog+' · Detail', Icon: IBookOpen, hidden: true },
    { id: 'practice', label: t.nav.practice, Icon: IPlay },
    { id: 'exam',     label: t.nav.exam,     Icon: IExam },
    { id: 'chat',     label: t.nav.chat,     Icon: IChat },
    { id: 'admin',    label: t.nav.admin,    Icon: IAdmin },
  ];

  // the topnav visible tabs
  const visibleTabs = tabs.filter(tab => !tab.hidden);

  return (
    <nav className="topnav" aria-label="Main">
      <div className="topnav__left">
        <a className="brand" href="#" onClick={(e)=>{e.preventDefault(); set({surface:'catalog'})}}>
          <span className="brand__mark" aria-hidden="true"/>
          <span>fishja</span>
        </a>
        <div className="topnav__tabs only-desktop">
          {visibleTabs.map(tab => (
            <button
              key={tab.id}
              className="topnav__tab"
              aria-current={surface === tab.id || (surface === 'detail' && tab.id === 'catalog') ? 'page' : undefined}
              onClick={() => set({surface: tab.id})}
            >
              <tab.Icon size={15}/> <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="topnav__right">
        <LocaleSwitch/>
        <span className="badge" title="signed in as admin">ADMIN</span>
        <div className="only-desktop" aria-hidden="true" style={{inlineSize:1, blockSize:22, background:'var(--rule)'}}/>
        <button className="btn btn--ghost btn--sm" title={t.logout}>
          <ILogOut size={14}/> <span className="only-desktop">{t.logout}</span>
        </button>
      </div>
    </nav>
  );
}

function LocaleSwitch() {
  const { locale, set } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(()=>{
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) };
    document.addEventListener('click', h); return () => document.removeEventListener('click', h);
  }, []);

  const LANGS = [
    { id: 'de', label: 'Deutsch',  code: 'DE' },
    { id: 'en', label: 'English',  code: 'EN' },
    { id: 'fa', label: 'فارسی',    code: 'FA' },
    { id: 'ar', label: 'العربية',  code: 'AR' },
    { id: 'ru', label: 'Русский',  code: 'RU' },
  ];
  const current = LANGS.find(l=>l.id===locale) || LANGS[0];

  return (
    <div ref={ref} style={{position:'relative'}}>
      <button
        className="btn btn--ghost btn--sm"
        onClick={()=>setOpen(o=>!o)}
        aria-expanded={open}
        aria-label="Change language"
      >
        <span className="mono tiny" style={{color:'var(--ink-40)'}}>{current.code}</span>
        <span style={{fontSize:13}}>{current.label}</span>
        <IChevronDown size={14}/>
      </button>
      {open && (
        <div
          role="menu"
          style={{
            position:'absolute',
            insetInlineEnd:0, insetBlockStart:'calc(100% + 6px)',
            minInlineSize:200,
            background:'var(--paper-raised)',
            border:'1px solid var(--rule)',
            borderRadius:'var(--r-md)',
            padding:4, zIndex:50,
          }}>
          {LANGS.map(l => (
            <button
              key={l.id}
              role="menuitem"
              onClick={()=>{ set({locale:l.id}); setOpen(false); }}
              style={{
                display:'flex', alignItems:'center', gap:10, inlineSize:'100%',
                paddingInline:10, paddingBlock:8, borderRadius:3,
                background: l.id===locale ? 'var(--paper-sunken)' : 'transparent',
                textAlign:'start',
              }}
            >
              <span className="mono tiny" style={{inlineSize:24, color: l.id===locale ? 'var(--teal-ink)' : 'var(--ink-40)'}}>{l.code}</span>
              <span style={{fontSize:14}}>{l.label}</span>
              {l.id===locale && <span style={{marginInlineStart:'auto'}} className="tiny teal">•</span>}
              {(l.id==='fa' || l.id==='ar') && <span className="tiny ink-40" style={{marginInlineStart:'auto'}}>RTL</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== Bottom tab bar for mobile ===== */
function TabBar() {
  const { surface, set, t } = useApp();
  const tabs = [
    { id: 'catalog',  Icon: IBookOpen, label: t.nav.catalog },
    { id: 'practice', Icon: IPlay,     label: t.nav.practice },
    { id: 'exam',     Icon: IExam,     label: t.nav.exam },
    { id: 'chat',     Icon: IChat,     label: t.nav.chat },
    { id: 'admin',    Icon: IAdmin,    label: t.nav.admin },
  ];
  return (
    <div className="tabbar only-mobile" aria-label="Main">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className="tabbar__btn"
          aria-current={surface === tab.id || (surface === 'detail' && tab.id==='catalog') ? 'page' : undefined}
          onClick={() => set({surface: tab.id})}
        >
          <tab.Icon size={18}/>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ===== Reusable page head ===== */
function PageHead({ eyebrow, title, meta, children }) {
  return (
    <header className="section-head">
      <div style={{minInlineSize:0}}>
        {eyebrow && <div className="crumb">{eyebrow}</div>}
        {title && <h1 style={{marginBlockStart:8}}>{title}</h1>}
        {meta && <p className="ink-60 small" style={{marginBlockStart:10, maxInlineSize:'64ch'}}>{meta}</p>}
      </div>
      <div className="flex gap-3 items-center">{children}</div>
    </header>
  );
}

Object.assign(window, { AppProvider, AppCtx, useApp, TopNav, TabBar, PageHead, BrandMark });
