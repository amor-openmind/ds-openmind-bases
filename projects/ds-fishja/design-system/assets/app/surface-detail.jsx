/* global React, useApp, CHAPTERS, QUESTIONS, TOTAL_QUESTIONS, formatNum, formatCat,
   IBookmark, IBookmarkFill, IArrowLeft, IArrowRight, IChat, ICheck, IX */

function DetailSurface() {
  const { locale, t, set, activeQ } = useApp();
  const [revealed, setRevealed] = React.useState(true);
  const [marked, setMarked] = React.useState(true);

  const idx = Math.max(0, QUESTIONS.findIndex(q => q.n === (activeQ || '1.001')));
  const qt = QUESTIONS[idx] || QUESTIONS[0];
  const ch = CHAPTERS.find(c => c.id === qt.ch);

  const go = (delta) => {
    const n = (idx + delta + QUESTIONS.length) % QUESTIONS.length;
    set({ activeQ: QUESTIONS[n].n });
    setRevealed(true);
  };

  React.useEffect(() => {
    const h = (e) => {
      if (e.target.matches('input,textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(useApp()?.isRTL ? -1 : 1); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(useApp()?.isRTL ? 1 : -1); }
      if (e.key === 'b' || e.key === 'B') setMarked(m => !m);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [idx]);

  const LETTERS = ['A','B','C','D'];

  return (
    <div className="page page--narrow">
      <div className="flex items-center justify-between" style={{marginBlockEnd:'var(--s-5)'}}>
        <div className="crumb">
          <button onClick={()=>set({surface:'catalog'})} style={{color:'inherit', textTransform:'uppercase', letterSpacing:'0.08em'}}>
            {t.nav.catalog}
          </button>
          <span className="sep">/</span>
          <span className="mono" style={{textTransform:'none', letterSpacing:0, color:'var(--ink-80)'}}>{formatCat(qt.n, locale)}</span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="tiny mono ink-60">
            {t.question} {formatNum(idx+1, locale)} / {formatNum(TOTAL_QUESTIONS, locale)}
          </span>
        </div>
      </div>

      {/* eyebrow line with chapter + cite */}
      <div className="flex gap-3 wrap items-baseline" style={{marginBlockEnd:'var(--s-4)'}}>
        <span className="badge badge--teal">{ch[locale] || ch.de}</span>
        <span className="small ink-60">
          <span className="eyebrow" style={{marginInlineEnd:6}}>{t.cite}</span>
          <span className="mono" style={{color:'var(--ink-80)'}}>{qt.cite}</span>
        </span>
        <button
          onClick={()=>setMarked(m=>!m)}
          className="btn btn--ghost btn--sm"
          style={{marginInlineStart:'auto', color: marked ? 'var(--teal-ink)' : 'var(--ink-60)'}}
        >
          {marked ? <IBookmarkFill size={14}/> : <IBookmark size={14}/>}
          <span>{marked ? t.bookmarked : t.bookmark}</span>
        </button>
      </div>

      <h1 style={{fontSize:'clamp(24px, 1.5vw + 18px, 34px)', lineHeight:1.18, marginBlockEnd:'var(--s-8)'}}>
        {qt.stem[locale] || qt.stem.de}
      </h1>

      {locale !== 'de' && (
        <p className="small ink-40" dir="ltr" lang="de" style={{marginBlockStart:'calc(-1 * var(--s-6))', marginBlockEnd:'var(--s-8)'}}>
          {qt.stem.de}
        </p>
      )}

      {/* Options */}
      <div className="col gap-3" style={{marginBlockEnd:'var(--s-8)'}}>
        {qt.options.map((opt, i) => {
          const isCorrect = i === qt.answer;
          return (
            <div
              key={i}
              className="flex gap-3 items-start"
              style={{
                padding:'14px 16px',
                border:'1px solid ' + (revealed && isCorrect ? 'color-mix(in oklab, var(--ok) 45%, var(--paper))' : 'var(--rule)'),
                background: revealed && isCorrect ? 'var(--ok-wash)' : 'var(--paper-raised)',
                borderRadius:'var(--r-md)',
                borderInlineStartWidth: revealed && isCorrect ? 3 : 1,
              }}
            >
              <span
                className="mono"
                style={{
                  inlineSize:28, blockSize:28, display:'inline-flex', alignItems:'center', justifyContent:'center',
                  borderRadius:999, border:'1px solid ' + (revealed && isCorrect ? 'var(--ok)' : 'var(--rule-strong)'),
                  fontSize:12, fontWeight:600,
                  color: revealed && isCorrect ? 'var(--ok)' : 'var(--ink-60)',
                  flexShrink:0,
                }}
              >{LETTERS[i]}</span>
              <div style={{flex:1, minInlineSize:0}}>
                <div style={{fontSize:15, lineHeight:1.5}}>{opt[locale] || opt.de}</div>
                {locale !== 'de' && (
                  <div className="small ink-40" dir="ltr" lang="de" style={{marginBlockStart:4}}>{opt.de}</div>
                )}
              </div>
              {revealed && isCorrect && (
                <span className="badge badge--ok"><ICheck size={11}/> {t.correct}</span>
              )}
            </div>
          );
        })}
      </div>

      {revealed && (
        <>
          <hr className="hair" style={{marginBlockEnd:'var(--s-6)'}}/>
          <div style={{marginBlockEnd:'var(--s-8)'}}>
            <div className="eyebrow" style={{marginBlockEnd:10}}>{t.explanation}</div>
            <p style={{fontSize:16, lineHeight:1.6, maxInlineSize:'62ch'}}>{qt.expl[locale] || qt.expl.de}</p>
            <button
              onClick={()=>set({surface:'chat', chatSeed: qt.n})}
              className="btn btn--ghost btn--sm"
              style={{marginBlockStart:12, color:'var(--teal-ink)'}}
            >
              <IChat size={14}/>
              <span>{{ de:'Im Assistenten nachfragen', en:'Ask the assistant', fa:'از دستیار بپرس', ar:'اسأل المساعد', ru:'Спросить ассистента'}[locale]}</span>
            </button>
          </div>
        </>
      )}

      {/* Prev/next */}
      <div className="flex items-center justify-between" style={{
        borderBlockStart:'1px solid var(--rule)', paddingBlockStart:'var(--s-5)',
      }}>
        <button className="btn" onClick={()=>go(-1)}>
          <IArrowLeft size={14}/>
          <div className="col items-start" style={{gap:2, lineHeight:1}}>
            <span className="tiny ink-40 eyebrow">{t.prev}</span>
            <span className="mono tiny">{formatCat(QUESTIONS[(idx-1+QUESTIONS.length)%QUESTIONS.length].n, locale)}</span>
          </div>
        </button>

        <div className="only-desktop flex gap-2 items-center small ink-40">
          <span className="kbd">←</span>
          <span className="kbd">→</span>
          <span style={{marginInlineStart:4}}>{ {de:'Navigieren',en:'Navigate',fa:'حرکت',ar:'التنقل',ru:'Навигация'}[locale] }</span>
          <span className="kbd" style={{marginInlineStart:10}}>B</span>
          <span>{t.bookmark.toLowerCase()}</span>
        </div>

        <button className="btn btn--primary" onClick={()=>go(1)}>
          <div className="col items-end" style={{gap:2, lineHeight:1, color:'#fff'}}>
            <span className="tiny eyebrow" style={{color:'color-mix(in oklab, #fff 80%, transparent)'}}>{t.next}</span>
            <span className="mono tiny">{formatCat(QUESTIONS[(idx+1)%QUESTIONS.length].n, locale)}</span>
          </div>
          <IArrowRight size={14}/>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { DetailSurface });
