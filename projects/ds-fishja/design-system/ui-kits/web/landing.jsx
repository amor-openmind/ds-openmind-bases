/* @jsx React.createElement */
// Landing screen — editorial hero

const Landing = ({onCta}) => (
  <div style={{paddingInline: 32, paddingBlockStart: 96, paddingBlockEnd: 120, maxInlineSize: 1040, marginInline: 'auto'}}>
    <div className="eyebrow" style={{fontSize: 12, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-2)', marginBlockEnd: 20}}>
      Vorbereitung · Bayerische Fischerprüfung
    </div>
    <h1 style={{
      fontSize: 'clamp(2.75rem, 1.5rem + 3vw, 4.5rem)',
      fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.04,
      margin: 0, maxInlineSize: '16ch', textWrap: 'balance'
    }}>
      Die Fischerprüfung,<br/>ruhig und gründlich vorbereitet.
    </h1>
    <p style={{fontSize: '1.125rem', lineHeight: 1.6, color: 'var(--fg-2)', marginBlockStart: 28, maxInlineSize: '58ch'}}>
      Alle 1.500 Prüfungsfragen der LfL Bayern, in fünf Sprachen. Mit Paragraphenverweisen und klaren Erklärungen. Kein Glücksrad, keine Streaks.
    </p>
    <div style={{display: 'flex', gap: 12, marginBlockStart: 36, flexWrap: 'wrap'}}>
      <Button variant="primary" size="lg" onClick={onCta}>Probe­prüfung beginnen</Button>
      <Button variant="ghost"   size="lg">So funktioniert es</Button>
    </div>

    <hr className="divider" style={{marginBlock: 80, border: 0, borderBlockStart: '1px solid var(--divider)'}} />

    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40}}>
      {[
        ['1.500', 'Originalfragen', 'Direkt aus dem LfL-Katalog, jährlich abgeglichen.'],
        ['5', 'Sprachen', 'Deutsch, English, فارسی, العربية, Русский.'],
        ['60 Min.', 'Prüfungssimulation', 'Gleiche Struktur, gleiche Fächer, echter Zeitdruck.'],
      ].map(([stat, label, copy]) => (
        <div key={label}>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1}}>{stat}</div>
          <div style={{fontSize: 14, fontWeight: 500, color: 'var(--fg)', marginBlockStart: 10}}>{label}</div>
          <div style={{fontSize: 14, color: 'var(--fg-2)', lineHeight: 1.55, marginBlockStart: 6}}>{copy}</div>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, {Landing});
