/* global React, useApp, formatNum, CHAPTERS, QUESTIONS, IRefresh, IActivity, IDatabase, IZap, ICheck, IX */

function AdminSurface() {
  const { locale, t } = useApp();
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => { const i = setInterval(()=>setTick(t=>t+1), 2500); return ()=>clearInterval(i); }, []);

  const PIPES = [
    { id:'extract',   ver:'v1', active:152,  invalid:0, size:'576.7 KB' },
    { id:'translate', ver:'v1', active:4129, invalid:0, size:'1.6 MB' },
    { id:'embed',     ver:'v1', active:0,    invalid:0, size:'0 B' },
    { id:'chat',      ver:'v1', active:0,    invalid:0, size:'0 B' },
    { id:'review',    ver:'v1', active:0,    invalid:0, size:'0 B' },
    { id:'explain',   ver:'v1', active:0,    invalid:0, size:'0 B' },
  ];
  const LOC = ['de','en','fa','ar','ru'];

  return (
    <div className="page page--wide">
      <PageHead
        eyebrow={t.nav.admin}
        title={{de:'Pipeline- & Cache-Gesundheit',en:'Pipeline & cache health',fa:'سلامت خط لوله و کش',ar:'صحة الأنابيب والتخزين',ru:'Состояние конвейера и кэша'}[locale]}
        meta={{de:'Übersicht der Pipeline-Caches, Übersetzungsabdeckung und xAPI-Eventstrom. Invalidieren setzt nur invalidated_at – Zeilen werden nie gelöscht (fishing-content-cache-discipline).',en:'Pipeline caches, translation coverage per locale, and the live xAPI event stream. Invalidation flips invalidated_at — rows are never deleted.',fa:'نمای کلی کش‌های خط لوله، پوشش ترجمه بر اساس زبان و جریان زنده رخدادها. باطل‌سازی فقط زمان را می‌نویسد — ردیف‌ها حذف نمی‌شوند.',ar:'نظرة على ذاكرات الأنابيب وتغطية الترجمة وتدفق أحداث xAPI الحي. الإبطال يكتب invalidated_at فقط — بلا حذف.',ru:'Обзор кэшей, покрытия переводов и потока xAPI. Инвалидация пишет invalidated_at — строки не удаляются.'}[locale]}
      >
        <button className="btn btn--sm"><IRefresh size={14}/> {{de:'Neu laden',en:'Reload',fa:'بارگذاری مجدد',ar:'إعادة تحميل',ru:'Обновить'}[locale]}</button>
      </PageHead>

      {/* Caches table */}
      <div style={{marginBlockEnd:'var(--s-10)'}}>
        <div className="flex items-baseline justify-between" style={{marginBlockEnd:'var(--s-3)'}}>
          <h2 style={{margin:0}}>{{de:'Agent-Cache',en:'Agent cache',fa:'کش عامل',ar:'ذاكرة الوكيل',ru:'Кэш агента'}[locale]}</h2>
          <span className="tiny ink-40 mono">{{de:'Letzte Aktualisierung',en:'Last refresh',fa:'آخرین بروزرسانی',ar:'آخر تحديث',ru:'Последнее обновление'}[locale]} · {new Date(Date.now()-tick*1000).toLocaleTimeString()}</span>
        </div>
        <table className="rowtable">
          <thead>
            <tr>
              <th style={{inlineSize:160}}>{{de:'Pipeline',en:'Pipeline',fa:'خط لوله',ar:'أنبوب',ru:'Конвейер'}[locale]}</th>
              <th style={{inlineSize:80}}>{{de:'Version',en:'Version',fa:'نسخه',ar:'إصدار',ru:'Версия'}[locale]}</th>
              <th style={{inlineSize:120, textAlign:'end'}}>{{de:'Aktiv',en:'Active',fa:'فعال',ar:'نشط',ru:'Активно'}[locale]}</th>
              <th style={{inlineSize:120, textAlign:'end'}}>{{de:'Invalidiert',en:'Invalidated',fa:'باطل‌شده',ar:'مُبطل',ru:'Аннулировано'}[locale]}</th>
              <th style={{inlineSize:120, textAlign:'end'}}>{{de:'Größe',en:'Size',fa:'حجم',ar:'الحجم',ru:'Размер'}[locale]}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {PIPES.map(p => (
              <tr key={p.id} className="hover-row">
                <td><span className="mono strong" style={{color:'var(--ink)'}}>{p.id}</span></td>
                <td><span className="mono small ink-60">{p.ver}</span></td>
                <td style={{textAlign:'end'}}><span className="mono">{formatNum(p.active, locale)}</span></td>
                <td style={{textAlign:'end'}}><span className="mono ink-40">{formatNum(p.invalid, locale)}</span></td>
                <td style={{textAlign:'end'}}><span className="mono small">{p.size}</span></td>
                <td style={{textAlign:'end'}}>
                  <button className="btn btn--ghost btn--sm">{{de:'Invalidieren',en:'Invalidate',fa:'باطل کن',ar:'إبطال',ru:'Аннулировать'}[locale]}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Translation coverage matrix */}
      <div style={{marginBlockEnd:'var(--s-10)'}}>
        <div className="flex items-baseline justify-between" style={{marginBlockEnd:'var(--s-3)'}}>
          <h2 style={{margin:0}}>{{de:'Übersetzungsabdeckung',en:'Translation coverage',fa:'پوشش ترجمه',ar:'تغطية الترجمة',ru:'Покрытие переводов'}[locale]}</h2>
          <span className="tiny ink-40">{{de:'Pro Sprache · 1.052 Fragen',en:'Per locale · 1,052 questions',fa:'به ازای زبان · ۱٬۰۵۲ پرسش',ar:'لكل لغة · ١٬٠٥٢ سؤال',ru:'По локали · 1052 вопроса'}[locale]}</span>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', border:'1px solid var(--rule)', borderRadius:'var(--r-md)', overflow:'hidden'}} className="coverage-grid">
          {LOC.map((lo, i) => {
            const covered = lo === 'de' ? 1052 : lo === 'en' ? 1052 : lo === 'fa' ? 1041 : lo === 'ar' ? 998 : 1018;
            const pct = Math.round(covered/1052*100);
            return (
              <div key={lo} style={{
                padding:'var(--s-5)',
                borderInlineEnd: i < LOC.length-1 ? '1px solid var(--rule)' : 'none',
              }}>
                <div className="flex items-baseline justify-between" style={{marginBlockEnd:10}}>
                  <span className="eyebrow">{lo}</span>
                  <span className={pct===100 ? 'badge badge--ok' : pct>=95 ? 'badge badge--teal' : 'badge badge--warn'}>
                    {pct===100 ? <ICheck size={11}/> : null} {formatNum(pct, locale)}%
                  </span>
                </div>
                <div className="mono" style={{fontSize:22, letterSpacing:'-0.02em'}}>{formatNum(covered, locale)}</div>
                <div className="tiny ink-40" style={{marginBlockStart:2}}>
                  {{de:'von',en:'of',fa:'از',ar:'من',ru:'из'}[locale]} {formatNum(1052, locale)}
                </div>
                <div style={{blockSize:4, background:'var(--rule)', borderRadius:2, marginBlockStart:12, overflow:'hidden'}}>
                  <div style={{inlineSize:pct+'%', blockSize:'100%', background: pct===100 ? 'var(--ok)' : pct>=95 ? 'var(--teal)' : 'var(--warn)'}}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'var(--s-8)'}} className="admin-grid">
        {/* xAPI event stream */}
        <div>
          <div className="flex items-baseline justify-between" style={{marginBlockEnd:'var(--s-3)'}}>
            <h2 style={{margin:0}}><IActivity size={18} style={{verticalAlign:-3, marginInlineEnd:6}}/> xAPI</h2>
            <span className="badge badge--ok"><span style={{inlineSize:6, blockSize:6, borderRadius:999, background:'var(--ok)', display:'inline-block'}}/> {{de:'live',en:'live',fa:'زنده',ar:'مباشر',ru:'в сети'}[locale]}</span>
          </div>
          <div style={{border:'1px solid var(--rule)', borderRadius:'var(--r-md)', background:'var(--paper-raised)', padding:'8px 0', maxBlockSize:420, overflowY:'auto'}}>
            {[
              { verb:'answered', obj:'Q 4.118', actor:'u_8231', ok:true,  ago:'2s' },
              { verb:'answered', obj:'Q 1.001', actor:'u_2204', ok:true,  ago:'4s' },
              { verb:'answered', obj:'Q 3.021', actor:'u_7711', ok:false, ago:'6s' },
              { verb:'bookmarked',obj:'Q 1.002', actor:'u_8231', ok:null,  ago:'8s' },
              { verb:'launched',  obj:'exam #32190', actor:'u_0114', ok:null, ago:'12s' },
              { verb:'answered',  obj:'Q 5.033', actor:'u_0114', ok:true,  ago:'14s' },
              { verb:'answered',  obj:'Q 2.013', actor:'u_7711', ok:true,  ago:'18s' },
              { verb:'completed', obj:'exam #32188', actor:'u_4402', ok:true, ago:'22s' },
              { verb:'asked',     obj:'chat', actor:'u_8231', ok:null, ago:'24s' },
              { verb:'answered',  obj:'Q 4.102', actor:'u_2204', ok:false, ago:'29s' },
              { verb:'answered',  obj:'Q 1.004', actor:'u_7711', ok:true,  ago:'34s' },
              { verb:'launched',  obj:'practice', actor:'u_8900', ok:null, ago:'41s' },
            ].map((ev, i) => (
              <div key={i} style={{display:'flex', gap:12, alignItems:'center', paddingInline:14, paddingBlock:7, borderBlockEnd: i<11 ? '1px solid var(--rule)' : 'none', fontSize:13}}>
                <span className="mono tiny ink-40" style={{inlineSize:32, flexShrink:0}}>{ev.ago}</span>
                <span className="mono tiny ink-40" style={{inlineSize:52, flexShrink:0}}>{ev.actor}</span>
                <span className="mono small" style={{inlineSize:90, flexShrink:0, color:'var(--ink-80)'}}>{ev.verb}</span>
                <span className="mono small" style={{flex:1, minInlineSize:0, color:'var(--ink)'}}>{ev.obj}</span>
                {ev.ok === true && <ICheck size={14} style={{color:'var(--ok)'}}/>}
                {ev.ok === false && <IX size={14} style={{color:'var(--bad)'}}/>}
              </div>
            ))}
          </div>
        </div>

        {/* Cache invalidation controls */}
        <div>
          <h2 style={{marginBlock:0, marginBlockEnd:'var(--s-3)'}}>
            <IZap size={18} style={{verticalAlign:-3, marginInlineEnd:6}}/>
            {{de:'Cache leeren',en:'Invalidate cache',fa:'پاک‌کردن کش',ar:'تنظيف الكاش',ru:'Сброс кэша'}[locale]}
          </h2>
          <p className="small ink-60" style={{marginBlockEnd:'var(--s-5)'}}>
            {{de:'Für alle Invalidationen gilt fishing-content-cache-discipline: invalidated_at wird gesetzt, die alte Version bleibt auditierbar.',en:'All invalidations follow fishing-content-cache-discipline: invalidated_at is set; the prior row remains auditable.',fa:'تمام باطل‌سازی‌ها فقط invalidated_at را می‌نویسند؛ نسخه قبلی قابل ممیزی باقی می‌ماند.',ar:'جميع عمليات الإبطال تسجّل invalidated_at فقط؛ الإصدار السابق يظل قابلاً للتدقيق.',ru:'Инвалидация выставляет invalidated_at; прежняя запись остаётся для аудита.'}[locale]}
          </p>
          <div className="col gap-3">
            {[
              { id:'locale',  l:{de:'Nach Sprache',en:'By locale',fa:'بر اساس زبان',ar:'حسب اللغة',ru:'По локали'}[locale],  hint:'fa, ar' },
              { id:'chapter', l:{de:'Nach Kapitel',en:'By chapter',fa:'بر اساس فصل',ar:'حسب الفصل',ru:'По главе'}[locale], hint:'Rechtskunde' },
              { id:'all',     l:{de:'Gesamter Katalog',en:'Entire catalog',fa:'تمام کاتالوگ',ar:'كل الفهرس',ru:'Весь каталог'}[locale], hint:'1,052' },
              { id:'cdn',     l:{de:'CDN-Purge (Route)',en:'CDN purge (route)',fa:'پاک‌کن CDN',ar:'تنظيف CDN',ru:'CDN purge'}[locale], hint:'/review/*' },
            ].map(row => (
              <div key={row.id} style={{display:'flex', gap:12, alignItems:'center', padding:'12px 14px', border:'1px solid var(--rule)', borderRadius:'var(--r-md)'}}>
                <IDatabase size={16} style={{color:'var(--ink-40)', flexShrink:0}}/>
                <div style={{flex:1, minInlineSize:0}}>
                  <div style={{fontSize:14, fontWeight:500}}>{row.l}</div>
                  <div className="mono tiny ink-40">{row.hint}</div>
                </div>
                <button className="btn btn--ghost btn--sm">{{de:'Invalidieren',en:'Invalidate',fa:'باطل کن',ar:'إبطال',ru:'Сбросить'}[locale]}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AdminSurface });
