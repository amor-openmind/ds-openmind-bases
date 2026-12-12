/* global React, ICheck, IPlay, IBookOpen, IArrowRight, IChevronDown, IClock, IShield, IChat, IExam, IAdmin, ISearch, IBookmark, formatNum, STRINGS */

const { useState, useEffect, createContext, useContext } = React;

const LandingCtx = createContext(null);
const useL = () => useContext(LandingCtx);

const isRTL = (l) => l === 'fa' || l === 'ar';

function LandingProvider({ children }) {
  const stored = (() => { try { return JSON.parse(localStorage.getItem('fishja-land-v3') || '{}'); } catch { return {}; } })();
  const [locale, setLocale] = useState(stored.locale || 'de');
  const [device, setDevice] = useState(stored.device || 'desktop');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr';
    document.documentElement.dataset.device = device;
    try { localStorage.setItem('fishja-land-v3', JSON.stringify({ locale, device })); } catch {}
  }, [locale, device]);

  return (
    <LandingCtx.Provider value={{ locale, setLocale, device, setDevice, rtl: isRTL(locale) }}>
      {children}
    </LandingCtx.Provider>
  );
}

/* ============================ HEADER ============================ */
function Header() {
  const { locale, setLocale } = useL();
  const [open, setOpen] = useState(false);
  const t = STRINGS[locale] || STRINGS.de;

  const LANGS = [
    { id:'de', label:'Deutsch',  code:'DE' },
    { id:'en', label:'English',  code:'EN' },
    { id:'fa', label:'فارسی',    code:'FA' },
    { id:'ar', label:'العربية',  code:'AR' },
    { id:'ru', label:'Русский',  code:'RU' },
  ];
  const cur = LANGS.find(l=>l.id===locale) || LANGS[0];

  return (
    <header className="topnav" style={{justifyContent:'space-between'}}>
      <a className="brand" href="#">
        <span className="brand__mark" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 26 26" style={{position:'absolute', inset:0}}>
            <circle cx="13" cy="13" r="13" fill="var(--teal)"/>
            <path d="M6 13c2.5-3 5-4 8-4 2 0 3.5.8 5 2.5l2-1.5v6l-2-1.5C17.5 16.2 16 17 14 17c-3 0-5.5-1-8-4z" fill="var(--paper)"/>
            <circle cx="10.5" cy="12" r="0.9" fill="var(--ink)"/>
          </svg>
        </span>
        <span>fishja</span>
      </a>
      <nav className="flex gap-2 items-center only-desktop" aria-label="Primary">
        <a className="topnav__tab" href="#how">{ {de:'So geht’s',en:'How it works',fa:'روش کار',ar:'آلية العمل',ru:'Как это работает'}[locale] }</a>
        <a className="topnav__tab" href="#source">{ {de:'Quelle',en:'Source',fa:'منبع',ar:'المصدر',ru:'Источник'}[locale] }</a>
        <a className="topnav__tab" href="#catalog">{t.nav.catalog}</a>
      </nav>
      <div className="flex gap-2 items-center">
        <div style={{position:'relative'}}>
          <button className="btn btn--ghost btn--sm" onClick={()=>setOpen(o=>!o)} aria-expanded={open}>
            <span className="mono tiny ink-40">{cur.code}</span>
            <span style={{fontSize:13}} className="only-desktop">{cur.label}</span>
            <IChevronDown size={14}/>
          </button>
          {open && (
            <div role="menu" style={{
              position:'absolute', insetInlineEnd:0, insetBlockStart:'calc(100% + 6px)', zIndex:50,
              minInlineSize:180, background:'var(--paper-raised)', border:'1px solid var(--rule)', borderRadius:'var(--r-md)', padding:4,
            }}>
              {LANGS.map(l => (
                <button key={l.id} onClick={()=>{ setLocale(l.id); setOpen(false); }}
                  style={{display:'flex', gap:10, inlineSize:'100%', paddingInline:10, paddingBlock:8, borderRadius:3, textAlign:'start',
                    background: l.id===locale ? 'var(--paper-sunken)':'transparent'}}>
                  <span className="mono tiny ink-40" style={{inlineSize:24}}>{l.code}</span>
                  <span style={{fontSize:14}}>{l.label}</span>
                  {(l.id==='fa'||l.id==='ar') && <span className="tiny ink-40" style={{marginInlineStart:'auto'}}>RTL</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        <a className="btn btn--sm only-desktop" href="#signin">{ {de:'Anmelden',en:'Sign in',fa:'ورود',ar:'تسجيل الدخول',ru:'Войти'}[locale] }</a>
        <a className="btn btn--primary btn--sm" href="#practice">
          <IPlay size={13}/>
          <span>{ {de:'Üben starten',en:'Start practicing',fa:'شروع تمرین',ar:'ابدأ التدريب',ru:'Начать'}[locale] }</span>
        </a>
      </div>
    </header>
  );
}

/* ============================ HERO ============================ */
function Hero() {
  const { locale } = useL();
  const COPY = {
    de: { eyebrow:'Staatliche Fischerprüfung in Bayern · 2026',
          h:'Die Fischerprüfung, ruhig und gründlich vorbereitet.',
          p:'1.052 Originalfragen in fünf Sprachen — mit dem deutschen Original daneben. Ruhig lesen, markieren, wiederholen. Keine Werbung, kein Abo.',
          cta1:'Jetzt mit Üben beginnen', cta2:'So geht’s',
          chip:['Offizielle LfL-Quelle','≈ 60 Min. bis prüfungsreif','Kostenfrei, kein Abo'] },
    en: { eyebrow:'Bavarian state fishing exam · 2026',
          h:'Prepare for the Fischerprüfung — calm, thorough, in your language.',
          p:'1,052 official questions in five languages, German original alongside. Read slowly, bookmark, review. No ads, no subscription.',
          cta1:'Start practicing now', cta2:'How it works',
          chip:['Official LfL source','~60 min to exam-ready','Free, no paywall'] },
    fa: { eyebrow:'آزمون دولتی ماهی‌گیری باواریا · ۲۰۲۶',
          h:'آمادگی آرام و دقیق برای آزمون Fischerprüfung.',
          p:'۱٬۰۵۲ پرسش رسمی به پنج زبان — کنار متن اصلی آلمانی. آرام بخوان، علامت بزن، مرور کن. بدون تبلیغ، بدون اشتراک.',
          cta1:'شروع تمرین', cta2:'روش کار',
          chip:['منبع رسمی LfL','حدود ۶۰ دقیقه تا آمادگی','رایگان، بدون اشتراک'] },
    ar: { eyebrow:'امتحان الصيد الرسمي في بافاريا · ٢٠٢٦',
          h:'استعدّ لامتحان الصيد بهدوء ودقة.',
          p:'١٬٠٥٢ سؤالاً رسمياً بخمس لغات مع النص الألماني الأصلي. اقرأ بتأنٍ، وميّز، وراجع. بلا إعلانات ولا اشتراك.',
          cta1:'ابدأ التدريب الآن', cta2:'آلية العمل',
          chip:['مصدر LfL الرسمي','≈ ٦٠ دقيقة حتى الجاهزية','مجاني، بلا اشتراك'] },
    ru: { eyebrow:'Государственный экзамен рыболова Баварии · 2026',
          h:'Готовимся к Fischerprüfung спокойно и основательно.',
          p:'1052 официальных вопроса на пяти языках — рядом с немецким оригиналом. Читайте, отмечайте, повторяйте. Без рекламы и подписок.',
          cta1:'Начать практику', cta2:'Как это работает',
          chip:['Официальный источник LfL','≈ 60 минут до готовности','Бесплатно, без подписки'] },
  }[locale];

  return (
    <section style={{padding:'var(--s-16) 0 var(--s-12)', borderBlockEnd:'1px solid var(--rule)'}}>
      <div className="page" style={{padding:0}}>
        <div className="hero-grid" style={{display:'grid', gridTemplateColumns:'1.25fr 1fr', gap:'var(--s-12)', alignItems:'center'}}>
          <div>
            <div className="crumb" style={{marginBlockEnd:'var(--s-5)'}}>{COPY.eyebrow}</div>
            <h1 style={{fontSize:'clamp(36px, 3.2vw + 18px, 62px)', lineHeight:1.05, letterSpacing:'-0.025em', fontWeight:700, marginBlockEnd:'var(--s-5)'}}>
              {COPY.h}
            </h1>
            <p style={{fontSize:18, lineHeight:1.55, color:'var(--ink-60)', maxInlineSize:'48ch', marginBlockEnd:'var(--s-6)'}}>
              {COPY.p}
            </p>
            <div className="flex gap-3 wrap" style={{marginBlockEnd:'var(--s-6)'}}>
              <a className="btn btn--primary btn--lg" href="#practice">
                <IPlay size={15}/><span>{COPY.cta1}</span>
              </a>
              <a className="btn btn--lg" href="#how">
                <span>{COPY.cta2}</span>
                <IArrowRight size={14}/>
              </a>
            </div>
            <div className="flex gap-2 wrap">
              {COPY.chip.map((c, i) => (
                <span key={i} className="chip" style={{gap:6, cursor:'default'}}>
                  {i===0 && <IShield size={12}/>}
                  {i===1 && <IClock size={12}/>}
                  {i===2 && <ICheck size={12}/>}
                  <span>{c}</span>
                </span>
              ))}
            </div>
          </div>
          <HeroArt/>
        </div>
      </div>
    </section>
  );
}

function HeroArt() {
  return (
    <div style={{
      aspectRatio:'5 / 4', inlineSize:'100%',
      border:'1px solid var(--rule)', borderRadius:'var(--r-lg)',
      background:'var(--paper-raised)',
      position:'relative', overflow:'hidden',
    }}>
      <svg viewBox="0 0 500 400" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f8f5ec"/>
            <stop offset="1" stopColor="#ffffff"/>
          </linearGradient>
        </defs>
        <rect width="500" height="400" fill="url(#sky)"/>
        {/* sun */}
        <circle cx="380" cy="110" r="22" fill="var(--teal)" opacity="0.95"/>
        {/* distant ridges */}
        <path d="M0 230 L70 195 L130 215 L210 170 L290 205 L360 180 L430 210 L500 195 L500 260 L0 260 Z" fill="none" stroke="var(--ink-40)" strokeWidth="1.2"/>
        <path d="M0 250 L90 220 L160 240 L250 210 L340 235 L420 220 L500 245 L500 280 L0 280 Z" fill="none" stroke="var(--ink-60)" strokeWidth="1.5"/>
        {/* lake waterline */}
        <line x1="0" y1="280" x2="500" y2="280" stroke="var(--ink)" strokeWidth="1.2"/>
        {/* ripples */}
        {[0,1,2,3,4,5].map(n => (
          <ellipse key={n} cx={250} cy={300 + n*12} rx={60 + n*32} ry={2 + n*0.5}
            fill="none" stroke="var(--teal-ink)" strokeWidth="1" opacity={0.85 - n*0.12}/>
        ))}
        {/* fish silhouette */}
        <g transform="translate(235 318)">
          <path d="M0 0 C10 -6 22 -8 34 -5 C44 -3 50 2 54 6 L64 0 L64 12 L54 6 C50 10 44 15 34 17 C22 20 10 18 0 12 Z" fill="var(--ink)"/>
          <circle cx="8" cy="5" r="0.9" fill="var(--paper)"/>
        </g>
        {/* reeds */}
        <g stroke="var(--ink-60)" strokeWidth="1.3" strokeLinecap="round">
          <line x1="40" y1="280" x2="38" y2="250"/>
          <line x1="55" y1="280" x2="57" y2="245"/>
          <line x1="70" y1="280" x2="66" y2="260"/>
          <line x1="440" y1="280" x2="442" y2="252"/>
          <line x1="455" y1="280" x2="452" y2="260"/>
        </g>
        <text x="30" y="370" fontFamily="JetBrains Mono" fontSize="11" fill="var(--ink-40)" letterSpacing="0.08em">
          STARNBERGER SEE · 47.9° N
        </text>
      </svg>
    </div>
  );
}

/* ============================ PROOF STRIP ============================ */
function Proof() {
  const { locale } = useL();
  const cells = [
    { v: formatNum(1052, locale), cap:{de:'Original-Prüfungsfragen',en:'Original exam questions',fa:'پرسش رسمی آزمون',ar:'سؤالاً أصلياً',ru:'оригинальных вопросов'}[locale], src:'LfL · Prüfungsfragen 2026' },
    { v: formatNum(5, locale),    cap:{de:'Sprachen verfügbar',en:'Languages offered',fa:'زبان در دسترس',ar:'لغات متاحة',ru:'языков'}[locale], src:'DE · EN · FA · AR · RU', isLangs:true },
    { v: '≈ '+formatNum(60, locale)+' Min.', cap:{de:'Bis prüfungsreif',en:'To exam-ready',fa:'تا آمادگی',ar:'حتى الجاهزية',ru:'до готовности'}[locale], src:{de:'Mit gezieltem Üben',en:'With targeted practice',fa:'با تمرین هدفمند',ar:'بتدريب موجّه',ru:'при целевой практике'}[locale] },
  ];

  return (
    <section style={{borderBlockEnd:'1px solid var(--rule)'}}>
      <div className="page" style={{padding:0}}>
        <div className="proof-grid" style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)'}}>
          {cells.map((c, i) => (
            <div key={i} style={{
              padding:'var(--s-8) var(--s-6)',
              borderInlineEnd: i<2 ? '1px solid var(--rule)' : 'none',
            }}>
              <div className="eyebrow" style={{marginBlockEnd:10}}>0{i+1}</div>
              <div className="mono" style={{fontSize:'clamp(36px, 3vw + 14px, 54px)', fontWeight:500, letterSpacing:'-0.03em', lineHeight:1}}>
                {c.v}
              </div>
              <div style={{fontSize:15, marginBlockStart:14, marginBlockEnd:8}}>{c.cap}</div>
              {c.isLangs ? (
                <div className="flex gap-1 wrap">
                  {[['DE','Deutsch'],['EN','English'],['FA','فارسی'],['AR','العربية'],['RU','Русский']].map(([code,lab]) => (
                    <span key={code} className="chip" style={{fontSize:11, paddingBlock:3, paddingInline:8, cursor:'default'}}>
                      <span className="mono tiny ink-40">{code}</span>
                      <span>{lab}</span>
                    </span>
                  ))}
                </div>
              ) : (
                <div className="tiny ink-40">{c.src}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ HOW ============================ */
function How() {
  const { locale } = useL();
  const steps = {
    de: [
      { t:'Katalog öffnen', p:'Alle 1.052 Fragen in Ihrer Sprache, mit dem deutschen Original daneben.', cta:'Zum Katalog', meta:'5 Sprachen · ≈ 2 Min.', Icon: IBookOpen },
      { t:'Frei üben', p:'Eine Frage pro Bildschirm. Antworten, verstehen, weiterziehen.', cta:'Üben starten', meta:'Tastatur 1–4 · ≈ 20 Min.', Icon: IPlay },
      { t:'Probeprüfung', p:'60 Fragen in 60 Minuten — wie am Prüfungstag. Ab 45 richtig bestanden.', cta:'Zur Probeprüfung', meta:'60 / 60 · ≈ 60 Min.', Icon: IExam },
      { t:'Nachfragen', p:'Der fishja-Assistent erklärt zweisprachig und zitiert Paragraphen.', cta:'Assistent öffnen', meta:'5 Sprachen · jederzeit', Icon: IChat },
    ],
    en: [
      { t:'Open the catalog', p:'All 1,052 questions in your language, German original alongside.', cta:'Open catalog', meta:'5 langs · ~2 min', Icon: IBookOpen },
      { t:'Practice freely', p:'One question per screen. Answer, understand, move on.', cta:'Start practicing', meta:'Keys 1–4 · ~20 min', Icon: IPlay },
      { t:'Mock exam', p:'60 questions, 60 minutes — just like exam day. 45 right to pass.', cta:'Try the mock exam', meta:'60 / 60 · ~60 min', Icon: IExam },
      { t:'Ask the assistant', p:'Bilingual explanations with § citations, whenever you’re stuck.', cta:'Open assistant', meta:'5 langs · anytime', Icon: IChat },
    ],
    fa: [
      { t:'بازکردن کاتالوگ', p:'هر ۱٬۰۵۲ پرسش به زبان شما، کنار متن اصلی آلمانی.', cta:'بازکردن کاتالوگ', meta:'۵ زبان · ~۲ دقیقه', Icon: IBookOpen },
      { t:'تمرین آزاد', p:'هر بار یک پرسش. پاسخ بده، بفهم، ادامه بده.', cta:'شروع تمرین', meta:'کلیدهای ۱–۴ · ~۲۰ دقیقه', Icon: IPlay },
      { t:'آزمون آزمایشی', p:'۶۰ پرسش در ۶۰ دقیقه — مثل روز آزمون. با ۴۵ درست قبولی.', cta:'شروع آزمون', meta:'۶۰ / ۶۰ · ~۶۰ دقیقه', Icon: IExam },
      { t:'سؤال از دستیار', p:'توضیح دوزبانه با ارجاع به پاراگراف‌های قانون.', cta:'بازکردن دستیار', meta:'۵ زبان · هر زمان', Icon: IChat },
    ],
    ar: [
      { t:'افتح الفهرس', p:'جميع الأسئلة الـ١٬٠٥٢ بلغتك مع النص الألماني الأصلي.', cta:'افتح الفهرس', meta:'٥ لغات · ~٢ دقيقة', Icon: IBookOpen },
      { t:'تدرّب بحرية', p:'سؤال واحد لكل شاشة. أجب، افهم، تابع.', cta:'ابدأ التدريب', meta:'مفاتيح ١–٤ · ~٢٠ دقيقة', Icon: IPlay },
      { t:'امتحان تجريبي', p:'٦٠ سؤالاً في ٦٠ دقيقة — كيوم الامتحان. ٤٥ للنجاح.', cta:'جرّب الامتحان', meta:'٦٠ / ٦٠ · ~٦٠ دقيقة', Icon: IExam },
      { t:'اسأل المساعد', p:'شرح ثنائي اللغة مع اقتباسات الفقرات القانونية.', cta:'افتح المساعد', meta:'٥ لغات · دائماً', Icon: IChat },
    ],
    ru: [
      { t:'Откройте каталог', p:'Все 1052 вопроса на вашем языке, рядом — немецкий оригинал.', cta:'Открыть каталог', meta:'5 языков · ~2 мин', Icon: IBookOpen },
      { t:'Свободная практика', p:'Один вопрос за раз. Ответить, понять, дальше.', cta:'Начать практику', meta:'Клавиши 1–4 · ~20 мин', Icon: IPlay },
      { t:'Пробный экзамен', p:'60 вопросов за 60 минут — как на экзамене. 45 — проходной балл.', cta:'Пройти экзамен', meta:'60 / 60 · ~60 мин', Icon: IExam },
      { t:'Спросите ассистента', p:'Двуязычные объяснения со ссылками на параграфы.', cta:'Открыть ассистента', meta:'5 языков · всегда', Icon: IChat },
    ],
  }[locale];

  const headCopy = {
    de: { eye:'So geht’s', h:'In vier Schritten zur bestandenen Prüfung.',
          p:'Kein Trickkurs — die Reihenfolge, mit der auch erfahrene Prüflinge arbeiten: erst lesen, dann üben, dann simulieren, bei Zweifeln fragen.' },
    en: { eye:'How it works', h:'Four steps to a passed exam.',
          p:'No shortcuts — the same order experienced candidates use: read first, practise second, simulate third, ask when in doubt.' },
    fa: { eye:'روش کار', h:'چهار گام تا قبولی در آزمون.',
          p:'بدون میان‌بُر — همان ترتیبی که داوطلبان باتجربه دنبال می‌کنند: ابتدا مطالعه، سپس تمرین، شبیه‌سازی و در نهایت پرسش.' },
    ar: { eye:'آلية العمل', h:'أربع خطوات نحو اجتياز الامتحان.',
          p:'لا طرق مختصرة — نفس الترتيب الذي يتبعه المرشحون المخضرمون: قراءة، تدريب، محاكاة، ثم سؤال عند الحاجة.' },
    ru: { eye:'Как это работает', h:'Четыре шага к сдаче экзамена.',
          p:'Без хитростей — тот же порядок, что у опытных кандидатов: сначала читать, потом практиковаться, затем симулировать, и спрашивать по необходимости.' },
  }[locale];

  return (
    <section id="how" style={{padding:'var(--s-16) 0', borderBlockEnd:'1px solid var(--rule)'}}>
      <div className="page" style={{padding:0}}>
        <div style={{maxInlineSize:'52ch', marginBlockEnd:'var(--s-12)'}}>
          <div className="crumb" style={{marginBlockEnd:'var(--s-4)'}}>{headCopy.eye}</div>
          <h2 style={{fontSize:'clamp(28px, 2vw + 16px, 42px)', lineHeight:1.12, letterSpacing:'-0.02em', fontWeight:700, marginBlockEnd:'var(--s-4)'}}>
            {headCopy.h}
          </h2>
          <p style={{fontSize:16, color:'var(--ink-60)', lineHeight:1.6}}>{headCopy.p}</p>
        </div>

        <ol className="how-list" style={{listStyle:'none', padding:0, margin:0, borderBlockStart:'1px solid var(--rule)'}}>
          {steps.map((s, i) => (
            <li key={i} style={{
              display:'grid', gridTemplateColumns:'80px 1fr auto', gap:'var(--s-6)',
              paddingBlock:'var(--s-6)', alignItems:'start',
              borderBlockEnd:'1px solid var(--rule)',
            }} className="how-row">
              <div>
                <span className="mono" style={{
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  inlineSize:44, blockSize:44, borderRadius:999,
                  border:'1px solid '+ (i===0 ? 'var(--teal)' : 'var(--rule-strong)'),
                  background: i===0 ? 'var(--teal-wash)' : 'transparent',
                  color: i===0 ? 'var(--teal-ink)' : 'var(--ink-60)',
                  fontSize:15, fontWeight:500,
                }}>{String(i+1).padStart(2,'0')}</span>
              </div>
              <div>
                <div className="flex items-center gap-3" style={{marginBlockEnd:6}}>
                  <s.Icon size={16} style={{color: i===0 ? 'var(--teal-ink)' : 'var(--ink-60)'}}/>
                  <h3 style={{fontSize:20, fontWeight:600, margin:0, letterSpacing:'-0.01em'}}>{s.t}</h3>
                </div>
                <p style={{fontSize:15, lineHeight:1.6, color:'var(--ink-60)', maxInlineSize:'56ch', marginBlockEnd:10}}>{s.p}</p>
                <div className="flex gap-4 items-center wrap">
                  <a href="#" className="flex gap-2 items-center" style={{
                    fontSize:14, fontWeight:500, color: i===0 ? 'var(--teal-ink)' : 'var(--ink)',
                    textDecoration:'none',
                    borderBlockEnd:'1px solid '+ (i===0 ? 'var(--teal)' : 'var(--ink-40)'),
                    paddingBlockEnd:2,
                  }}>
                    <span>{s.cta}</span>
                    <IArrowRight size={13}/>
                  </a>
                  <span className="mono tiny ink-40">{s.meta}</span>
                </div>
              </div>
              <div className="only-desktop mono tiny ink-40" style={{alignSelf:'start', paddingBlockStart:14}}>
                STEP / {String(i+1).padStart(2,'0')}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ============================ SOURCE ============================ */
function Source() {
  const { locale } = useL();
  const COPY = {
    de: { eye:'Quelle & Glaubwürdigkeit', h:'Mit dem offiziellen Fragenkatalog der LfL.',
          p:'Alle Fragen stammen aus dem amtlichen Prüfungskatalog der Bayerischen Landesanstalt für Landwirtschaft — Institut für Fischerei. Inhalte werden jährlich nachgezogen; Änderungen gegenüber der Vorversion sind im Katalog markiert.',
          rows:[['Version','Prüfungsfragen 2026 · Rev. 03'],['Anzahl Fragen','1.052'],['Prüfungsformat','60 Fragen · 60 Minuten'],['Bestehensgrenze','45 von 60']],
          links:[['Offizielle LfL-Seite öffnen','lfl.bayern.de'], ['Zur Prüfungsanmeldung','verwaltung.bayern.de']],
          foot:'Inhalte mit Sorgfalt übersetzt. Für verbindliche Auskünfte bleibt die deutsche Originalfassung maßgeblich.' },
    en: { eye:'Source & credibility', h:'Built on the LfL official question catalog.',
          p:'Every question comes from the official exam catalog of the Bavarian State Institute for Agriculture — Institute for Fisheries. Updates track the yearly revision; diffs from the prior version are flagged inline.',
          rows:[['Version','Prüfungsfragen 2026 · Rev. 03'],['Questions','1,052'],['Exam format','60 questions · 60 minutes'],['Pass mark','45 of 60']],
          links:[['Visit LfL official site','lfl.bayern.de'], ['Exam registration','verwaltung.bayern.de']],
          foot:'Translations are reviewed. For binding guidance the German original governs.' },
    fa: { eye:'منبع و اعتبار', h:'بر پایه فهرست رسمی پرسش‌های LfL.',
          p:'همه پرسش‌ها از فهرست رسمی مؤسسه ماهی‌گیری ایالت باواریا برداشته شده‌اند. هر سال به‌روزرسانی می‌شود و تغییرات در خود کاتالوگ نشانه‌گذاری می‌شوند.',
          rows:[['نسخه','Prüfungsfragen 2026 · Rev. 03'],['تعداد پرسش','۱٬۰۵۲'],['قالب آزمون','۶۰ پرسش · ۶۰ دقیقه'],['حد قبولی','۴۵ از ۶۰']],
          links:[['وبگاه رسمی LfL','lfl.bayern.de'], ['ثبت‌نام آزمون','verwaltung.bayern.de']],
          foot:'ترجمه‌ها با دقت انجام شده است؛ مرجع رسمی، متن آلمانی است.' },
    ar: { eye:'المصدر والموثوقية', h:'مبنيّ على فهرس LfL الرسمي.',
          p:'جميع الأسئلة مأخوذة من الفهرس الرسمي لمعهد الصيد في ولاية بافاريا، ويُحدَّث سنوياً مع وسم التغييرات داخل الفهرس.',
          rows:[['الإصدار','Prüfungsfragen 2026 · Rev. 03'],['عدد الأسئلة','١٬٠٥٢'],['قالب الامتحان','٦٠ سؤالاً · ٦٠ دقيقة'],['حد النجاح','٤٥ من ٦٠']],
          links:[['الموقع الرسمي لـ LfL','lfl.bayern.de'], ['التسجيل في الامتحان','verwaltung.bayern.de']],
          foot:'الترجمات مدققة؛ للمرجعية القانونية يُعتمد النص الألماني.' },
    ru: { eye:'Источник и доверие', h:'На базе официального каталога LfL.',
          p:'Все вопросы взяты из официального каталога Баварского института рыболовства. Ежегодная синхронизация; изменения по сравнению с прошлой версией отмечаются в каталоге.',
          rows:[['Версия','Prüfungsfragen 2026 · Rev. 03'],['Вопросов','1\u00a0052'],['Формат','60 вопросов · 60 минут'],['Проходной балл','45 из 60']],
          links:[['Сайт LfL','lfl.bayern.de'], ['Запись на экзамен','verwaltung.bayern.de']],
          foot:'Переводы сверяются; обязательной силой обладает немецкий оригинал.' },
  }[locale];

  return (
    <section id="source" style={{padding:'var(--s-16) 0', borderBlockEnd:'1px solid var(--rule)'}}>
      <div className="page" style={{padding:0}}>
        <div className="source-grid" style={{display:'grid', gridTemplateColumns:'380px 1fr', gap:'var(--s-12)'}}>
          <div>
            {/* Crest */}
            <div style={{
              border:'1px solid var(--rule)', borderRadius:'var(--r-lg)',
              background:'var(--paper-raised)',
              padding:'var(--s-6)', aspectRatio:'1 / 1',
              display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20,
            }}>
              {/* simulated crest */}
              <svg width="130" height="130" viewBox="0 0 130 130" aria-hidden="true">
                <path d="M65 8 L112 22 L112 70 C112 98 90 118 65 122 C40 118 18 98 18 70 L18 22 Z"
                      fill="none" stroke="var(--ink)" strokeWidth="1.5"/>
                {/* Bavarian lozenge pattern */}
                <g transform="translate(25 32)" stroke="var(--teal)" strokeWidth="1.2" fill="var(--teal-wash)">
                  {[0,1,2,3].map(r => (
                    <g key={r}>
                      {[0,1,2,3,4].map(c => (
                        <rect key={c} x={c*16 - (r%2)*8} y={r*9} width="14" height="7" transform={`rotate(0)`} />
                      ))}
                    </g>
                  ))}
                </g>
                <path d="M40 88 C50 82 60 82 65 86 C70 82 80 82 90 88" stroke="var(--teal-ink)" strokeWidth="1.5" fill="none"/>
                <text x="65" y="108" textAnchor="middle" fontFamily="Inter" fontSize="9" fontWeight="600" fill="var(--ink)" letterSpacing="0.08em">LfL</text>
              </svg>
              <div className="eyebrow" style={{textAlign:'center'}}>
                Bayerische Landesanstalt<br/>für Landwirtschaft
              </div>
            </div>
          </div>
          <div>
            <div className="crumb" style={{marginBlockEnd:'var(--s-4)'}}>{COPY.eye}</div>
            <h2 style={{fontSize:'clamp(26px, 2vw + 14px, 38px)', lineHeight:1.12, letterSpacing:'-0.02em', fontWeight:700, marginBlockEnd:'var(--s-4)'}}>
              {COPY.h}
            </h2>
            <p style={{fontSize:16, lineHeight:1.65, color:'var(--ink-60)', maxInlineSize:'58ch', marginBlockEnd:'var(--s-6)'}}>{COPY.p}</p>

            <dl style={{display:'grid', gridTemplateColumns:'1fr', borderBlockStart:'1px solid var(--rule)', margin:0, marginBlockEnd:'var(--s-6)'}}>
              {COPY.rows.map(([k,v], i) => (
                <div key={i} style={{display:'grid', gridTemplateColumns:'180px 1fr', gap:'var(--s-4)', paddingBlock:14, borderBlockEnd:'1px solid var(--rule)'}}>
                  <dt className="eyebrow" style={{margin:0}}>{k}</dt>
                  <dd style={{margin:0, fontSize:14}} className="mono">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex gap-3 wrap" style={{marginBlockEnd:'var(--s-5)'}}>
              {COPY.links.map(([l, url], i) => (
                <a key={i} className="btn btn--sm" href={'https://'+url} target="_blank" rel="noopener">
                  <span>{l}</span>
                  <span className="mono tiny ink-40">{url}</span>
                  <IArrowRight size={12}/>
                </a>
              ))}
            </div>
            <p className="small ink-40" style={{maxInlineSize:'58ch'}}>{COPY.foot}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ FOOTER ============================ */
function Footer() {
  const { locale, setLocale } = useL();

  const COLS = {
    de: {
      product: { h:'Produkt', items:['Katalog','Üben','Prüfungssimulation','Assistent'] },
      legal:   { h:'Rechtliches', items:['Impressum','Datenschutz','AGB'] },
      langs:   { h:'Sprachen' },
      tag:     'Ruhige, mehrsprachige Vorbereitung auf die Bayerische Fischerprüfung.',
      city:    'Made in Munich',
      colophon:'© 2026 · Smart Solutions UG (haftungsbeschränkt)',
      credit:  'solutions.codes',
    },
    en: {
      product: { h:'Product',  items:['Catalog','Practice','Mock exam','Assistant'] },
      legal:   { h:'Legal',    items:['Imprint','Privacy','Terms'] },
      langs:   { h:'Languages' },
      tag:     'A calm, multilingual path through Bavaria’s fishing exam.',
      city:    'Made in Munich',
      colophon:'© 2026 · Smart Solutions UG (limited liability)',
      credit:  'solutions.codes',
    },
    fa: {
      product: { h:'محصول', items:['کاتالوگ','تمرین','شبیه‌سازی آزمون','دستیار'] },
      legal:   { h:'حقوقی', items:['اطلاعات ناشر','حریم خصوصی','شرایط'] },
      langs:   { h:'زبان‌ها' },
      tag:     'آمادگی آرام و چندزبانه برای آزمون ماهی‌گیری باواریا.',
      city:    'ساخته‌شده در مونیخ',
      colophon:'© ۲۰۲۶ · Smart Solutions UG',
      credit:  'solutions.codes',
    },
    ar: {
      product: { h:'المنتج', items:['الفهرس','التدريب','محاكاة الامتحان','المساعد'] },
      legal:   { h:'قانوني', items:['بيانات الناشر','الخصوصية','الشروط'] },
      langs:   { h:'اللغات' },
      tag:     'تحضير هادئ ومتعدد اللغات لامتحان الصيد البافاري.',
      city:    'صُنع في ميونخ',
      colophon:'© ٢٠٢٦ · Smart Solutions UG',
      credit:  'solutions.codes',
    },
    ru: {
      product: { h:'Продукт', items:['Каталог','Практика','Пробный экзамен','Ассистент'] },
      legal:   { h:'Правовое', items:['Выходные данные','Приватность','Условия'] },
      langs:   { h:'Языки' },
      tag:     'Спокойная многоязычная подготовка к рыболовному экзамену Баварии.',
      city:    'Сделано в Мюнхене',
      colophon:'© 2026 · Smart Solutions UG',
      credit:  'solutions.codes',
    },
  }[locale];

  const LANGS = [
    { id:'de', label:'Deutsch',  code:'DE' },
    { id:'en', label:'English',  code:'EN' },
    { id:'fa', label:'فارسی',    code:'FA' },
    { id:'ar', label:'العربية',  code:'AR' },
    { id:'ru', label:'Русский',  code:'RU' },
  ];

  return (
    <footer style={{paddingBlockStart:'var(--s-12)', paddingBlockEnd:'var(--s-8)'}}>
      <div className="page" style={{padding:0}}>
        <div className="foot-grid" style={{display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:'var(--s-8)'}}>
          <div>
            <div className="brand" style={{marginBlockEnd:14}}>
              <span className="brand__mark" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 26 26" style={{position:'absolute', inset:0}}>
                  <circle cx="13" cy="13" r="13" fill="var(--teal)"/>
                  <path d="M6 13c2.5-3 5-4 8-4 2 0 3.5.8 5 2.5l2-1.5v6l-2-1.5C17.5 16.2 16 17 14 17c-3 0-5.5-1-8-4z" fill="var(--paper)"/>
                </svg>
              </span>
              <span>fishja</span>
            </div>
            <p className="small ink-60" style={{maxInlineSize:'38ch', marginBlockEnd:10}}>{COPY_foot_tag(COLS)}</p>
            <div className="mono tiny ink-40">↳ {COLS.city}</div>
          </div>
          <FootCol h={COLS.product.h} items={COLS.product.items}/>
          <div>
            <div className="eyebrow" style={{marginBlockEnd:12}}>{COLS.langs.h}</div>
            <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:6}}>
              {LANGS.map(l => (
                <li key={l.id}>
                  <button onClick={()=>setLocale(l.id)} style={{
                    display:'flex', gap:10, fontSize:13, alignItems:'center',
                    color: l.id===locale ? 'var(--ink)' : 'var(--ink-60)',
                    fontWeight: l.id===locale ? 600 : 400,
                  }}>
                    <span className="mono tiny ink-40">{l.code}</span>
                    <span>{l.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <FootCol h={COLS.legal.h} items={COLS.legal.items}/>
        </div>

        <hr className="hair" style={{marginBlockStart:'var(--s-10)', marginBlockEnd:'var(--s-5)'}}/>

        <div className="flex gap-4 wrap items-center justify-between">
          <div className="tiny ink-40">
            <span className="mono">{COLS.colophon}</span>
            <span style={{marginInline:8}}>·</span>
            <a href="https://solutions.codes" style={{color:'var(--ink-60)'}}>{COLS.credit}</a>
          </div>
          <div className="flex gap-4 wrap tiny ink-40">
            {COLS.legal.items.map((x,i)=> <a key={i} href="#" style={{color:'inherit'}}>{x}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

const COPY_foot_tag = (C) => C.tag;

function FootCol({ h, items }) {
  return (
    <div>
      <div className="eyebrow" style={{marginBlockEnd:12}}>{h}</div>
      <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:6}}>
        {items.map((it,i) => (
          <li key={i}><a href="#" style={{color:'var(--ink-60)', fontSize:13, textDecoration:'none'}}>{it}</a></li>
        ))}
      </ul>
    </div>
  );
}

/* ============================ APP ============================ */
function LandingApp() {
  return (
    <LandingProvider>
      <Header/>
      <main>
        <Hero/>
        <Proof/>
        <How/>
        <Source/>
      </main>
      <Footer/>
      <Tweaks/>
    </LandingProvider>
  );
}

function Tweaks() {
  const { locale, setLocale, device, setDevice } = useL();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const h = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode')   setEnabled(true);
      if (e.data.type === '__deactivate_edit_mode') setEnabled(false);
    };
    window.addEventListener('message', h);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}
    return () => window.removeEventListener('message', h);
  }, []);

  if (!enabled) return null;
  if (!visible) return <button className="btn btn--sm" style={{position:'fixed', insetBlockEnd:20, insetInlineEnd:20, zIndex:60}} onClick={()=>setVisible(true)}>Tweaks</button>;

  return (
    <div className="tweaks">
      <div className="tweaks__head">
        <span className="eyebrow">Tweaks</span>
        <button onClick={()=>setVisible(false)} style={{color:'var(--ink-40)'}}>—</button>
      </div>
      <div className="tweaks__row">
        <span className="tweaks__lbl">Locale</span>
        <div className="tweaks__seg">
          {['de','en','fa','ar','ru'].map(lo => (
            <button key={lo} aria-pressed={locale===lo} onClick={()=>setLocale(lo)}>{lo.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div className="tweaks__row">
        <span className="tweaks__lbl">Viewport</span>
        <div className="tweaks__seg">
          <button aria-pressed={device==='desktop'} onClick={()=>setDevice('desktop')}>Desktop ≥1200</button>
          <button aria-pressed={device==='mobile'} onClick={()=>setDevice('mobile')}>Mobile ≤480</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LandingApp });
