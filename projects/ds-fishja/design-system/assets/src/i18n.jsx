/* @jsx React.createElement */
// i18n content: 5 locales. German is canonical.

const LANGS = [
  { code: "de", label: "Deutsch",  native: "Deutsch",   dir: "ltr", digits: "latn" },
  { code: "en", label: "English",  native: "English",   dir: "ltr", digits: "latn" },
  { code: "fa", label: "Farsi",    native: "فارسی",     dir: "rtl", digits: "arab-ext" },
  { code: "ar", label: "Arabic",   native: "العربية",   dir: "rtl", digits: "arab" },
  { code: "ru", label: "Russian",  native: "Русский",   dir: "ltr", digits: "latn" },
];

// Digit shaping — used to render 1.052 / 60 in Persian/Arabic numerals.
const DIGITS = {
  "latn":     ["0","1","2","3","4","5","6","7","8","9"],
  "arab":     ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],
  "arab-ext": ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],
};
function shapeDigits(str, set) {
  const d = DIGITS[set] || DIGITS.latn;
  return String(str).replace(/\d/g, (n) => d[+n]);
}
function groupSep(lang) {
  // de/ru use ".", en uses ",", fa/ar use "٬" / "," respectively; keep as in source.
  if (lang === "de" || lang === "ru") return ".";
  if (lang === "fa") return "٬";
  if (lang === "ar") return "٬";
  return ",";
}
function fmtNum(n, lang) {
  const set = (LANGS.find(l => l.code === lang) || LANGS[0]).digits;
  const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, groupSep(lang));
  return shapeDigits(s, set);
}

