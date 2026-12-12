/* global React, useApp, CHAPTERS, QUESTIONS, TOTAL_QUESTIONS, formatNum, formatCat,
   ICheck, IX, IArrowRight, IRefresh, IChat, IBookOpen, IHome */

function PracticeSurface() {
  const { locale, t, set } = useApp();
  const [pool] = React.useState(() => QUESTIONS.slice(0, 8));
  const [i, setI] = React.useState(0);
  const [picks, setPicks] = React.useState({}); // {idx: picked}
  const [done, setDone] = React.useState(false);

  const qt = pool[i];
  const picked = picks[i];
  const showResult = picked != null;

  const choose = (n) => {
    if (picked != null) return;
    setPicks({...picks, [i]: n});
  };
  const next = () => {
    if (i+1 >= pool.length) setDone(true);
    else setI(i+1);
  };
  const reset = () => { setI(0); setPicks({}); setDone(false); };

  // keyboard
  React.useEffect(() => {
    const h = (e) => {
      if (e.target.matches('input,textarea')) return;
      if (done) return;
      if (['1','2','3','4'].includes(e.key)) {
        const n = +e.key - 1;
        if (qt && n < qt.options.length) choose(n);
      }
      if (e.key === 'Enter') { if (picked != null) next(); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [i, picks, done]);

  if (done) return <PracticeSummary pool={pool} picks={picks} onReset={reset}/>;

  const correctCount = Object.entries(picks).filter(([k,v]) => pool[+k].answer === v).length;
  const LETTERS = ['A','B','C','D'];
  const ch = CHAPTERS.find(c => c.id === qt.ch);

  return (
    <div className="page page--narrow">
      <div className="flex items-center justify-between" style={{marginBlockEnd:'var(--s-4)'}}>
        <div className="crumb">{t.nav.practice}</div>
        <span className="small ink-60 mono">
          {formatNum(i+1, locale)} / {formatNum(pool.length, locale)} · ✓ {formatNum(correctCount, locale)}
        </span>
      </div>

      {/* progress strip — dots */}
      <div className="flex gap-1" style={{marginBlockEnd:'var(--s-8)'}}>
        {pool.map((_, n) => {
          const got = picks[n] != null;
          const isCur = n === i;
          const right = got && pool[n].answer === picks[n];
          const bg = isCur ? 'var(--ink)' :
                     got ? (right ? 'var(--ok)' : 'var(--bad)') : 'var(--rule-strong)';
          return (
            <span key={n} style={{
              flex:1, blockSize:3, background: bg, borderRadius:2,
            }}/>
          );
        })}
      </div>

      <div className="flex gap-3 wrap items-baseline" style={{marginBlockEnd:'var(--s-4)'}}>
        <span className="badge badge--teal">{ch[locale] || ch.de}</span>
        <span className="mono tiny ink-60">{formatCat(qt.n, locale)}</span>
        <span className="small ink-60" style={{marginInlineStart:'auto'}}>
          <span className="eyebrow" style={{marginInlineEnd:6}}>{t.cite}</span>
          <span className="mono" style={{color:'var(--ink-80)'}}>{qt.cite}</span>
        </span>
      </div>

      <h1 style={{fontSize:'clamp(22px, 1.5vw + 16px, 30px)', lineHeight:1.2, marginBlockEnd:'var(--s-6)'}}>
        {qt.stem[locale] || qt.stem.de}
      </h1>

      <div className="col gap-3" style={{marginBlockEnd:'var(--s-6)'}}>
        {qt.options.map((opt, n) => {
          const isCorrect = n === qt.answer;
          const isPicked = picked === n;
          let state = 'idle';
          if (showResult) {
            if (isCorrect) state = 'correct';
            else if (isPicked) state = 'wrong';
          }
          let bd = 'var(--rule-strong)', bg = 'var(--paper-raised)', fg = 'var(--ink)';
          if (state==='correct') { bd = 'var(--ok)'; bg = 'var(--ok-wash)'; }
          if (state==='wrong')   { bd = 'var(--bad)'; bg = 'var(--bad-wash)'; }

          return (
            <button
              key={n}
              onClick={()=>choose(n)}
              disabled={picked != null}
              style={{
                display:'flex', alignItems:'flex-start', gap:14, padding:'14px 16px',
                border:'1px solid '+bd,
                borderInlineStartWidth: state!=='idle' ? 3 : 1,
                background: bg, color: fg,
                borderRadius:'var(--r-md)',
                textAlign:'start', inlineSize:'100%',
                cursor: picked != null ? 'default' : 'pointer',
                transition:'all 120ms',
              }}
            >
              <span className="mono" style={{
                inlineSize:28, blockSize:28, display:'inline-flex', alignItems:'center', justifyContent:'center',
                borderRadius:999, border:'1px solid '+ (state==='correct'?'var(--ok)':state==='wrong'?'var(--bad)':'var(--rule-strong)'),
                fontSize:12, fontWeight:600, flexShrink:0,
                color: state==='correct'?'var(--ok)':state==='wrong'?'var(--bad)':'var(--ink-60)',
              }}>{LETTERS[n]}</span>
              <div style={{flex:1, minInlineSize:0}}>
                <div style={{fontSize:15, lineHeight:1.5}}>{opt[locale] || opt.de}</div>
                {locale !== 'de' && <div className="small ink-40" dir="ltr" lang="de" style={{marginBlockStart:4}}>{opt.de}</div>}
              </div>
              {state==='correct' && <ICheck size={18} style={{color:'var(--ok)', flexShrink:0}}/>}
              {state==='wrong' && <IX size={18} style={{color:'var(--bad)', flexShrink:0}}/>}
              <span className="kbd only-desktop" style={{marginInlineStart:'auto', alignSelf:'center'}}>{n+1}</span>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div style={{
          padding:'var(--s-5)', border:'1px solid var(--rule)', borderRadius:'var(--r-md)',
          background:'var(--paper-sunken)', marginBlockEnd:'var(--s-6)',
        }}>
          <div className="eyebrow" style={{marginBlockEnd:8}}>{t.explanation}</div>
          <p style={{fontSize:15, lineHeight:1.55, maxInlineSize:'60ch'}}>{qt.expl[locale] || qt.expl.de}</p>
        </div>
      )}

      <div className="flex items-center justify-between" style={{
        borderBlockStart:'1px solid var(--rule)', paddingBlockStart:'var(--s-4)',
      }}>
        <div className="flex gap-2 items-center small ink-40 only-desktop">
          <span className="kbd">1</span><span>–</span><span className="kbd">4</span>
          <span style={{marginInlineEnd:10}}>{ {de:'Antwort',en:'answer',fa:'پاسخ',ar:'إجابة',ru:'ответ'}[locale] }</span>
          <span className="kbd">Enter</span>
          <span>{ {de:'weiter',en:'next',fa:'بعدی',ar:'التالي',ru:'далее'}[locale] }</span>
        </div>
        <button
          className="btn btn--primary"
          onClick={next}
          disabled={picked == null}
          style={{marginInlineStart:'auto'}}
        >
          {i+1 >= pool.length ? { de:'Zusammenfassung',en:'Summary',fa:'خلاصه',ar:'الخلاصة',ru:'Итоги'}[locale]
                              : t.nextQ}
          <IArrowRight size={14}/>
        </button>
      </div>
    </div>
  );
}

function PracticeSummary({ pool, picks, onReset }) {
  const { locale, t, set } = useApp();
  const correct = Object.entries(picks).filter(([k,v]) => pool[+k].answer === v).length;
  const wrong = Object.entries(picks).filter(([k,v]) => pool[+k].answer !== v).length;

  return (
    <div className="page page--narrow">
      <div className="crumb" style={{marginBlockEnd:'var(--s-4)'}}>
        {{de:'Übung · Zusammenfassung', en:'Practice · Summary', fa:'تمرین · خلاصه', ar:'تدريب · خلاصة', ru:'Практика · Итоги'}[locale]}
      </div>
      <h1 style={{marginBlockEnd:'var(--s-6)'}}>
        <span className="mono">{formatNum(correct, locale)}</span> { {de:'von',en:'of',fa:'از',ar:'من',ru:'из'}[locale] } <span className="mono">{formatNum(pool.length, locale)}</span> { {de:'richtig.',en:'correct.',fa:'درست.',ar:'صحيح.',ru:'верно.'}[locale] }
      </h1>

      <div className="stats" style={{marginBlockEnd:'var(--s-6)'}}>
        <div className="stat"><div className="stat__v mono" style={{color:'var(--ok)'}}>{formatNum(correct, locale)}</div><div className="stat__l">{t.correct}</div></div>
        <div className="stat"><div className="stat__v mono" style={{color:'var(--bad)'}}>{formatNum(wrong, locale)}</div><div className="stat__l">{t.incorrect}</div></div>
        <div className="stat"><div className="stat__v mono">{formatNum(Math.round(correct/pool.length*100), locale)}%</div><div className="stat__l">{ {de:'Quote',en:'Accuracy',fa:'درصد',ar:'نسبة',ru:'Точность'}[locale] }</div></div>
        <div className="stat"><div className="stat__v mono">{formatNum(pool.length, locale)}</div><div className="stat__l">{ {de:'Gesehen',en:'Seen',fa:'دیده‌شده',ar:'رأيت',ru:'Просмотрено'}[locale] }</div></div>
      </div>

      <div style={{border:'1px solid var(--rule)', borderRadius:'var(--r-md)'}}>
        {pool.map((qt, n) => {
          const pick = picks[n];
          const right = pick === qt.answer;
          return (
            <div key={n} style={{
              display:'flex', gap:12, padding:'14px 16px',
              borderBlockEnd: n < pool.length-1 ? '1px solid var(--rule)' : 'none',
              alignItems:'flex-start',
            }}>
              <span className="mono tiny ink-40" style={{inlineSize:42, flexShrink:0, paddingBlockStart:3}}>{formatCat(qt.n, locale)}</span>
              <div style={{flex:1, minInlineSize:0}}>
                <div style={{fontSize:14, lineHeight:1.5}}>{qt.stem[locale] || qt.stem.de}</div>
              </div>
              <span className={'badge ' + (right ? 'badge--ok' : 'badge--bad')} style={{flexShrink:0}}>
                {right ? t.correct : t.incorrect}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 wrap" style={{marginBlockStart:'var(--s-6)'}}>
        <button className="btn btn--primary" onClick={onReset}>
          <IRefresh size={14}/> {{de:'Nochmal üben',en:'Practice again',fa:'تمرین دوباره',ar:'تدرب مجدداً',ru:'Ещё раз'}[locale]}
        </button>
        <button className="btn" onClick={()=>set({surface:'catalog'})}>
          <IBookOpen size={14}/> {{de:'Alle Fragen durchgehen',en:'Browse all questions',fa:'مرور همه پرسش‌ها',ar:'تصفح جميع الأسئلة',ru:'Все вопросы'}[locale]}
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { PracticeSurface });
