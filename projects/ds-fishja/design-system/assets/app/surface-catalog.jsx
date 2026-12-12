/* global React, useApp, CHAPTERS, QUESTIONS, TOTAL_QUESTIONS, formatNum, formatCat,
   ISearch, IBookmark, IBookmarkFill, IChevronRight, IFilter, IX */
const { useState: useStateC, useMemo: useMemoC } = React;

function CatalogSurface() {
  const { locale, t, set, device } = useApp();
  const [q, setQ] = useStateC('');
  const [chFilter, setChFilter] = useStateC(new Set());
  const [flag, setFlag] = useStateC('all'); // all | saved | wrong | unseen
  const [marked, setMarked] = useStateC(new Set(['1.002','4.118']));

  const chapters = CHAPTERS;
  const byId = Object.fromEntries(chapters.map(c => [c.id, c]));

  const filtered = useMemoC(() => {
    const needle = q.trim().toLowerCase();
    return QUESTIONS.filter(qt => {
      if (chFilter.size && !chFilter.has(qt.ch)) return false;
      if (flag === 'saved' && !marked.has(qt.n)) return false;
      if (flag === 'wrong' && !['1.001','4.118'].includes(qt.n)) return false;
      if (flag === 'unseen' && !['5.061','3.021'].includes(qt.n)) return false;
      if (!needle) return true;
      const s = (qt.stem[locale] || qt.stem.de).toLowerCase();
      return s.includes(needle) || qt.n.includes(needle);
    });
  }, [q, chFilter, flag, marked, locale]);

  const toggleCh = (id) => {
    const n = new Set(chFilter); n.has(id) ? n.delete(id) : n.add(id);
    setChFilter(n);
  };
  const toggleMark = (n) => {
    const s = new Set(marked); s.has(n) ? s.delete(n) : s.add(n);
    setMarked(s);
  };

  // Fake distribution stats
  const stats = [
    { v: formatNum(TOTAL_QUESTIONS, locale), l: { de:'Fragen gesamt', en:'Questions total', fa:'کل پرسش‌ها', ar:'إجمالي الأسئلة', ru:'Всего вопросов' }[locale] },
    { v: formatNum(217, locale),             l: { de:'Gesehen', en:'Seen', fa:'دیده‌شده', ar:'رأيت', ru:'Просмотрено' }[locale] },
    { v: formatNum(82, locale) + '%',        l: { de:'Richtig-Quote', en:'Accuracy', fa:'درصد درست', ar:'نسبة الصواب', ru:'Точность' }[locale] },
    { v: formatNum(marked.size, locale),     l: { de:'Wichtig', en:'Bookmarked', fa:'علامت‌گذاری‌شده', ar:'محفوظة', ru:'Закладки' }[locale] },
  ];

  return (
    <div className="page">
      <PageHead
        eyebrow={<><span>{t.nav.catalog}</span><span className="sep">/</span><span>{ {de:'Alle Fragen', en:'All questions', fa:'همه پرسش‌ها', ar:'جميع الأسئلة', ru:'Все вопросы'}[locale] }</span></>}
        title={{ de:'Alle 1.052 Prüfungsfragen', en:'All 1,052 exam questions', fa:'هر ۱٬۰۵۲ پرسش آزمون', ar:'جميع الأسئلة الـ١٬٠٥٢', ru:'Все 1\u00a0052 вопроса'}[locale]}
        meta={{ de:'In Ihrer Sprache, mit dem deutschen Original daneben. Markieren Sie Fragen als bestanden, wiederholen, wichtig — und filtern Sie später danach.',
                en:'In your language, with the German original alongside. Mark each question as learnt, to-review or important — and filter later.',
                fa:'به زبان شما، کنار متن اصلی آلمانی. هر پرسش را با برچسب یادگرفتم، مرور، یا مهم نشان‌گذاری کنید.',
                ar:'بلغتك مع النص الألماني الأصلي. ميّز الأسئلة كمُنجزة أو للمراجعة أو مهمة، ثم صفّها لاحقاً.',
                ru:'На вашем языке рядом с немецким оригиналом. Помечайте вопросы как изученные, к повторению или важные — и фильтруйте.'}[locale]}
      />

      <div className="stats" style={{marginBlockEnd:'var(--s-6)'}}>
        {stats.map(s => (
          <div className="stat" key={s.l}>
            <div className="stat__v mono">{s.v}</div>
            <div className="stat__l">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Search + filters */}
      <div className="flex gap-3 items-center wrap" style={{marginBlockEnd:'var(--s-5)'}}>
        <div style={{position:'relative', flex:1, minInlineSize:260}}>
          <span style={{position:'absolute', insetInlineStart:12, insetBlockStart:'50%', transform:'translateY(-50%)', color:'var(--ink-40)', pointerEvents:'none'}}>
            <ISearch size={16}/>
          </span>
          <input
            className="input"
            placeholder={t.search}
            value={q}
            onChange={e=>setQ(e.target.value)}
            style={{paddingInlineStart:40}}
          />
        </div>
        <div className="small ink-60 mono" style={{whiteSpace:'nowrap'}}>
          {formatNum(filtered.length, locale)} / {formatNum(TOTAL_QUESTIONS, locale)}
        </div>
      </div>

      <div className="flex gap-2 wrap" style={{marginBlockEnd:'var(--s-4)'}}>
        {[
          { id:'all',    label:{de:'Alle',en:'All',fa:'همه',ar:'الكل',ru:'Все'}[locale] },
          { id:'saved',  label:{de:'Wichtig',en:'Bookmarked',fa:'مهم',ar:'محفوظة',ru:'Закладки'}[locale] },
          { id:'wrong',  label:{de:'Falsch beantwortet',en:'Answered wrong',fa:'اشتباه',ar:'أخطأت فيها',ru:'Ошибки'}[locale] },
          { id:'unseen', label:{de:'Noch nicht gesehen',en:'Not yet seen',fa:'دیده‌نشده',ar:'لم تُرَ',ru:'Новые'}[locale] },
        ].map(f => (
          <button
            key={f.id}
            className="chip"
            aria-pressed={flag===f.id}
            onClick={()=>setFlag(f.id)}
          >{f.label}</button>
        ))}
        <span style={{inlineSize:1, blockSize:20, background:'var(--rule)', alignSelf:'center', marginInline:6}}/>
        {chapters.map(c => (
          <button
            key={c.id}
            className="chip"
            aria-pressed={chFilter.has(c.id)}
            onClick={()=>toggleCh(c.id)}
          >{c[locale] || c.de}</button>
        ))}
        {(chFilter.size>0 || flag!=='all' || q) && (
          <button
            className="chip"
            onClick={()=>{ setChFilter(new Set()); setFlag('all'); setQ(''); }}
            style={{color:'var(--ink-40)'}}
          ><IX size={12}/> {{de:'Zurücksetzen',en:'Reset',fa:'پاک‌کردن',ar:'إعادة',ru:'Сброс'}[locale]}</button>
        )}
      </div>

      {/* Desktop table */}
      <div className="only-desktop">
        {filtered.length === 0 ? <CatalogEmpty locale={locale}/> : (
          <table className="rowtable">
            <thead>
              <tr>
                <th style={{inlineSize:90}}>{ {de:'Nr.',en:'No.',fa:'شماره',ar:'رقم',ru:'№'}[locale] }</th>
                <th>{ {de:'Frage',en:'Question',fa:'پرسش',ar:'السؤال',ru:'Вопрос'}[locale] }</th>
                <th style={{inlineSize:200}}>{ {de:'Kapitel',en:'Chapter',fa:'فصل',ar:'فصل',ru:'Глава'}[locale] }</th>
                <th style={{inlineSize:60, textAlign:'end'}}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(qt => (
                <tr key={qt.n} className="hover-row">
                  <td><span className="mono" style={{color:'var(--ink-80)'}}>{formatCat(qt.n, locale)}</span></td>
                  <td>
                    <button
                      onClick={()=>set({surface:'detail', activeQ: qt.n})}
                      style={{textAlign:'start', inlineSize:'100%', fontSize:14, color:'var(--ink)', lineHeight:1.45, fontWeight:500}}
                    >
                      {qt.stem[locale] || qt.stem.de}
                    </button>
                    {locale !== 'de' && (
                      <div className="small ink-40" style={{marginBlockStart:4, lineHeight:1.45}} dir="ltr" lang="de">
                        {qt.stem.de}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className="small ink-60">{byId[qt.ch]?.[locale] || byId[qt.ch]?.de}</span>
                  </td>
                  <td style={{textAlign:'end'}}>
                    <button
                      className="btn btn--ghost btn--icon btn--sm"
                      onClick={()=>toggleMark(qt.n)}
                      aria-label="bookmark"
                      style={{color: marked.has(qt.n) ? 'var(--teal-ink)' : 'var(--ink-40)'}}
                    >
                      {marked.has(qt.n) ? <IBookmarkFill size={16}/> : <IBookmark size={16}/>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Mobile cards */}
      <div className="only-mobile col gap-3">
        {filtered.length === 0 ? <CatalogEmpty locale={locale}/> : filtered.map(qt => (
          <article key={qt.n} style={{
            borderBlockStart:'1px solid var(--rule)',
            paddingBlock:'var(--s-4)',
          }}>
            <div className="flex items-center justify-between" style={{marginBlockEnd:8}}>
              <span className="mono small" style={{color:'var(--ink-80)'}}>{formatCat(qt.n, locale)}</span>
              <button onClick={()=>toggleMark(qt.n)} aria-label="bookmark" style={{color: marked.has(qt.n) ? 'var(--teal-ink)' : 'var(--ink-40)'}}>
                {marked.has(qt.n) ? <IBookmarkFill size={16}/> : <IBookmark size={16}/>}
              </button>
            </div>
            <button
              onClick={()=>set({surface:'detail', activeQ: qt.n})}
              style={{textAlign:'start', inlineSize:'100%', fontSize:15, fontWeight:500, lineHeight:1.4, color:'var(--ink)'}}
            >
              {qt.stem[locale] || qt.stem.de}
            </button>
            {locale !== 'de' && (
              <div className="small ink-40" dir="ltr" lang="de" style={{marginBlockStart:6, lineHeight:1.45}}>
                {qt.stem.de}
              </div>
            )}
            <div className="flex items-center justify-between" style={{marginBlockStart:10}}>
              <span className="tiny ink-60">{byId[qt.ch]?.[locale] || byId[qt.ch]?.de}</span>
              <IChevronRight size={14} style={{color:'var(--ink-40)'}}/>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CatalogEmpty({ locale }) {
  const copy = {
    de: { h:'Keine Fragen gefunden', p:'Filter lockern oder Suchbegriff ändern.' },
    en: { h:'No questions match', p:'Loosen the filters or try a different search term.' },
    fa: { h:'پرسشی پیدا نشد', p:'فیلترها را بازتر کنید یا عبارت جست‌وجو را تغییر دهید.' },
    ar: { h:'لا نتائج', p:'خفّف الفلاتر أو جرّب كلمة بحث أخرى.' },
    ru: { h:'Ничего не найдено', p:'Ослабьте фильтры или измените запрос.' },
  }[locale];
  return (
    <div style={{
      borderBlockStart:'1px solid var(--rule)',
      borderBlockEnd:'1px solid var(--rule)',
      paddingBlock:'var(--s-16)', textAlign:'center',
    }}>
      <div className="eyebrow" style={{marginBlockEnd:10}}>— {copy.h} —</div>
      <p className="ink-60 small" style={{marginInline:'auto', maxInlineSize:'40ch'}}>{copy.p}</p>
    </div>
  );
}

Object.assign(window, { CatalogSurface });