const COPY = {
  de: {
    eyebrow: "Vorbereitung · Bayerische Fischerprüfung",
    h1l1: "Die Fischerprüfung,",
    h1l2: "ruhig und gründlich",
    h1l3: "vorbereitet.",
    lede: "Alle 1.052 Prüfungsfragen der LfL Bayern 2026, in fünf Sprachen. Mit Paragraphenverweisen und klaren Erklärungen. Kein Glücksrad, keine Streaks.",
    ctaPrimary: "Probeprüfung beginnen",
    ctaSecondary: "So funktioniert es",
    metaBased: "Offizieller Katalog 2026",
    metaTime: "60 Min. Simulation",
    metaFree: "Kostenlos testen",
    heroArtLabel: "Bayern · Alpenvorland",

    proofEyebrow: "Grundlage",
    proofCaption: "Stand: April 2026 · Quelle LfL Bayern",

    stat1Num: 1052, stat1Label: "Originalfragen",
    stat1Desc: "Direkt aus dem LfL-Katalog, jährlich abgeglichen.",
    stat1Tag: "LfL / IFI",

    stat2Num: 5, stat2Label: "Sprachen",
    stat2Desc: "Original deutsch, verifizierte Übersetzungen nebenan.",

    stat3Num: 60, stat3Unit: "Min.", stat3Label: "Prüfungssimulation",
    stat3Desc: "Gleiche Struktur, gleiche Fächer, echter Zeitdruck.",
    stat3Tag: "§ 11 AVFiG",

    howEyebrow: "Ablauf",
    howTitle: "Von der Anmeldung bis zur bestandenen Prüfung.",
    howLede: "Vier Schritte — ruhig, mehrsprachig, transparent. Kein Drill, kein Daily Reminder.",

    steps: [
      {
        n: 1,
        title: "Anmelden",
        copy: "Über Ihr Google-Konto. Keine Passwörter, keine Extra-Profile. Ihre Sprache wird gespeichert.",
        action: "Jetzt anmelden",
        meta: "Dauer: < 1 Min.",
      },
      {
        n: 2,
        title: "Katalog durchgehen",
        copy: "Alle 1.052 LfL-Fragen mit Ihrer Übersetzung und dem deutschen Original nebeneinander. Suchen, filtern, markieren.",
        action: "Katalog öffnen",
        meta: "6 Sachgebiete",
      },
      {
        n: 3,
        title: "Einzeln üben",
        copy: "Frage für Frage, mit direkter Rückmeldung und Fortschrittsanzeige. Antworten werden für Ihre Statistik gespeichert.",
        action: "Üben starten",
        meta: "Ø 18 Min. / Sitzung",
      },
      {
        n: 4,
        title: "Assistent fragen",
        copy: "Gezielte Fragen in Ihrer Sprache. Der Assistent zitiert die Fragenkatalog-Nummer und verlinkt zur Quelle.",
        action: "Assistent öffnen",
        meta: "Mehrsprachig",
      },
    ],

    sourceEyebrow: "Quelle & Haftung",
    sourceTitle: "Der amtliche Katalog, unverändert.",
    sourceBody1: "Alle Fragen stammen aus dem offiziellen Fragenkatalog der Bayerischen Landesanstalt für Landwirtschaft (LfL), Institut für Fischerei (IFI), Stand 2026. Änderungen der LfL werden innerhalb von 14 Tagen eingepflegt.",
    sourceBody2: "fishja ist eine unabhängige Lernhilfe und ersetzt keine amtliche Auskunft. Verbindlich ist ausschließlich der Katalog der LfL.",
    sourceCrestLabel: "LfL · IFI · Bayern",
    meta: {
      version: ["Katalogstand", "2026-01 · v3.2"],
      questions: ["Fragenanzahl", "1.052"],
      exam: ["Prüfungsdauer", "60 Min."],
      pass: ["Bestehensgrenze", "≥ 45 / 60"],
    },
    sourceLinks: [
      ["LfL Bayern · Institut für Fischerei", "lfl.bayern.de/ifi/fischerpruefung"],
      ["Zur Online-Prüfungsanmeldung", "fischerpruefungonline.bayern.de"],
    ],

    footerTagline: "Ruhige, mehrsprachige Vorbereitung auf die Bayerische Fischerprüfung.",
    footerMade: "Made in München",
    footerProd: "Produkt",
    footerLangs: "Sprachen",
    footerAbout: "Rechtliches",
    prodLinks: [["Katalog", "#"], ["Üben", "#"], ["Prüfungssimulation", "#"], ["Assistent", "#"]],
    aboutLinks: [["Impressum", "#"], ["Datenschutz", "#"], ["AGB", "#"], ["Kontakt", "mailto:hallo@fishja.de"]],
    copyFrom: "Ein Produkt von",
    publisher: "Smart Solutions UG",
    rights: "2026 · Alle Rechte vorbehalten",

    signIn: "Anmelden",
    tickerIntro: "Verfügbar in",
  },

  fa: {
    eyebrow: "آمادگی برای آزمون ماهیگیری ایالت بایرن",
    h1l1: "آزمون ماهیگیری،",
    h1l2: "با آرامش",
    h1l3: "و آمادگی کامل.",
    lede: "تمامی ۱٬۰۵۲ پرسش آزمون رسمی LfL بایرن ۲۰۲۶، به پنج زبان، همراه با ارجاع به بندهای قانونی و توضیحات شفاف. بدون چرخ شانس، بدون تمرین‌های اجباری روزانه.",
    ctaPrimary: "شروع آزمون تمرینی",
    ctaSecondary: "نحوهٔ کار",
    metaBased: "کاتالوگ رسمی ۲۰۲۶",
    metaTime: "شبیه‌سازی ۶۰ دقیقه‌ای",
    metaFree: "تست رایگان",
    heroArtLabel: "بایرن · پیش‌کوه آلپ",

    proofEyebrow: "مبنا",
    proofCaption: "وضعیت: فروردین ۱۴۰۵ · منبع LfL بایرن",

    stat1Num: 1052, stat1Label: "پرسش اصلی",
    stat1Desc: "مستقیم از کاتالوگ LfL، هر سال به‌روزرسانی می‌شود.",
    stat1Tag: "LfL / IFI",

    stat2Num: 5, stat2Label: "زبان",
    stat2Desc: "متن اصلی آلمانی، ترجمه‌های تأییدشده در کنار آن.",

    stat3Num: 60, stat3Unit: "دقیقه", stat3Label: "شبیه‌سازی آزمون",
    stat3Desc: "همان ساختار، همان بخش‌ها، فشار زمانی واقعی.",
    stat3Tag: "§ ۱۱ AVFiG",

    howEyebrow: "روند",
    howTitle: "از ثبت‌نام تا قبولی در آزمون.",
    howLede: "چهار گام — آرام، چندزبانه، شفاف. بدون تمرین اجباری، بدون یادآور روزانه.",

    steps: [
      { n: 1, title: "ورود", copy: "با حساب گوگل، بدون رمز عبور، بدون پروفایل اضافی. زبان شما ذخیره می‌شود.", action: "ورود", meta: "کمتر از ۱ دقیقه" },
      { n: 2, title: "مرور کاتالوگ", copy: "همهٔ ۱٬۰۵۲ پرسش LfL به زبان شما در کنار متن اصلی آلمانی. جست‌وجو، فیلتر، علامت‌گذاری.", action: "بازکردن کاتالوگ", meta: "۶ حوزهٔ موضوعی" },
      { n: 3, title: "تمرین تک‌پرسش", copy: "پرسش به پرسش، با بازخورد فوری و پیگیری پیشرفت. پاسخ‌ها در آمار شما ثبت می‌شود.", action: "شروع تمرین", meta: "میانگین ۱۸ دقیقه" },
      { n: 4, title: "پرسیدن از دستیار", copy: "سؤال مشخص به زبان شما. دستیار شمارهٔ پرسش فهرست را ذکر می‌کند و به منبع پیوند می‌دهد.", action: "بازکردن دستیار", meta: "چندزبانه" },
    ],

    sourceEyebrow: "منبع و مسئولیت",
    sourceTitle: "کاتالوگ رسمی، بدون تغییر.",
    sourceBody1: "همهٔ پرسش‌ها از کاتالوگ رسمی ۲۰۲۶ مؤسسهٔ دولتی کشاورزی بایرن (LfL)، مؤسسهٔ ماهیگیری (IFI) گرفته شده است. تغییرات LfL حداکثر طی ۱۴ روز اعمال می‌شود.",
    sourceBody2: "fishja یک کمک‌آموزشی مستقل است و جایگزین اطلاعات رسمی نیست. تنها مرجع قطعی، کاتالوگ LfL است.",
    sourceCrestLabel: "LfL · IFI · بایرن",
    meta: {
      version: ["نسخهٔ کاتالوگ", "۲۰۲۶-۰۱ · v۳٫۲"],
      questions: ["تعداد پرسش‌ها", "۱٬۰۵۲"],
      exam: ["مدت آزمون", "۶۰ دقیقه"],
      pass: ["حد قبولی", "≥ ۴۵ / ۶۰"],
    },
    sourceLinks: [
      ["مؤسسهٔ ماهیگیری بایرن LfL", "lfl.bayern.de/ifi/fischerpruefung"],
      ["ثبت‌نام آنلاین آزمون", "fischerpruefungonline.bayern.de"],
    ],

    footerTagline: "آمادگی آرام و چندزبانه برای آزمون ماهیگیری ایالت بایرن.",
    footerMade: "ساختهٔ مونیخ",
    footerProd: "محصول",
    footerLangs: "زبان‌ها",
    footerAbout: "اطلاعات قانونی",
    prodLinks: [["کاتالوگ", "#"], ["تمرین", "#"], ["شبیه‌سازی آزمون", "#"], ["دستیار", "#"]],
    aboutLinks: [["اطلاعات قانونی", "#"], ["حریم خصوصی", "#"], ["ضوابط استفاده", "#"], ["تماس", "mailto:hallo@fishja.de"]],
    copyFrom: "محصولی از",
    publisher: "Smart Solutions UG",
    rights: "۱۴۰۵ · همهٔ حقوق محفوظ است",

    signIn: "ورود",
    tickerIntro: "در دسترس در",
  },
};

