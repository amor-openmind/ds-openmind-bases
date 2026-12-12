/* @jsx React.createElement */

const DEFAULTS = JSON.parse(document.getElementById("tweak-defaults").textContent.match(/\{[\s\S]*\}/)[0]);

function App() {
  const [state, setState] = React.useState(DEFAULTS);
  const [tweaksVisible, setTweaksVisible] = React.useState(false);

  React.useEffect(() => {
    // Tweak mode protocol
    const onMsg = (e) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "__activate_edit_mode") setTweaksVisible(true);
      if (e.data.type === "__deactivate_edit_mode") setTweaksVisible(false);
    };
    window.addEventListener("message", onMsg);
    window.parent?.postMessage({type: "__edit_mode_available"}, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const setAndPersist = React.useCallback((edits) => {
    setState(s => ({...s, ...edits}));
    try { window.parent?.postMessage({type: "__edit_mode_set_keys", edits}, "*"); } catch {}
  }, []);

  const lang = state.locale;
  const t = COPY[lang] || COPY.en;
  const langInfo = LANGS.find(l => l.code === lang) || LANGS[0];

  // Update document dir/lang on change
  React.useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langInfo.dir;
  }, [lang, langInfo.dir]);

  return (
    <div className="landing">
      <Header lang={lang} setLang={(v) => setAndPersist({locale: v})} t={t}/>
      <main>
        <Hero t={t} lang={lang} illustration={state.heroIllustration}/>
        <Proof t={t} lang={lang}/>
        <HowItWorks t={t} lang={lang}/>
        <SourceSection t={t} lang={lang}/>
      </main>
      <SiteFooter t={t} lang={lang} showTicker={state.showLanguageTicker}/>
      <Tweaks visible={tweaksVisible} state={state} set={setAndPersist}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
