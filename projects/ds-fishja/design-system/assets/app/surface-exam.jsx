/* global React, useApp, CHAPTERS, QUESTIONS, formatNum, formatCat,
   IClock, IArrowRight, IArrowLeft, ICheck, IX, IBookmark, IBookmarkFill, IFlag */

// Build a fake 60-question exam by cycling our 12 sample questions.
const buildExam = () => {
  const out = [];
  for (let i=0;i<60;i++) out.push(QUESTIONS[i % QUESTIONS.length]);
  return out;
};

function ExamSurface() {
  const { locale, t, set } = useApp();
  const [stage, setStage] = React.useState('running'); // 'running' | 'submitted'
  const [exam] = React.useState(buildExam);
  const [i, setI] = React.useState(0);
  const [picks, setPicks] = React.useState(() => {
    // preload some answers to make it feel mid-exam
    const p = {};
    for (let n=0;n<46;n++) p[n] = exam[n].answer; // assume mostly right
    p[7] = 1; p[22] = 0; p[35] = 2; // a few wrong
    return p;
  });
  const [flagged, setFlagged] = React.useState(new Set([12, 28]));
  const [timeLeft, setTimeLeft] = React.useState(60*39); // 39 minutes left

  React.useEffect(() => {
    if (stage !== 'running') return;
    const t = setInterval(() => setTimeLeft(x => Math.max(0, x-1)), 1000);
    return () => clearInterval(t);
  }, [stage]);

  const answered = Object.keys(picks).length;
  const qt = exam[i];
  const ch = CHAPTERS.find(c => c.id === qt.ch);

  const pick = (n) => setPicks({...picks, [i]: n});
  const toggleFlag = () => {
    const s = new Set(flagged); s.has(i) ? s.delete(i) : s.add(i); setFlagged(s);
  };
  const mm = String(Math.floor(timeLeft/60)).padStart(2,'0');
  const ss = String(timeLeft%60).padStart(2,'0');

  // keyboard
  React.useEffect(() => {
    if (stage !== 'running') return;
    const h = (e) => {
      if (e.target.matches('input,textarea')) return;
      if (['1','2','3','4'].includes(e.key)) { const n = +e.key-1; if (n < qt.options.length) pick(n); }
      if (e.key === 'ArrowRight') setI(x => Math.min(exam.length-1, x+1));
      if (e.key === 'ArrowLeft')  setI(x => Math.max(0, x-1));
      if (e.key === 'f' || e.key === 'F') toggleFlag();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [i, picks, flagged, stage]);

  if (stage === 'submitted') return <ExamResult exam={exam} picks={picks} onReset={() => { setStage('running'); setI(0); }}/>;

  const LETTERS = ['A','B','C','D'];
  return (
    <div className="page" style={{maxInlineSize:1200}}>
      {/* top status strip */}
      <div style={{
        display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center', gap:'var(--s-4)',
        paddingBlock:'var(--s-3)', paddingInline:'var(--s-5)',
        background:'var(--paper-raised)', border:'1px solid var(--rule)', borderRadius:'var(--r-md)',
        marginBlockEnd:'var(--s-6)',
      }}>
        <div className="col" style={{gap:2, minInlineSize:0}}>
          <span className="eyebrow">{{de:'Probeprüfung',en:'Mock exam',fa:'آزمون آزمایشی',ar:'امتحان تجريبي',ru:'Пробный экзамен'}[locale]}</span>
          <span className="small ink-60">
            <span className="mono" style={{color:'var(--ink)'}}>{formatNum(answered, locale)}</span> / {formatNum(exam.length, locale)} { {de:'beantwortet',en:'answered',fa:'پاسخ‌داده',ar:'مُجاب',ru:'отвечено'}[locale] }
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <IClock size={16} style={{color:'var(--ink-60)'}}/>
          <span className="mono" style={{fontSize:20, fontWeight:500, letterSpacing:'-0.02em', color: timeLeft < 5*60 ? 'var(--bad)' : 'var(--ink)'}}>
            {mm}:{ss}
          </span>
        </div>
        <div className="flex gap-2 justify-end">
          <button className="btn btn--sm only-desktop" onClick={()=>setStage('submitted')}>
            { {de:'Vorzeitig abgeben',en:'Submit early',fa:'ارسال زودهنگام',ar:'إرسال مبكر',ru:'Сдать досрочно'}[locale] }
          </button>
          <button className="btn btn--primary btn--sm" onClick={()=>setStage('submitted')}>
            { {de:'Abgeben',en:'Submit',fa:'ارسال',ar:'إرسال',ru:'Сдать'}[locale] }
          </button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr', gap:'var(--s-6)'}} className="exam-grid">
        <div>
          <div className="flex gap-3 items-baseline wrap" style={{marginBlockEnd:'var(--s-4)'}}>
            <span className="mono small" style={{color:'var(--ink-80)'}}>{formatCat(qt.n, locale)}</span>
            <span className="badge badge--teal">{ch[locale] || ch.de}</span>
            <span className="small ink-60">{t.question} {formatNum(i+1, locale)} / {formatNum(exam.length, locale)}</span>
            <button onClick={toggleFlag} className="btn btn--ghost btn--sm" style={{marginInlineStart:'auto', color: flagged.has(i) ? 'var(--warn)' : 'var(--ink-60)'}}>
              <IFlag size={14}/>
              <span>{ flagged.has(i)
                ? {de:'Markiert',en:'Flagged',fa:'نشانه‌گذاری شد',ar:'مميّز',ru:'Отмечено'}[locale]
                : {de:'Zur Überprüfung markieren',en:'Flag for review',fa:'برای مرور علامت بزن',ar:'علِّم للمراجعة',ru:'Отложить'}[locale] }</span>
            </button>
          </div>

          <h1 style={{fontSize:'clamp(22px, 1.2vw + 16px, 28px)', lineHeight:1.22, marginBlockEnd:'var(--s-6)'}}>
            {qt.stem[locale] || qt.stem.de}
          </h1>

          <div className="col gap-3" style={{marginBlockEnd:'var(--s-6)'}}>
            {qt.options.map((opt, n) => {
              const isPicked = picks[i] === n;
              return (
                <button
                  key={n}
                  onClick={()=>pick(n)}
                  style={{
                    display:'flex', alignItems:'flex-start', gap:14, padding:'14px 16px',
                    border:'1px solid '+ (isPicked ? 'var(--ink)' : 'var(--rule-strong)'),
                    background: isPicked ? 'var(--paper-raised)' : 'var(--paper-raised)',
                    boxShadow: isPicked ? 'inset 0 0 0 1px var(--ink)' : 'none',
                    borderRadius:'var(--r-md)', textAlign:'start', inlineSize:'100%',
                    transition:'all 120ms',
                  }}
                >
                  <span className="mono" style={{
                    inlineSize:28, blockSize:28, display:'inline-flex', alignItems:'center', justifyContent:'center',
                    borderRadius:999, border:'1px solid '+ (isPicked ? 'var(--ink)' : 'var(--rule-strong)'),
                    fontSize:12, fontWeight:600, color: isPicked ? 'var(--paper)' : 'var(--ink-60)',
                    background: isPicked ? 'var(--ink)' : 'transparent',
                    flexShrink:0,
                  }}>{LETTERS[n]}</span>
                  <div style={{flex:1, minInlineSize:0, fontSize:15, lineHeight:1.5}}>
                    {opt[locale] || opt.de}
                    {locale !== 'de' && <div className="small ink-40" dir="ltr" lang="de" style={{marginBlockStart:4}}>{opt.de}</div>}
                  </div>
                  <span className="kbd only-desktop" style={{alignSelf:'center'}}>{n+1}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between" style={{borderBlockStart:'1px solid var(--rule)', paddingBlockStart:'var(--s-4)'}}>
            <button className="btn" onClick={()=>setI(x=>Math.max(0,x-1))} disabled={i===0}>
              <IArrowLeft size={14}/>{t.prev}
            </button>
            <div className="flex gap-2 items-center small ink-40 only-desktop">
              <span className="kbd">1–4</span><span>{ {de:'wählen',en:'pick',fa:'انتخاب',ar:'اختر',ru:'выбор'}[locale]}</span>
              <span className="kbd" style={{marginInlineStart:8}}>F</span><span>{ {de:'markieren',en:'flag',fa:'نشانه',ar:'علّم',ru:'отложить'}[locale]}</span>
              <span className="kbd" style={{marginInlineStart:8}}>←/→</span><span>{ {de:'navigieren',en:'navigate',fa:'حرکت',ar:'تنقل',ru:'навигация'}[locale]}</span>
            </div>
            <button className="btn btn--primary" onClick={()=>setI(x=>Math.min(exam.length-1,x+1))} disabled={i===exam.length-1}>
              {t.next}<IArrowRight size={14}/>
            </button>
          </div>
        </div>

        {/* Question grid — mini navigator */}
        <div className="only-desktop" style={{
          position:'sticky', insetBlockStart:72, alignSelf:'start',
          display:'none', // hide on mobile
        }}>
          <div className="eyebrow" style={{marginBlockEnd:10}}>{ {de:'Übersicht',en:'Overview',fa:'نمای کلی',ar:'نظرة عامة',ru:'Обзор'}[locale] }</div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(10, 1fr)', gap:4}}>
            {exam.map((_, n) => {
              const ans = picks[n] != null;
              const fl = flagged.has(n);
              const cur = n === i;
              return (
                <button key={n} onClick={()=>setI(n)} style={{
                  aspectRatio:'1 / 1', fontSize:10, fontFamily:'var(--font-mono)',
                  border:'1px solid '+ (cur ? 'var(--ink)' : fl ? 'var(--warn)' : ans ? 'color-mix(in oklab, var(--teal) 45%, var(--paper))' : 'var(--rule)'),
                  background: cur ? 'var(--ink)' : fl ? 'var(--warn-wash)' : ans ? 'var(--teal-wash)' : 'transparent',
                  color: cur ? 'var(--paper)' : 'inherit',
                  borderRadius:'var(--r-sm)',
                }}>{n+1}</button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExamResult({ exam, picks, onReset }) {
  const { locale, t, set } = useApp();
  const correct = exam.reduce((acc, qt, n) => acc + (picks[n] === qt.answer ? 1 : 0), 0);
  const passed = correct >= 45;

  // per-chapter breakdown
  const perCh = {};
  exam.forEach((qt, n) => {
    perCh[qt.ch] = perCh[qt.ch] || { right:0, total:0 };
    perCh[qt.ch].total += 1;
    if (picks[n] === qt.answer) perCh[qt.ch].right += 1;
  });

  return (
    <div className="page" style={{maxInlineSize:1100}}>
      <div className="crumb" style={{marginBlockEnd:'var(--s-4)'}}>
        {{de:'Probeprüfung · 18. April 2026',en:'Mock exam · 18 April 2026',fa:'آزمون آزمایشی · ۲۹ فروردین ۱۴۰۵',ar:'امتحان تجريبي · ١٨ أبريل ٢٠٢٦',ru:'Пробный экзамен · 18 апреля 2026'}[locale]}
      </div>

      <div style={{
        display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,1fr)', gap:'var(--s-8)',
        borderBlockStart:'1px solid var(--rule)', borderBlockEnd:'1px solid var(--rule)',
        paddingBlock:'var(--s-8)', marginBlockEnd:'var(--s-8)',
      }} className="exam-result-grid">
        <div>
          <h1 style={{fontSize:'clamp(36px, 3vw + 20px, 64px)', lineHeight:1, letterSpacing:'-0.03em', fontWeight:700}}>
            <span className="mono" style={{color: passed ? 'var(--teal-ink)' : 'var(--bad)'}}>{formatNum(correct, locale)}</span>
            <span className="ink-40" style={{fontSize:'0.5em', fontWeight:500, marginInlineStart:10}}>/ <span className="mono">{formatNum(exam.length, locale)}</span></span>
          </h1>
          <p style={{fontSize:18, marginBlockStart:14, maxInlineSize:'46ch'}}>
            {passed
              ? {de:'Bestanden. Die Prüfung gilt ab 45 richtigen Antworten als bestanden.',en:'Passed. 45 correct answers are required to pass.',fa:'قبول. برای قبولی ۴۵ پاسخ درست لازم است.',ar:'ناجح. يتطلب النجاح ٤٥ إجابة صحيحة.',ru:'Сдано. Для прохождения нужно 45 верных ответов.'}[locale]
              : {de:'Knapp vorbei. Sehen Sie sich unten die Fragen an, die Sie wiederholen können.',en:'Just missed. Review the questions below.',fa:'کمی تا قبولی. پرسش‌های زیر را مرور کنید.',ar:'لم تنجح بقليل. راجِع الأسئلة أدناه.',ru:'Чуть не хватило. Просмотрите вопросы ниже.'}[locale]}
          </p>
        </div>
        <div className="col gap-3">
          <div className="eyebrow">{{de:'Nach Kapitel',en:'By chapter',fa:'بر اساس فصل',ar:'حسب الفصل',ru:'По главам'}[locale]}</div>
          {Object.entries(perCh).map(([id, { right, total }]) => {
            const ch = CHAPTERS.find(c => c.id === id);
            const pct = Math.round(right/total*100);
            return (
              <div key={id}>
                <div className="flex items-baseline justify-between small" style={{marginBlockEnd:4}}>
                  <span>{ch[locale] || ch.de}</span>
                  <span className="mono ink-60">{formatNum(right, locale)} / {formatNum(total, locale)}</span>
                </div>
                <div style={{blockSize:4, background:'var(--rule)', borderRadius:2, overflow:'hidden'}}>
                  <div style={{
                    inlineSize: pct+'%', blockSize:'100%',
                    background: pct >= 75 ? 'var(--ok)' : pct >= 50 ? 'var(--teal)' : 'var(--bad)',
                  }}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="eyebrow" style={{marginBlockEnd:10}}>
        { {de:'Fragen zur Überprüfung',en:'Questions to review',fa:'پرسش‌های نیازمند مرور',ar:'الأسئلة للمراجعة',ru:'Вопросы к просмотру'}[locale] }
      </div>
      <div style={{border:'1px solid var(--rule)', borderRadius:'var(--r-md)'}}>
        {exam.slice(0, 8).map((qt, n) => {
          const right = picks[n] === qt.answer;
          return (
            <div key={n} style={{
              display:'flex', gap:12, padding:'12px 16px',
              borderBlockEnd: n<7 ? '1px solid var(--rule)' : 'none',
              alignItems:'flex-start',
            }}>
              <span className="mono tiny ink-40" style={{inlineSize:32, flexShrink:0, paddingBlockStart:3}}>{formatNum(n+1,locale).padStart(2,'0')}</span>
              <span className="mono tiny ink-40" style={{inlineSize:42, flexShrink:0, paddingBlockStart:3}}>{formatCat(qt.n, locale)}</span>
              <div style={{flex:1, minInlineSize:0, fontSize:14, lineHeight:1.5}}>
                {qt.stem[locale] || qt.stem.de}
              </div>
              <span className={'badge '+ (right ? 'badge--ok':'badge--bad')} style={{flexShrink:0}}>
                {right ? t.correct : t.incorrect}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 wrap" style={{marginBlockStart:'var(--s-6)'}}>
        <button className="btn btn--primary" onClick={()=>set({surface:'practice'})}>
          { {de:'Falsche Antworten üben',en:'Practice wrong answers',fa:'تمرین اشتباه‌ها',ar:'تدرب على الأخطاء',ru:'Практика ошибок'}[locale] }
        </button>
        <button className="btn" onClick={()=>set({surface:'catalog'})}>
          { {de:'Alle Fragen durchgehen',en:'Browse all',fa:'همه پرسش‌ها',ar:'جميع الأسئلة',ru:'Все вопросы'}[locale] }
        </button>
        <button className="btn btn--ghost" onClick={onReset}>
          { {de:'Neue Probeprüfung',en:'New mock exam',fa:'آزمون جدید',ar:'امتحان جديد',ru:'Новый экзамен'}[locale] }
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { ExamSurface });