// English / Arabic / Russian: lightweight fallbacks so switcher works.
COPY.en = {
  ...COPY.de,
  eyebrow: "Preparation · Bavarian Fischerprüfung",
  h1l1: "The Fischerprüfung,",
  h1l2: "calmly and thoroughly",
  h1l3: "prepared for.",
  lede: "All 1,052 exam questions from LfL Bayern 2026, in five languages. With paragraph citations and clear explanations. No spin wheel, no streaks.",
  ctaPrimary: "Begin a practice exam",
  ctaSecondary: "How it works",
  metaBased: "Official 2026 catalogue",
  metaTime: "60-minute simulation",
  metaFree: "Free to try",
  heroArtLabel: "Bavaria · Alpine foothills",
  proofEyebrow: "Grounded in",
  proofCaption: "As of April 2026 · Source LfL Bayern",
  stat1Num: 1052, stat1Label: "Original questions",
  stat1Desc: "Straight from the LfL catalogue, reconciled yearly.",
  stat1Tag: "LfL / IFI",
  stat2Num: 5, stat2Label: "Languages",
  stat2Desc: "German original, vetted translations side-by-side.",
  stat3Num: 60, stat3Unit: "min", stat3Label: "Exam simulation",
  stat3Desc: "Same structure, same subjects, real time pressure.",
  stat3Tag: "§ 11 AVFiG",
  howEyebrow: "How it works",
  howTitle: "From sign-in to the pass certificate.",
  howLede: "Four steps — calm, multilingual, transparent. No drills, no daily reminders.",
  steps: [
    { n: 1, title: "Sign in", copy: "With your Google account. No passwords, no extra profiles. Your language is remembered.", action: "Sign in", meta: "Under 1 min" },
    { n: 2, title: "Work through the catalogue", copy: "All 1,052 LfL questions with your translation next to the German original. Search, filter, bookmark.", action: "Open catalogue", meta: "6 subjects" },
    { n: 3, title: "Practice one by one", copy: "Question by question, with immediate feedback and progress tracking. Answers are saved to your statistics.", action: "Start practice", meta: "Ø 18 min / session" },
    { n: 4, title: "Ask the assistant", copy: "Targeted questions in your language. The assistant cites the catalogue number and links back to the source.", action: "Open assistant", meta: "Multilingual" },
  ],
  sourceEyebrow: "Source & disclaimer",
  sourceTitle: "The official catalogue, unaltered.",
  sourceBody1: "All questions are drawn from the 2026 official catalogue published by the Bavarian State Research Center for Agriculture (LfL), Institute for Fisheries (IFI). LfL revisions are reflected within 14 days.",
  sourceBody2: "fishja is an independent study aid and does not replace official guidance. Only the LfL catalogue is binding.",
  sourceCrestLabel: "LfL · IFI · Bavaria",
  meta: {
    version: ["Catalogue version", "2026-01 · v3.2"],
    questions: ["Question count", "1,052"],
    exam: ["Exam length", "60 min"],
    pass: ["Pass threshold", "≥ 45 / 60"],
  },
  sourceLinks: [
    ["LfL Bayern · Institute for Fisheries", "lfl.bayern.de/ifi/fischerpruefung"],
    ["Online exam registration", "fischerpruefungonline.bayern.de"],
  ],
  footerTagline: "Calm, multilingual preparation for the Bavarian fishing licence exam.",
  footerMade: "Made in Munich",
  footerProd: "Product",
  footerLangs: "Languages",
  footerAbout: "Legal",
  prodLinks: [["Catalogue", "#"], ["Practice", "#"], ["Exam simulation", "#"], ["Assistant", "#"]],
  aboutLinks: [["Imprint", "#"], ["Privacy", "#"], ["Terms", "#"], ["Contact", "mailto:hallo@fishja.de"]],
  copyFrom: "A product by",
  publisher: "Smart Solutions UG",
  rights: "2026 · All rights reserved",
  signIn: "Sign in",
  tickerIntro: "Available in",
};

Object.assign(window, { LANGS, COPY, fmtNum, shapeDigits });
