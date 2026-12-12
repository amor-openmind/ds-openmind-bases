/* @jsx React.createElement */
// Quiz practice — single question mode

const SAMPLE_Q = {
  id: 47, chapter: 'Fischkunde', index: 7, total: 60,
  stem: 'Welches Merkmal unterscheidet Salmoniden von allen anderen Fischfamilien in bayerischen Gewässern?',
  cite: '§ 3 Abs. 1 Nr. 2 AVFiG',
  options: [
    {id: 'a', text: 'Sie besitzen eine kleine Fettflosse zwischen Rücken- und Schwanzflosse.'},
    {id: 'b', text: 'Sie haben durchgehend zwei Rückenflossen.'},
    {id: 'c', text: 'Sie besitzen Barteln an der Unterlippe.'},
    {id: 'd', text: 'Ihre Schuppen sind deutlich größer als bei Cypriniden.'},
  ],
  correct: 'a',
};

const OptionCard = ({opt, selected, onSelect, letter}) => (
  <label
    onClick={() => onSelect(opt.id)}
    style={{
      display: 'flex', gap: 14, alignItems: 'flex-start',
      padding: '16px 18px',
      border: `1px solid ${selected ? 'var(--teal-highlight)' : 'var(--divider)'}`,
      boxShadow: selected ? 'inset 0 0 0 1px var(--teal-highlight)' : 'none',
      borderRadius: 4, cursor: 'pointer', minBlockSize: 44,
      transition: 'border-color 120ms var(--ease)',
    }}
  >
    <span style={{
      flex: '0 0 auto',
      inlineSize: 28, blockSize: 28, borderRadius: 999,
      border: `1.5px solid ${selected ? 'var(--teal-highlight)' : 'var(--divider)'}`,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 13, fontWeight: 500, color: selected ? 'var(--teal-highlight)' : 'var(--fg-2)',
      fontFamily: 'var(--font-mono)',
    }}>{letter}</span>
    <span style={{fontSize: 16, lineHeight: 1.55}}>{opt.text}</span>
  </label>
);

const QuizPractice = ({onSubmit}) => {
  const q = SAMPLE_Q;
  const [selected, setSelected] = React.useState(null);
  const [marked, setMarked] = React.useState(false);
  return (
    <div style={{maxInlineSize: 760, marginInline: 'auto', paddingInline: 32, paddingBlock: 48}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBlockEnd: 24}}>
        <Eyebrow>Frage {q.index} von {q.total} · {q.chapter}</Eyebrow>
        <button className="btn btn--ghost btn--sm" onClick={() => setMarked(m => !m)}>
          {marked ? '✓ Für Prüfung gemerkt' : 'Für Prüfung merken'}
        </button>
      </div>

      <div style={{marginBlockEnd: 32}}>
        <ProgressBar value={q.index} max={q.total} />
      </div>

      <h2 style={{fontSize: 26, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.25, margin: 0, marginBlockEnd: 8, textWrap: 'balance'}}>
        {q.stem}
      </h2>
      <div style={{fontSize: 13, color: 'var(--fg-2)', marginBlockEnd: 28}}>
        Rechtsgrundlage: <ParaCite>{q.cite}</ParaCite>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        {q.options.map((opt, i) => (
          <OptionCard
            key={opt.id}
            opt={opt}
            selected={selected === opt.id}
            onSelect={setSelected}
            letter={'ABCD'[i]}
          />
        ))}
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', marginBlockStart: 36}}>
        <Button variant="ghost">Zurück</Button>
        <Button variant="primary" disabled={!selected} onClick={() => onSubmit && onSubmit(selected)}>
          Antwort prüfen
        </Button>
      </div>
    </div>
  );
};

Object.assign(window, {QuizPractice, OptionCard});
