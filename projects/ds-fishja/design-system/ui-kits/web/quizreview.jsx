/* @jsx React.createElement */
// Quiz review — answer sheet with status badges

const REVIEW_ITEMS = [
  {n: 1,  status: 'correct',   chapter: 'Gerätekunde', stem: 'Welche Hakengröße ist bei der Stippfischerei üblich?'},
  {n: 2,  status: 'correct',   chapter: 'Gerätekunde', stem: 'Die Hauptschnur beim Grundangeln beträgt üblicherweise …'},
  {n: 3,  status: 'incorrect', chapter: 'Fischkunde',  stem: 'Welcher Fisch hat eine Fettflosse?'},
  {n: 4,  status: 'review',    chapter: 'Gewässerkunde', stem: 'Was bezeichnet man als „Sprungschicht"?'},
  {n: 5,  status: 'correct',   chapter: 'Gewässerkunde', stem: 'Welche Uferzone ist am artenreichsten?'},
  {n: 6,  status: 'correct',   chapter: 'Rechtskunde',   stem: 'Wer darf einen Fischereischein ausstellen?'},
  {n: 7,  status: 'incorrect', chapter: 'Rechtskunde',   stem: 'Welche Schonzeit gilt für den Hecht in Bayern?'},
  {n: 8,  status: 'correct',   chapter: 'Naturschutz',  stem: 'Welche Pflanze steht in Bayern unter Schutz?'},
];

const STATUS = {
  correct:   {label: 'Richtig',     color: '#2F7A4C'},
  incorrect: {label: 'Falsch',      color: '#B43A2F'},
  review:    {label: 'Wiederholen', color: '#B5791A'},
};

const ReviewRow = ({item}) => {
  const s = STATUS[item.status];
  return (
    <a href="#" style={{
      display: 'grid',
      gridTemplateColumns: '40px 120px 1fr auto',
      gap: 16, alignItems: 'center',
      paddingInline: 20, paddingBlock: 14,
      borderBlockEnd: '1px solid var(--hairline)',
      color: 'inherit', textDecoration: 'none', minBlockSize: 56,
    }}>
      <span className="mono" style={{fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-3)'}}>{String(item.n).padStart(2, '0')}</span>
      <span style={{fontSize: 13, color: 'var(--fg-2)'}}>{item.chapter}</span>
      <span style={{fontSize: 15, color: 'var(--fg)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{item.stem}</span>
      <span style={{
        fontSize: 12, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase',
        color: s.color, border: `1px solid ${s.color}66`,
        paddingInline: 8, paddingBlock: 2, borderRadius: 2, whiteSpace: 'nowrap',
      }}>{s.label}</span>
    </a>
  );
};

const QuizReview = () => {
  const counts = REVIEW_ITEMS.reduce((acc, i) => (acc[i.status]++, acc), {correct: 0, incorrect: 0, review: 0});
  return (
    <div style={{maxInlineSize: 980, marginInline: 'auto', paddingInline: 32, paddingBlock: 48}}>
      <Eyebrow style={{marginBlockEnd: 12}}>Probeprüfung · 14. April 2026</Eyebrow>
      <h1 style={{fontSize: 40, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.08, margin: 0, marginBlockEnd: 16}}>
        46 von 60 richtig.
      </h1>
      <p style={{fontSize: 16, lineHeight: 1.6, color: 'var(--fg-2)', marginBlockEnd: 40, maxInlineSize: '58ch'}}>
        Sie haben bestanden. Die Prüfung gilt als bestanden ab 45 korrekten Antworten. Sehen Sie sich unten die 14 Fragen an, die Sie wiederholen oder nacharbeiten können.
      </p>

      <div style={{display: 'flex', gap: 24, marginBlockEnd: 32}}>
        <div><div style={{fontSize: 32, fontWeight: 700}}>{counts.correct}</div><div style={{fontSize: 13, color: '#2F7A4C', letterSpacing: '0.04em', textTransform: 'uppercase'}}>Richtig</div></div>
        <div><div style={{fontSize: 32, fontWeight: 700}}>{counts.incorrect}</div><div style={{fontSize: 13, color: '#B43A2F', letterSpacing: '0.04em', textTransform: 'uppercase'}}>Falsch</div></div>
        <div><div style={{fontSize: 32, fontWeight: 700}}>{counts.review}</div><div style={{fontSize: 13, color: '#B5791A', letterSpacing: '0.04em', textTransform: 'uppercase'}}>Wiederholen</div></div>
      </div>

      <div style={{border: '1px solid var(--hairline)', borderRadius: 8, overflow: 'hidden'}}>
        {REVIEW_ITEMS.map((item, i) => (
          <div key={item.n} style={{borderBlockEnd: i === REVIEW_ITEMS.length - 1 ? 'none' : undefined}}>
            <ReviewRow item={item} />
          </div>
        ))}
      </div>

      <div style={{display: 'flex', gap: 12, marginBlockStart: 28}}>
        <Button variant="primary">Falsche Antworten üben</Button>
        <Button variant="secondary">Zur Übersicht</Button>
      </div>
    </div>
  );
};

Object.assign(window, {QuizReview});
