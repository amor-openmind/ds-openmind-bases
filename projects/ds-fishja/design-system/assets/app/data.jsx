/* Sample catalog + i18n strings for the prototype. */

const CHAPTERS = [
  { id: 'fischkunde',     de: 'Fischkunde',               en: 'Fish biology',     fa: 'ماهی‌شناسی',       ar: 'علم الأسماك',    ru: 'Ихтиология' },
  { id: 'gewaesserkunde', de: 'Gewässerkunde',            en: 'Hydrology',        fa: 'آب‌شناسی',         ar: 'علم المياه',     ru: 'Гидрология' },
  { id: 'geraete',        de: 'Geräte & Fangtechnik',     en: 'Gear & technique', fa: 'ابزار و روش‌ها',    ar: 'المعدات والتقنية', ru: 'Снасти и техника' },
  { id: 'rechtskunde',    de: 'Rechtskunde',              en: 'Regulation',       fa: 'قوانین',           ar: 'القانون',        ru: 'Право' },
  { id: 'naturschutz',    de: 'Tier- & Naturschutz',      en: 'Nature & welfare', fa: 'حفاظت طبیعت',      ar: 'حماية الطبيعة',  ru: 'Охрана природы' },
];

// small representative sample. The app pretends there are 1052.
const QUESTIONS = [
  {
    n: '1.001', ch: 'fischkunde',
    stem: {
      de: 'Welche ist die artenreichste Gruppe der einheimischen Süßwasserfische?',
      en: 'Which is the most species-rich group of native freshwater fish?',
      fa: 'پرگونه‌ترین گروه از ماهیان بومی آب شیرین کدام است؟',
      ar: 'ما هي أكثر مجموعات أسماك المياه العذبة المحلية تنوعاً؟',
      ru: 'Какая группа местных пресноводных рыб наиболее богата видами?'
    },
    options: [
      { de: 'die Gruppe der Lachsartigen (Salmoniden)', en: 'salmonids', fa: 'گروه سالمون‌شکلان (Salmoniden)', ar: 'السلمونيات (Salmoniden)', ru: 'лососёвые (Salmoniden)' },
      { de: 'die Gruppe der Barschartigen (Perciden)', en: 'percids', fa: 'گروه سوف‌شکلان (Perciden)', ar: 'الفرخيات (Perciden)', ru: 'окунёвые (Perciden)' },
      { de: 'die Gruppe der Karpfenartigen (Cypriniden)', en: 'cyprinids', fa: 'گروه کپورشکلان (Cypriniden)', ar: 'الشبوطيات (Cypriniden)', ru: 'карповые (Cypriniden)' },
    ],
    answer: 2,
    cite: '§ 3 AVFiG Bay',
    expl: {
      de: 'In Bayern stellen die Cypriniden (Karpfenartigen) mit über 30 heimischen Arten die artenreichste Familie der Süßwasserfische.',
      en: 'In Bavaria cyprinids make up the largest family of native freshwater fish, with over 30 species.',
      fa: 'در باواریا، کپورماهیان با بیش از ۳۰ گونه بومی بزرگ‌ترین خانواده ماهیان آب شیرین هستند.',
      ar: 'تُعدّ الشبوطيات في بافاريا أكبر عائلة من أسماك المياه العذبة المحلية بأكثر من ٣٠ نوعاً.',
      ru: 'В Баварии карповые — самое многочисленное семейство местных пресноводных рыб: более 30 видов.'
    }
  },
  {
    n: '1.002', ch: 'fischkunde',
    stem: {
      de: 'Welche Aussage ist richtig?',
      en: 'Which statement is correct?',
      fa: 'کدام گزینه صحیح است؟',
      ar: 'أي من العبارات صحيح؟',
      ru: 'Какое утверждение верно?'
    },
    options: [
      { de: 'Der Sterlet gehört zu den störartigen Fischen.', en: 'The sterlet belongs to the sturgeon-like fish.', fa: 'استرلت به ماهیان خاویاری تعلق دارد.', ar: 'يُعدّ الأسترليت من سمك الحفش.', ru: 'Стерлядь — из осетровых.' },
      { de: 'Der Steinbeißer gehört zu den barschartigen Fischen.', en: 'The spined loach is a percid.', fa: 'استیکلبک از سوف‌شکلان است.', ar: 'الدلبة من الفرخيات.', ru: 'Щиповка — из окунёвых.' },
      { de: 'Der Perlfisch gehört zu den dorschartigen Fischen.', en: 'The pearlfish is a gadoid.', fa: 'ماهی مروارید از گاد‌ماهیان است.', ar: 'سمكة اللؤلؤ من أسماك القد.', ru: 'Пересмара — из трескообразных.' },
    ],
    answer: 0,
    cite: '§ 1 AVFiG Bay Anlage 1',
    expl: {
      de: 'Der Sterlet (Acipenser ruthenus) ist ein Störartiger — er gehört zur Familie der Acipenseridae.',
      en: 'The sterlet (Acipenser ruthenus) is a member of the Acipenseridae family — sturgeons.',
      fa: 'استرلت از خانواده Acipenseridae است — ماهیان خاویاری.',
      ar: 'الأسترليت من عائلة Acipenseridae — أي أسماك الحفش.',
      ru: 'Стерлядь (Acipenser ruthenus) — представитель семейства Acipenseridae.'
    }
  },
  {
    n: '1.003', ch: 'fischkunde',
    stem: {
      de: 'Welche Gruppe der Wirbeltiere gehören zu den meisten einheimischen Süßwasserfischarten?',
      en: 'To which vertebrate group do most native freshwater fish belong?',
      fa: 'بیشتر ماهیان آب شیرین بومی در کدام گروه مهره‌داران قرار می‌گیرند؟',
      ar: 'إلى أي مجموعة من الفقاريات تنتمي معظم أسماك المياه العذبة المحلية؟',
      ru: 'К какой группе позвоночных относится большинство местных пресноводных рыб?'
    },
    options: [
      { de: 'zu den Rundmäulern', en: 'cyclostomes', fa: 'دهان‌گردان', ar: 'مستديرات الفم', ru: 'круглоротые' },
      { de: 'zu den Knochenfischen', en: 'bony fish', fa: 'ماهیان استخوانی', ar: 'الأسماك العظمية', ru: 'костные рыбы' },
      { de: 'zu den Knorpelfischen', en: 'cartilaginous fish', fa: 'ماهیان غضروفی', ar: 'الأسماك الغضروفية', ru: 'хрящевые рыбы' },
    ],
    answer: 1,
    cite: '§ 1 AVFiG Bay',
    expl: {
      de: 'Die meisten einheimischen Süßwasserfische sind Knochenfische (Osteichthyes).',
      en: 'Most native freshwater fish are bony fish (Osteichthyes).',
      fa: 'بیشتر ماهیان بومی آب شیرین از رده استخوانی (Osteichthyes) هستند.',
      ar: 'معظم أسماك المياه العذبة المحلية من العظميات (Osteichthyes).',
      ru: 'Большинство местных пресноводных рыб — костные (Osteichthyes).'
    }
  },
  {
    n: '1.004', ch: 'fischkunde',
    stem: {
      de: 'Welche Fischarten gehören zu den Karpfenartigen (Cypriniden) nicht?',
      en: 'Which species do NOT belong to cyprinids?',
      fa: 'کدام‌یک از این گونه‌ها کپورماهی نیست؟',
      ar: 'أي من هذه الأنواع ليست من الشبوطيات؟',
      ru: 'Какие из этих видов НЕ относятся к карповым?'
    },
    options: [
      { de: 'Kaulbarsch und Schleie', en: 'ruffe and tench', fa: 'کولاک و لای‌ماهی', ar: 'الكولباخ والصال', ru: 'ёрш и линь' },
      { de: 'Aalrutte und Schnäpel', en: 'burbot and whitefish', fa: 'آل‌ماهی و ماهی‌سفید', ar: 'الأنقليس والسيم', ru: 'налим и сиг' },
      { de: 'Renke (Felchen) und Äsche', en: 'whitefish and grayling', fa: 'فلشن و اشه', ar: 'الفيلشن والأسقمر', ru: 'ряпушка и хариус' },
      { de: 'Strömer und Moderlieschen', en: 'streamer and moderlieschen', fa: 'جریانی و مودرلیس‌شن', ar: 'نوعا الشبوط الأصغر', ru: 'быстрянка и верховка' },
    ],
    answer: 1,
    cite: '§ 1 AVFiG Bay Anlage 1',
    expl: {
      de: 'Aalrutte (Quappe) gehört zu den Dorschartigen, Schnäpel und Renken sind Salmoniden.',
      en: 'Burbot is a gadoid; whitefish are salmonids.',
      fa: 'آل‌ماهی از گاد‌ماهیان است و فلشن از سالمون‌ماهیان.',
      ar: 'الأنقليس من أسماك القد، والفيلشن من السلمونيات.',
      ru: 'Налим — тресковые, сиг — лососёвые.'
    }
  },
  {
    n: '1.005', ch: 'fischkunde',
    stem: {
      de: 'Zu welcher Tiergruppe gehören die Neunaugen?',
      en: 'To which group do lampreys belong?',
      fa: 'ماهی چراغ‌نُه‌چشمی به کدام گروه تعلق دارد؟',
      ar: 'إلى أي مجموعة تنتمي أسماك الجلكي؟',
      ru: 'К какой группе относятся миноги?'
    },
    options: [
      { de: 'zu den Rundmäulern', en: 'cyclostomes', fa: 'دهان‌گردان', ar: 'مستديرات الفم', ru: 'круглоротые' },
      { de: 'zu den Knorpelfischen', en: 'cartilaginous fish', fa: 'ماهیان غضروفی', ar: 'الأسماك الغضروفية', ru: 'хрящевые' },
      { de: 'zu den Knochenfischen', en: 'bony fish', fa: 'ماهیان استخوانی', ar: 'العظميات', ru: 'костные' },
    ],
    answer: 0,
    cite: '§ 1 AVFiG Bay',
    expl: {
      de: 'Neunaugen sind keine echten Fische, sondern Rundmäuler (Cyclostomata).',
      en: 'Lampreys are not true fish — they are cyclostomes.',
      fa: 'چراغ‌نُه‌چشمی‌ها در واقع ماهی نیستند؛ دهان‌گرد هستند.',
      ar: 'الجلكي ليست أسماكاً حقيقية — بل مستديرات الفم.',
      ru: 'Миноги — не настоящие рыбы, а круглоротые.'
    }
  },
  {
    n: '1.047', ch: 'gewaesserkunde',
    stem: {
      de: 'Was bezeichnet man als "Sprungschicht"?',
      en: 'What is the "thermocline" in a lake?',
      fa: '«لایه دمایی» چیست؟',
      ar: 'ما المقصود بـ «طبقة القفز» الحرارية؟',
      ru: 'Что такое «термоклин» в озере?'
    },
    options: [
      { de: 'die Grenzschicht zwischen Epi- und Hypolimnion', en: 'the boundary between epi- and hypolimnion', fa: 'مرز بین لایه‌های گرم و سرد', ar: 'الحد بين الطبقتين العليا والسفلى', ru: 'граница эпи- и гиполимниона' },
      { de: 'die Oberfläche eines stehenden Gewässers', en: 'the surface of standing water', fa: 'سطح آب راکد', ar: 'سطح الماء الراكد', ru: 'поверхность стоячей воды' },
      { de: 'der Übergang zwischen Fluss und See', en: 'river-to-lake transition', fa: 'محل اتصال رود و دریاچه', ar: 'منطقة التقاء النهر بالبحيرة', ru: 'переход реки в озеро' },
    ],
    answer: 0,
    cite: '§ 12 AVFiG Bay',
    expl: {
      de: 'Die Sprungschicht (Thermokline) trennt die warme, sauerstoffreiche Deckschicht (Epilimnion) vom kühlen, sauerstoffarmen Tiefenwasser (Hypolimnion).',
      en: 'The thermocline separates the warm oxygen-rich surface layer (epilimnion) from the cold deep layer (hypolimnion).',
      fa: 'ترموکلین، لایهٔ گرم پر اکسیژن سطحی (اپی‌لیمنیون) را از لایهٔ سرد عمقی (هیپولیمنیون) جدا می‌کند.',
      ar: 'تفصل طبقة القفز الطبقة السطحية الدافئة الغنية بالأكسجين عن الطبقة العميقة الباردة.',
      ru: 'Термоклин разделяет тёплый насыщенный кислородом эпилимнион и холодный гиполимнион.'
    }
  },
  {
    n: '2.013', ch: 'gewaesserkunde',
    stem: {
      de: 'Welche Uferzone ist am artenreichsten?',
      en: 'Which shoreline zone is most species-rich?',
      fa: 'کدام ناحیه ساحلی از نظر گونه‌ای غنی‌ترین است؟',
      ar: 'أي من مناطق الشاطئ الأغنى بالأنواع؟',
      ru: 'Какая прибрежная зона наиболее богата видами?'
    },
    options: [
      { de: 'Schilfzone', en: 'reed zone', fa: 'نیزار', ar: 'منطقة القصب', ru: 'камышовая зона' },
      { de: 'Freiwasser', en: 'open water', fa: 'آب آزاد', ar: 'المياه المفتوحة', ru: 'открытая вода' },
      { de: 'Tiefenzone', en: 'deep zone', fa: 'ناحیه عمیق', ar: 'المنطقة العميقة', ru: 'глубинная зона' },
    ],
    answer: 0,
    cite: '§ 12 AVFiG Bay',
    expl: {
      de: 'Die Schilfzone bietet den meisten Arten Laich-, Schutz- und Nahrungsraum.',
      en: 'Reed beds provide spawning, shelter and feeding habitat for most species.',
      fa: 'نیزار برای تخم‌ریزی، پناه و تغذیه بیشتر گونه‌ها بهترین است.',
      ar: 'منطقة القصب توفر مواقع التبييض والمأوى والغذاء لمعظم الأنواع.',
      ru: 'Камышовые заросли — место нереста, укрытия и кормёжки большинства видов.'
    }
  },
  {
    n: '3.021', ch: 'geraete',
    stem: {
      de: 'Welche Hakengröße ist bei der Stippfischerei üblich?',
      en: 'Which hook size is common for pole fishing?',
      fa: 'چه اندازه قلابی برای ماهی‌گیری با چوب استیپ معمول است؟',
      ar: 'ما مقاس الخُطّاف الشائع في الصيد بالعصا؟',
      ru: 'Какой размер крючка обычен для поплавочной удочки?'
    },
    options: [
      { de: 'Hakengröße 14 – 22', en: 'sizes 14 – 22', fa: 'اندازه ۱۴ تا ۲۲', ar: 'من ١٤ إلى ٢٢', ru: 'размеры 14 – 22' },
      { de: 'Hakengröße 4 – 1/0', en: 'sizes 4 – 1/0', fa: 'اندازه ۴ تا ۱/۰', ar: 'من ٤ إلى ١/٠', ru: 'размеры 4 – 1/0' },
      { de: 'Hakengröße 6/0 – 10/0', en: 'sizes 6/0 – 10/0', fa: 'اندازه ۶/۰ تا ۱۰/۰', ar: 'من ٦/٠ إلى ١٠/٠', ru: 'размеры 6/0 – 10/0' },
    ],
    answer: 0,
    cite: '§ 18 AVFiG Bay',
    expl: {
      de: 'Für Stippangelei auf kleine Friedfische werden kleine Haken (14–22) verwendet.',
      en: 'Pole fishing for small coarse fish uses small hooks sized 14–22.',
      fa: 'برای ماهی‌گیری استیپ از ماهیان کوچک، قلاب‌های ریز (۱۴ تا ۲۲) استفاده می‌شود.',
      ar: 'يُستخدم خُطّاف صغير (١٤-٢٢) لصيد الأسماك السلمية الصغيرة.',
      ru: 'Для мелкой мирной рыбы ставят мелкие крючки 14–22.'
    }
  },
  {
    n: '4.102', ch: 'rechtskunde',
    stem: {
      de: 'Wer darf einen Fischereischein ausstellen?',
      en: 'Who may issue a fishing licence in Bavaria?',
      fa: 'چه کسی اجازه صدور پروانه ماهی‌گیری را دارد؟',
      ar: 'من يحق له إصدار رخصة الصيد؟',
      ru: 'Кто имеет право выдавать рыболовный билет?'
    },
    options: [
      { de: 'jede Gemeinde', en: 'any municipality', fa: 'هر شهرداری', ar: 'أي بلدية', ru: 'любой муниципалитет' },
      { de: 'das Landratsamt oder die kreisfreie Stadt', en: 'the district office / urban district', fa: 'ادارهٔ شهرستان یا شهرداری مستقل', ar: 'مكتب المحافظة أو المدينة المستقلة', ru: 'окружное управление / городской округ' },
      { de: 'der zuständige Fischereiverein', en: 'the local angling club', fa: 'انجمن ماهی‌گیری محلی', ar: 'نادي الصيد المحلي', ru: 'местный рыболовный клуб' },
    ],
    answer: 1,
    cite: '§ 24 BayFiG',
    expl: {
      de: 'Die Ausstellung ist Aufgabe der unteren Fischereibehörde — Landratsamt oder kreisfreie Stadt.',
      en: 'The lower fisheries authority (district office) issues licences.',
      fa: 'صدور پروانه با ادارهٔ شیلات (شهرستان) است.',
      ar: 'الإصدار من اختصاص هيئة الصيد المحلية (المحافظة).',
      ru: 'Выдаёт низшая рыболовная инспекция — окружное управление.'
    }
  },
  {
    n: '4.118', ch: 'rechtskunde',
    stem: {
      de: 'Welche Schonzeit gilt für den Hecht in Bayern?',
      en: 'What is the closed season for pike in Bavaria?',
      fa: 'فصل حفاظت اردک‌ماهی در باواریا چه زمانی است؟',
      ar: 'ما هو موسم منع صيد الكراكي في بافاريا؟',
      ru: 'Какой запретный период на щуку в Баварии?'
    },
    options: [
      { de: '15. Februar bis 30. April', en: '15 Feb – 30 Apr', fa: '۱۵ فوریه تا ۳۰ آوریل', ar: '١٥ فبراير إلى ٣٠ أبريل', ru: '15 февраля – 30 апреля' },
      { de: '01. März bis 30. Mai', en: '1 Mar – 30 May', fa: '۱ مارس تا ۳۰ مه', ar: '١ مارس إلى ٣٠ مايو', ru: '1 марта – 30 мая' },
      { de: 'ganzjährig geschont', en: 'year-round protected', fa: 'تمام‌سال حفاظت‌شده', ar: 'محمي طوال السنة', ru: 'круглогодично' },
    ],
    answer: 0,
    cite: '§ 11 Abs. 2 AVFiG',
    expl: {
      de: 'In Bayern gilt für den Hecht eine Schonzeit vom 15. Februar bis einschließlich 30. April. In diesem Zeitraum darf er nicht gezielt beangelt werden.',
      en: 'Pike are protected from 15 Feb to 30 Apr inclusive; targeted angling is prohibited in that window.',
      fa: 'فصل حفاظت اردک‌ماهی از ۱۵ فوریه تا ۳۰ آوریل است؛ در این بازه نباید هدفمند صید شود.',
      ar: 'يُمنع صيد الكراكي في الفترة من ١٥ فبراير حتى ٣٠ أبريل.',
      ru: 'Щука под охраной с 15 февраля по 30 апреля.'
    }
  },
  {
    n: '5.033', ch: 'naturschutz',
    stem: {
      de: 'Welche Pflanze steht in Bayern unter Schutz?',
      en: 'Which plant is protected in Bavaria?',
      fa: 'کدام گیاه در باواریا تحت حفاظت قرار دارد؟',
      ar: 'أي النباتات محمية في بافاريا؟',
      ru: 'Какое растение охраняется в Баварии?'
    },
    options: [
      { de: 'Seerose (Nymphaea alba)', en: 'white water-lily', fa: 'نیلوفر آبی', ar: 'زنبق الماء الأبيض', ru: 'кувшинка белая' },
      { de: 'Brennnessel', en: 'stinging nettle', fa: 'گزنه', ar: 'القريص', ru: 'крапива' },
      { de: 'Löwenzahn', en: 'dandelion', fa: 'قاصدک', ar: 'الهندباء', ru: 'одуванчик' },
    ],
    answer: 0,
    cite: '§ 41 BNatSchG',
    expl: {
      de: 'Die Weiße Seerose steht nach Bundesnaturschutzgesetz unter besonderem Schutz.',
      en: 'White water-lily is protected under the Federal Nature Conservation Act.',
      fa: 'نیلوفر سفید طبق قانون فدرال حفاظت از طبیعت محافظت می‌شود.',
      ar: 'زنبق الماء الأبيض محمي بموجب قانون حماية الطبيعة الاتحادي.',
      ru: 'Кувшинка белая охраняется федеральным законом о природе.'
    }
  },
  {
    n: '5.061', ch: 'naturschutz',
    stem: {
      de: 'Zu welcher Jahreszeit laichen die meisten Karpfenartigen?',
      en: 'When do most cyprinids spawn?',
      fa: 'بیشتر کپورماهیان در کدام فصل تخم‌ریزی می‌کنند؟',
      ar: 'متى تضع معظم الشبوطيات بيضها؟',
      ru: 'Когда нерестится большинство карповых?'
    },
    options: [
      { de: 'im Frühjahr und Frühsommer', en: 'spring and early summer', fa: 'بهار و اوایل تابستان', ar: 'الربيع وأوائل الصيف', ru: 'весной и в начале лета' },
      { de: 'im Herbst', en: 'autumn', fa: 'پاییز', ar: 'الخريف', ru: 'осенью' },
      { de: 'im Winter', en: 'winter', fa: 'زمستان', ar: 'الشتاء', ru: 'зимой' },
    ],
    answer: 0,
    cite: '§ 11 AVFiG',
    expl: {
      de: 'Die meisten heimischen Cypriniden laichen bei Wassertemperaturen ab 15 °C im Frühjahr und Frühsommer.',
      en: 'Most native cyprinids spawn in spring and early summer once water reaches ~15 °C.',
      fa: 'بیشتر کپورماهیان بومی در بهار و اوایل تابستان تخم‌ریزی می‌کنند.',
      ar: 'تضع معظم الشبوطيات بيضها في الربيع وأوائل الصيف.',
      ru: 'Большинство карповых нерестится весной и в начале лета.'
    }
  },
];

