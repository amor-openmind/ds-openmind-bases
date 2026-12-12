/* @jsx React.createElement */

const Tweaks = ({visible, state, set}) => {
  if (!visible) return null;
  const Opt = ({k, v, label}) => (
    <button
      aria-pressed={state[k] === v}
      onClick={() => set({[k]: v})}
    >{label}</button>
  );
  const Bool = ({k, label}) => (
    <button
      aria-pressed={!!state[k]}
      onClick={() => set({[k]: !state[k]})}
    >{state[k] ? "On" : "Off"} · {label}</button>
  );
  return (
    <aside className="tweaks" aria-label="Tweaks">
      <h4>Tweaks</h4>
      <div className="tweaks__row">
        <span className="tweaks__label">Locale</span>
        <div className="tweaks__options">
          {LANGS.map(l => (
            <Opt key={l.code} k="locale" v={l.code} label={l.code.toUpperCase()}/>
          ))}
        </div>
      </div>
      <div className="tweaks__row">
        <span className="tweaks__label">Hero illustration</span>
        <div className="tweaks__options">
          <Opt k="heroIllustration" v="bavaria-lake" label="Lake"/>
          <Opt k="heroIllustration" v="none" label="None"/>
        </div>
      </div>
      <div className="tweaks__row">
        <span className="tweaks__label">Timeline</span>
        <div className="tweaks__options">
          <Opt k="timelineStyle" v="connected" label="Connected"/>
          <Opt k="timelineStyle" v="grid" label="Grid (old)"/>
        </div>
      </div>
      <div className="tweaks__row">
        <span className="tweaks__label">Language ticker</span>
        <div className="tweaks__options">
          <Bool k="showLanguageTicker" label="ticker"/>
        </div>
      </div>
    </aside>
  );
};

Object.assign(window, { Tweaks });
