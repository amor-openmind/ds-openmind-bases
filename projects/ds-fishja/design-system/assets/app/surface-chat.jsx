/* global React, useApp, QUESTIONS, formatCat, ISend, ISparkle, IChat, IUser */

function ChatSurface() {
  const { locale, t, set, chatSeed } = useApp();
  const seeded = chatSeed && QUESTIONS.find(q => q.n === chatSeed);

  const initial = React.useMemo(() => {
    if (seeded) return [
      { from:'user', text: {de:`Erklär mir Frage ${seeded.n}.`, en:`Explain question ${seeded.n}.`, fa:`پرسش ${seeded.n} را توضیح بده.`, ar:`اشرح السؤال ${seeded.n}.`, ru:`Объясни вопрос ${seeded.n}.`}[locale] },
      { from:'bot', text: seeded.expl[locale] || seeded.expl.de, cite: [seeded.cite] },
    ];
    return [
      { from:'user', text: {de:'Darf ich im April mit der Spinnrute auf Hecht angeln?', en:'May I spin-fish for pike in April?', fa:'آیا می‌توانم در آوریل با اسپینینگ برای اردک‌ماهی ماهی‌گیری کنم؟', ar:'هل يمكنني الصيد بالعصا الدوّارة للكراكي في أبريل؟', ru:'Можно ли ловить щуку спиннингом в апреле?'}[locale] },
      { from:'bot', text: {de:'Nein. In Bayern gilt für den Hecht eine Schonzeit vom 15. Februar bis einschließlich 30. April. In diesem Zeitraum darf er nicht gezielt beangelt werden.', en:'No. Pike in Bavaria are under a closed season from 15 Feb through 30 Apr. Targeted angling is prohibited.', fa:'خیر. در باواریا فصل حفاظت اردک‌ماهی از ۱۵ فوریه تا ۳۰ آوریل است؛ در این بازه ماهی‌گیری هدفمند ممنوع است.', ar:'لا. موسم حماية الكراكي في بافاريا من ١٥ فبراير حتى ٣٠ أبريل، ويُمنع استهدافه.', ru:'Нет. В Баварии щука под охраной с 15 февраля по 30 апреля — целевая ловля запрещена.'}[locale], cite: ['§ 11 Abs. 2 AVFiG'] },
      { from:'user', text: {de:'Gibt es Ausnahmen?', en:'Are there exceptions?', fa:'استثنایی هست؟', ar:'هل هناك استثناءات؟', ru:'Есть ли исключения?'}[locale] },
      { from:'bot', text: {de:'In wenigen Sondergewässern mit Bewirtschaftungsauflagen sind Ausnahmen möglich. Die zuständige Fischereibehörde oder der Gewässerwart erteilt Auskunft. Für die Prüfung gilt: Schonzeit beachten.', en:'A handful of managed waters allow exceptions. Ask your local fisheries authority or warden. For the exam: respect the closed season.', fa:'در چند آب ویژه با قواعد مدیریتی استثنا ممکن است. برای اطلاع دقیق با اداره محلی تماس بگیرید. برای آزمون: رعایت فصل حفاظت الزامی است.', ar:'قد تسمح بعض المياه الخاصة بقواعد خاصة. اسأل السلطة المحلية. للامتحان: الالتزام بالموسم إجباري.', ru:'В некоторых хозяйственных водоёмах возможны исключения. Обратитесь к местной инспекции. Для экзамена — соблюдайте запрет.'}[locale] },
    ];
  }, [locale, seeded]);

  const [msgs, setMsgs] = React.useState(initial);
  const [draft, setDraft] = React.useState('');

  React.useEffect(() => { setMsgs(initial); }, [initial]);

  const send = () => {
    if (!draft.trim()) return;
    setMsgs(m => [...m, { from:'user', text: draft }, { from:'bot', text: {de:'Einen Moment …',en:'One moment …',fa:'یک لحظه …',ar:'لحظة …',ru:'Минуту …'}[locale] }]);
    setDraft('');
  };

  return (
    <div className="page page--narrow" style={{paddingBlockEnd:'var(--s-10)'}}>
      <div className="flex items-baseline justify-between wrap gap-3" style={{marginBlockEnd:'var(--s-2)'}}>
        <div className="crumb">
          {t.nav.chat}
          {seeded && <> <span className="sep">/</span> <span className="mono" style={{textTransform:'none', letterSpacing:0, color:'var(--ink-80)'}}>{formatCat(seeded.n, locale)}</span></>}
        </div>
        <span className="tiny ink-40">
          {{de:'Hinweis: Für verbindliche Auskünfte wenden Sie sich an die Fischereibehörde.',en:'Note: For binding guidance, contact your local fisheries authority.',fa:'نکته: برای پاسخ رسمی با اداره شیلات تماس بگیرید.',ar:'ملاحظة: للإجابات الرسمية راجع هيئة الصيد.',ru:'Для официальных ответов — к рыбнадзору.'}[locale]}
        </span>
      </div>
      <h1 style={{marginBlockEnd:'var(--s-8)'}}>
        {seeded ? (seeded.stem[locale] || seeded.stem.de)
                : {de:'Schonzeiten Hecht',en:'Pike closed season',fa:'فصل حفاظت اردک‌ماهی',ar:'موسم حماية الكراكي',ru:'Запрет на щуку'}[locale]}
      </h1>

      <div className="col gap-6" style={{marginBlockEnd:'var(--s-8)'}}>
        {msgs.map((m, i) => <Msg key={i} m={m}/>)}
      </div>

      <div style={{
        position:'sticky', insetBlockEnd:0,
        background:'linear-gradient(to top, var(--paper) 70%, transparent)',
        paddingBlockStart:'var(--s-4)', paddingBlockEnd:'var(--s-2)',
      }}>
        <div style={{
          display:'flex', gap:0, padding:4,
          border:'1px solid var(--rule-strong)', borderRadius:'var(--r-md)', background:'var(--paper-raised)',
          alignItems:'flex-end',
        }}>
          <textarea
            className="textarea"
            style={{border:'none', boxShadow:'none', minBlockSize:46, background:'transparent', padding:'12px 14px'}}
            placeholder={{de:'Stellen Sie eine Frage zur Prüfungsvorbereitung …',en:'Ask a question about your exam prep …',fa:'پرسش خود دربارهٔ آزمون ماهی‌گیری را بنویسید …',ar:'اطرح سؤالاً حول امتحانك …',ru:'Задайте вопрос по экзамену …'}[locale]}
            value={draft}
            onChange={e=>setDraft(e.target.value)}
            onKeyDown={e=>{ if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={1}
          />
          <button className="btn btn--primary" onClick={send} disabled={!draft.trim()} style={{minBlockSize:46, alignSelf:'stretch', margin:2}}>
            <ISend size={14}/>
            <span>{{de:'Senden',en:'Send',fa:'ارسال',ar:'إرسال',ru:'Отправить'}[locale]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Msg({ m }) {
  const me = m.from === 'user';
  return (
    <div style={{display:'flex', gap:12, alignItems:'flex-start'}}>
      <span style={{
        inlineSize:28, blockSize:28, flexShrink:0,
        borderRadius:'var(--r-sm)',
        background: me ? 'var(--paper-sunken)' : 'var(--teal-wash)',
        color: me ? 'var(--ink-60)' : 'var(--teal-ink)',
        display:'inline-flex', alignItems:'center', justifyContent:'center',
        border:'1px solid var(--rule)',
      }}>{me ? <IUser size={14}/> : <ISparkle size={14}/>}</span>
      <div style={{flex:1, minInlineSize:0, paddingBlockStart:3}}>
        <div className="eyebrow" style={{marginBlockEnd:6, color: me ? 'var(--ink-60)' : 'var(--teal-ink)'}}>
          {me ? {de:'Sie',en:'You',fa:'شما',ar:'أنت',ru:'Вы'}[document.documentElement.lang] || 'You' : 'fishja'}
        </div>
        <div style={{fontSize:15, lineHeight:1.6, maxInlineSize:'62ch'}}>{m.text}</div>
        {m.cite && (
          <div className="flex gap-2 wrap" style={{marginBlockStart:8}}>
            {m.cite.map((c,i)=>(
              <span key={i} className="mono tiny" style={{padding:'3px 8px', border:'1px solid var(--rule)', borderRadius:'var(--r-xs)', color:'var(--ink-80)', background:'var(--paper-raised)'}}>
                <span className="ink-40" style={{marginInlineEnd:4}}>§</span>{c.replace(/^§\s*/, '')}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { ChatSurface });
