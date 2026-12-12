/* @jsx React.createElement */
// Chat assistant — sidebar + thread + composer

const CHAT_SAMPLES = [
  {role: 'user',      text: 'Darf ich im April mit der Spinnrute auf Hecht angeln?'},
  {role: 'assistant', text: 'Nein. In Bayern gilt für den Hecht eine Schonzeit vom 15. Februar bis einschließlich 30. April. In diesem Zeitraum darf er nicht gezielt beangelt werden.', cite: '§ 11 Abs. 2 AVFiG'},
  {role: 'user',      text: 'Gibt es Ausnahmen?'},
  {role: 'assistant', text: 'In wenigen Sondergewässern mit Bewirtschaftungsauflagen sind Ausnahmen möglich. Die zuständige Fischereibehörde oder der Gewässerwart erteilt Auskunft. Für die Prüfung gilt: Schonzeit beachten.'},
];

const ChatMessage = ({m}) => (
  <div style={{display: 'flex', gap: 14, paddingBlock: 20, borderBlockEnd: '1px solid var(--hairline)'}}>
    <div style={{
      flex: '0 0 auto', inlineSize: 28, blockSize: 28, borderRadius: 999,
      background: m.role === 'user' ? 'transparent' : '#8FC2C7',
      border: m.role === 'user' ? '1px solid var(--divider)' : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 12, fontWeight: 600, color: m.role === 'user' ? 'var(--fg-2)' : '#12434C',
      fontFamily: 'var(--font-mono)',
    }}>{m.role === 'user' ? 'SIE' : 'f'}</div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 12, fontWeight: 500, color: 'var(--fg-2)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBlockEnd: 6}}>
        {m.role === 'user' ? 'Sie' : 'fishja-Assistent'}
      </div>
      <div style={{fontSize: 15.5, lineHeight: 1.65, color: 'var(--fg)'}}>{m.text}</div>
      {m.cite && (
        <div style={{marginBlockStart: 10, fontSize: 13, color: 'var(--fg-2)'}}>
          Rechtsgrundlage: <ParaCite>{m.cite}</ParaCite>
        </div>
      )}
    </div>
  </div>
);

const Composer = ({onSend}) => {
  const [v, setV] = React.useState('');
  return (
    <form onSubmit={e => {e.preventDefault(); if(v.trim()){ onSend(v); setV(''); }}}
      style={{display: 'flex', gap: 8, alignItems: 'flex-end', padding: 16, borderBlockStart: '1px solid var(--hairline)', background: 'var(--bg)'}}
    >
      <textarea
        className="textarea"
        placeholder="Stellen Sie eine Frage zur Fischerprüfung…"
        rows={1}
        value={v}
        onChange={e => setV(e.target.value)}
        style={{flex: 1, minBlockSize: 44, lineHeight: 1.5}}
      />
      <Button variant="primary" type="submit" disabled={!v.trim()}>Senden</Button>
    </form>
  );
};

const ChatSidebar = () => (
  <aside style={{
    inlineSize: 260, borderInlineEnd: '1px solid var(--hairline)',
    padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 4,
  }}>
    <Eyebrow style={{marginBlockEnd: 12, paddingInline: 10}}>Verläufe</Eyebrow>
    {[
      'Schonzeiten Hecht',
      'Fangmeldung richtig ausfüllen',
      'Unterschied Barsch / Zander',
      'Prüfung wiederholen – Frist',
    ].map((t, i) => (
      <button key={t} className="menu__item" style={{
        border: 'none', background: i === 0 ? 'color-mix(in oklab, var(--fg) 6%, transparent)' : 'transparent',
        textAlign: 'start', fontSize: 14, color: 'var(--fg)', paddingInline: 10,
      }}>{t}</button>
    ))}
    <Button variant="secondary" size="sm" style={{marginBlockStart: 16}}>+ Neue Frage</Button>
  </aside>
);

const ChatAssistant = () => {
  const [msgs, setMsgs] = React.useState(CHAT_SAMPLES);
  const onSend = (text) => setMsgs(m => [...m, {role: 'user', text}]);
  return (
    <div style={{display: 'flex', blockSize: 'calc(100vh - 72px)'}}>
      <ChatSidebar />
      <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
        <div style={{flex: 1, overflowY: 'auto', paddingInline: 32}}>
          <div style={{maxInlineSize: 720, marginInline: 'auto', paddingBlockStart: 28}}>
            <Eyebrow>Verlauf</Eyebrow>
            <h2 style={{fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', margin: '8px 0 24px'}}>Schonzeiten Hecht</h2>
            {msgs.map((m, i) => <ChatMessage key={i} m={m} />)}
          </div>
        </div>
        <div style={{maxInlineSize: 720, marginInline: 'auto', inlineSize: '100%'}}>
          <Composer onSend={onSend} />
          <div style={{fontSize: 12, color: 'var(--fg-3)', textAlign: 'center', paddingBlock: 10}}>
            Der Assistent gibt Hinweise zur Prüfungsvorbereitung. Für verbindliche Auskünfte wenden Sie sich an Ihre Fischereibehörde.
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {ChatAssistant, ChatMessage, Composer, ChatSidebar});