// pretend there are 1052; we display mostly these 12 and synthesise placeholders
const TOTAL_QUESTIONS = 1052;

// UI strings (partial — scene-specific strings live inline in components)
const STRINGS = {
  de: {
    nav: { home: 'Start', practice: 'Üben', catalog: 'Katalog', exam: 'Prüfung', chat: 'Assistent', admin: 'Admin' },
    logout: 'Abmelden',
    search: 'Nummer oder Stichwort suchen (z. B. Schonzeit, 1.047)',
    question: 'Frage', of: 'von',
    bookmark: 'Für Prüfung merken', bookmarked: 'Gemerkt',
    prev: 'Vorherige', next: 'Nächste',
    chapter: 'Kapitel', cite: 'Rechtsgrundlage',
    explanation: 'Erklärung',
    correct: 'Richtig', incorrect: 'Falsch',
    check: 'Antwort prüfen', nextQ: 'Nächste Frage',
  },
  en: {
    nav: { home: 'Home', practice: 'Practice', catalog: 'Catalog', exam: 'Exam', chat: 'Assistant', admin: 'Admin' },
    logout: 'Sign out',
    search: 'Search by number or keyword (e.g. closed season, 1.047)',
    question: 'Question', of: 'of',
    bookmark: 'Bookmark for exam', bookmarked: 'Bookmarked',
    prev: 'Previous', next: 'Next',
    chapter: 'Chapter', cite: 'Legal basis',
    explanation: 'Explanation',
    correct: 'Correct', incorrect: 'Incorrect',
    check: 'Check answer', nextQ: 'Next question',
  },
  fa: {
    nav: { home: 'خانه', practice: 'تمرین', catalog: 'کاتالوگ', exam: 'آزمون', chat: 'دستیار', admin: 'مدیریت' },
    logout: 'خروج',
    search: 'جست‌وجو با شماره یا کلیدواژه (مثلاً فصل حفاظت، ۱٫۰۴۷)',
    question: 'پرسش', of: 'از',
    bookmark: 'علامت‌گذاری برای آزمون', bookmarked: 'علامت‌گذاری شد',
    prev: 'قبلی', next: 'بعدی',
    chapter: 'فصل', cite: 'مبنای قانونی',
    explanation: 'توضیح',
    correct: 'درست', incorrect: 'نادرست',
    check: 'بررسی پاسخ', nextQ: 'پرسش بعدی',
  },
  ar: {
    nav: { home: 'الرئيسية', practice: 'تدريب', catalog: 'الفهرس', exam: 'الامتحان', chat: 'المساعد', admin: 'إدارة' },
    logout: 'تسجيل الخروج',
    search: 'ابحث برقم أو كلمة (مثلاً موسم الحماية، ١٫٠٤٧)',
    question: 'سؤال', of: 'من',
    bookmark: 'احفظ للامتحان', bookmarked: 'محفوظ',
    prev: 'السابق', next: 'التالي',
    chapter: 'فصل', cite: 'المرجع القانوني',
    explanation: 'الشرح',
    correct: 'صحيح', incorrect: 'خطأ',
    check: 'تحقق من الإجابة', nextQ: 'السؤال التالي',
  },
  ru: {
    nav: { home: 'Начало', practice: 'Практика', catalog: 'Каталог', exam: 'Экзамен', chat: 'Ассистент', admin: 'Админ' },
    logout: 'Выйти',
    search: 'Поиск по номеру или слову (напр. запрет, 1.047)',
    question: 'Вопрос', of: 'из',
    bookmark: 'Сохранить для экзамена', bookmarked: 'Сохранено',
    prev: 'Назад', next: 'Далее',
    chapter: 'Глава', cite: 'Правовая основа',
    explanation: 'Пояснение',
    correct: 'Верно', incorrect: 'Неверно',
    check: 'Проверить', nextQ: 'Следующий вопрос',
  },
};

// Locale-aware number formatting
const formatNum = (n, locale) => {
  const map = { de: 'de-DE', en: 'en-US', fa: 'fa-IR', ar: 'ar-EG', ru: 'ru-RU' };
  try { return new Intl.NumberFormat(map[locale] || 'de-DE').format(n); }
  catch { return String(n); }
};

// Catalog number: render digits in native numerals but keep the dot
const formatCat = (s, locale) => {
  const map = { de: 'de-DE', en: 'en-US', fa: 'fa-IR', ar: 'ar-EG', ru: 'ru-RU' };
  try {
    return s.split('').map(ch => /\d/.test(ch)
      ? new Intl.NumberFormat(map[locale] || 'de-DE').format(+ch)
      : ch
    ).join('');
  } catch { return s; }
};

const isRTL = (l) => l === 'fa' || l === 'ar';

Object.assign(window, { CHAPTERS, QUESTIONS, TOTAL_QUESTIONS, STRINGS, formatNum, formatCat, isRTL });
