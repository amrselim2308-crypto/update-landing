export type LiteraryTradition = "arabic" | "world";

export interface LiteraryAuthor {
  id: string;
  tradition: LiteraryTradition;
  nameAr: string;
  nameEn: string;
  focusAr: string;
  focusEn: string;
  works: string[];
}

export const LITERARY_AUTHORS: LiteraryAuthor[] = [
  { id:"ghazali", tradition:"arabic", nameAr:"الإمام أبو حامد الغزالي", nameEn:"Abu Hamid Al-Ghazali", focusAr:"الفكر الإسلامي والفلسفة والتزكية", focusEn:"Islamic thought, philosophy and ethics", works:["إحياء علوم الدين (أرباع العبادات والعادات والمهلكات والمنجيات)","المنقذ من الضلال","تهافت الفلاسفة ومعيار العلم","مشكاة الأنوار","أيها الولد وبداية الهداية"] },
  { id:"aqqad", tradition:"arabic", nameAr:"عباس محمود العقاد", nameEn:"Abbas Mahmoud Al-Aqqad", focusAr:"الأدب والفكر والسير والتحليل النفسي", focusEn:"Literature, thought and biographies", works:["سلسلة العبقريات","التفكير فريضة إسلامية","الله: نشأة العقيدة الإلهية","سارة","أنا"] },
  { id:"mahfouz", tradition:"arabic", nameAr:"نجيب محفوظ", nameEn:"Naguib Mahfouz", focusAr:"الرواية والواقعية المصرية والفلسفة", focusEn:"Egyptian realism and philosophical fiction", works:["الثلاثية","ملحمة الحرافيش","اللص والكلاب","أولاد حارتنا","زقاق المدق وميرامار"] },
  { id:"taha_hussein", tradition:"arabic", nameAr:"د. طه حسين", nameEn:"Taha Hussein", focusAr:"الأدب والنقد والفكر والتنوير", focusEn:"Literature, criticism and intellectual history", works:["الأيام","في الأدب الجاهلي وحديث الأربعاء","مستقبل الثقافة في مصر","دعاء الكروان وشجرة البؤس"] },
  { id:"tawfik", tradition:"arabic", nameAr:"د. أحمد خالد توفيق", nameEn:"Dr. Ahmed Khaled Tawfik", focusAr:"أدب الخيال والرعب والواقع الاجتماعي", focusEn:"Speculative fiction, horror and social commentary", works:["يوتوبيا","ما وراء الطبيعة","في ممر الفئران","مثل إيكاروس وشآبيب"] },
  { id:"hakim", tradition:"arabic", nameAr:"توفيق الحكيم", nameEn:"Tawfiq Al-Hakim", focusAr:"المسرح والرواية والفكر", focusEn:"Drama, fiction and ideas", works:["أهل الكهف","عودة الروح وعصفور من الشرق","يوميات نائب في الأرياف"] },
  { id:"mustafa_mahmoud", tradition:"arabic", nameAr:"د. مصطفى محمود", nameEn:"Dr. Mustafa Mahmoud", focusAr:"الفكر والفلسفة والعلوم والإنسان", focusEn:"Philosophy, science and humanity", works:["رحلتي من الشك إلى الإيمان","حوار مع صديقي الملحد","لغز الموت والعنكبوت"] },
  { id:"ibn_khaldun", tradition:"arabic", nameAr:"عبد الرحمن بن خلدون", nameEn:"Ibn Khaldun", focusAr:"التاريخ والعمران والاجتماع", focusEn:"History, civilization and sociology", works:["المقدمة","التعريف بابن خلدون ورحلته غرباً وشرقاً"] },
  { id:"gibran", tradition:"arabic", nameAr:"جبران خليل جبران", nameEn:"Kahlil Gibran", focusAr:"الأدب الوجداني والفلسفي", focusEn:"Poetic and philosophical literature", works:["النبي","الأجنحة المتكسرة والأرواح المتمردة"] },
  { id:"shakespeare", tradition:"world", nameAr:"ويليام شكسبير", nameEn:"William Shakespeare", focusAr:"المسرح والتراجيديا والكوميديا", focusEn:"Drama, tragedy and comedy", works:["هاملت","ماكبث","عطيل","الملك لير","تاجر البندقية"] },
  { id:"dostoevsky", tradition:"world", nameAr:"فيودور دوستويفسكي", nameEn:"Fyodor Dostoevsky", focusAr:"الرواية النفسية والأسئلة الأخلاقية", focusEn:"Psychological fiction and moral questions", works:["الجريمة والعقاب","الإخوة كارامازوف","الأبله ورسائل من تحت الأرض"] },
  { id:"tolstoy", tradition:"world", nameAr:"ليف تولستوي", nameEn:"Leo Tolstoy", focusAr:"الرواية الواقعية والفلسفة الأخلاقية", focusEn:"Realist fiction and moral philosophy", works:["الحرب والسلام","آنا كارنينا","موت إيفان إيليتش وما الذي يحيا به الناس"] },
  { id:"hugo", tradition:"world", nameAr:"فيكتور هوجو", nameEn:"Victor Hugo", focusAr:"الرواية الإنسانية والاجتماعية", focusEn:"Humanist and social fiction", works:["البؤساء","أحدب نوتردام","آخر يوم في حياة محكوم عليه بالإعدام"] },
  { id:"dickens", tradition:"world", nameAr:"تشارلز ديكنز", nameEn:"Charles Dickens", focusAr:"الرواية الاجتماعية والنقد الإنساني", focusEn:"Social fiction and humanist critique", works:["قصة مدينتين","آمال عظيمة","أوليفر تويست وترنيمة عيد الميلاد"] },
  { id:"orwell", tradition:"world", nameAr:"جورج أورويل", nameEn:"George Orwell", focusAr:"السلطة والحرية والنقد السياسي", focusEn:"Power, freedom and political critique", works:["1984: الأخ الكبير","مزرعة الحيوان"] },
  { id:"hemingway", tradition:"world", nameAr:"إرنست همنغواي", nameEn:"Ernest Hemingway", focusAr:"الإنسان والكرامة والصراع مع الواقع", focusEn:"Human dignity and the struggle with reality", works:["الشيخ والبحر"] },
  { id:"cervantes", tradition:"world", nameAr:"ميغيل دي ثيربانتس", nameEn:"Miguel de Cervantes", focusAr:"السخرية والخيال الروائي", focusEn:"Satire and the modern novel", works:["دون كيخوته دي لا مانتشا"] },
  { id:"kafka", tradition:"world", nameAr:"فرانز كافكا", nameEn:"Franz Kafka", focusAr:"الاغتراب والعبث والقلق الوجودي", focusEn:"Alienation, absurdity and existential anxiety", works:["المسخ (التحوّل)","المحاكمة"] },
  { id:"marquez", tradition:"world", nameAr:"غابرييل غارسيا ماركيز", nameEn:"Gabriel García Márquez", focusAr:"الواقعية السحرية والذاكرة والتاريخ", focusEn:"Magical realism, memory and history", works:["مئة عام من العزلة","ليس لدى الكولونيل من يكاتبه والحب في زمن الكوليرا"] },
  { id:"austen", tradition:"world", nameAr:"جين أوستن", nameEn:"Jane Austen", focusAr:"الرواية الاجتماعية والسخرية", focusEn:"Social fiction and satire", works:["كبرياء وتحامل","العقل والعاطفة وإيما"] },
];

export const LITERARY_READING_TRACKS = [
  { id:"track-thought", titleAr:"مسار الفكر وبناء العقل النقدي", titleEn:"Thought and Critical Reasoning", subtitleAr:"من شك الغزالي المنهجي إلى سنن العمران عند ابن خلدون وتحليل العقاد وبساطة مصطفى محمود.", subtitleEn:"From Al-Ghazali’s disciplined inquiry to Ibn Khaldun’s theory of civilization, Al-Aqqad’s analysis and Mustafa Mahmoud’s accessible reflections.", authorIds:["ghazali","ibn_khaldun","aqqad","mustafa_mahmoud"], sessions:4 },
  { id:"track-arabic-novel", titleAr:"مسار عمالقة السرد والأدب العربي", titleEn:"Masters of Arabic Literature", subtitleAr:"من الحارة المصرية عند نجيب محفوظ وأيام طه حسين إلى مسرح الحكيم ووجدان جبران وأحمد خالد توفيق.", subtitleEn:"From Naguib Mahfouz’s Cairo to Taha Hussein’s memoirs, Tawfiq al-Hakim’s theatre, Gibran’s lyrical writing and Ahmed Khaled Tawfik’s fiction.", authorIds:["mahfouz","taha_hussein","hakim","gibran","tawfik"], sessions:5 },
  { id:"track-world-drama", titleAr:"مسار المسرح والملاحم العالمية الكبرى", titleEn:"World Drama and Epic Fiction", subtitleAr:"تراجيديا شكسبير وأعماق دوستويفسكي وتولستوي وإنسانية هوجو وديكنز.", subtitleEn:"Shakespearean tragedy alongside the psychological depth of Dostoevsky and Tolstoy and the humanist novels of Hugo and Dickens.", authorIds:["shakespeare","dostoevsky","tolstoy","hugo","dickens"], sessions:5 },
  { id:"track-modern-classics", titleAr:"مسار الرواية الحديثة ونقد العصر", titleEn:"Modern Fiction and Social Critique", subtitleAr:"لغة السلطة عند أورويل وهمنغواي، ومتاهات كافكا وثيربانتس، وماكوندو ماركيز، وسخرية أوستن.", subtitleEn:"Orwell’s language of power, Hemingway’s spare humanism, Kafka’s labyrinths, Cervantes’ satire, Márquez’s Macondo and Austen’s social wit.", authorIds:["orwell","hemingway","kafka","cervantes","marquez","austen"], sessions:4 },
] as const;

export const LITERARY_LIBRARY_STATS = {
  authorProfiles: LITERARY_AUTHORS.length,
  arabicProfiles: LITERARY_AUTHORS.filter((author) => author.tradition === "arabic").length,
  worldProfiles: LITERARY_AUTHORS.filter((author) => author.tradition === "world").length,
  works: LITERARY_AUTHORS.reduce((sum, author) => sum + author.works.length, 0),
  readingTracks: LITERARY_READING_TRACKS.length,
};


/**
 * Verified digital reading links for selected works.
 * These links open the hosting institution/site; MIHWAR does not mirror
 * third-party editions or claim ownership of their files.
 */
export interface LiteraryWorkSource {
  url: string;
  sourceNameAr: string;
  sourceNameEn: string;
  noteAr?: string;
  noteEn?: string;
}

export const LITERARY_WORK_SOURCES: Record<string, LiteraryWorkSource[]> = {
  "ghazali:0": [
    { url: "https://www.ghazali.org/ihya/", sourceNameAr: "فهرس نصوص وطبعات إحياء علوم الدين — الغزالي", sourceNameEn: "Ihya Ulum al-Din texts and editions catalogue — Al-Ghazali", noteAr: "فهرس عام للعمل وأجزائه، وليس رابطًا مباشرًا لربع بعينه؛ اختر الجزء المطلوب داخل المصدر.", noteEn: "General catalogue for the work and its parts, not a direct link to one quarter; select the required part on the source site." },
    { url: "https://drsaeedfoudah.com/references/ghazali", sourceNameAr: "مكتبة نصوص الغزالي — 26 عملًا رقميًا", sourceNameEn: "Al-Ghazali text collection — 26 digital works", noteAr: "تنبيه المصدر: يذكر الموقع أن نسبة النصوص لم تُراجع استقلاليًا؛ راجع الطبعة المحققة قبل الاستشهاد الأكاديمي.", noteEn: "Source note: the site states that attributions have not been independently authenticated; check a critical edition before academic citation." },
  ],
  "ghazali:1": [
    { url: "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%B0_%D9%85%D9%86_%D8%A7%D9%84%D8%B6%D9%84%D8%A7%D9%84", sourceNameAr: "ويكي مصدر — نص الكتاب", sourceNameEn: "Wikisource — full text" },
    { url: "https://drsaeedfoudah.com/references/ghazali", sourceNameAr: "مكتبة نصوص الغزالي — 26 عملًا رقميًا", sourceNameEn: "Al-Ghazali text collection — 26 digital works" },
  ],
  "ghazali:2": [
    { url: "https://ar.wikisource.org/wiki/%D9%85%D8%A4%D9%84%D9%81:%D8%A3%D8%A8%D9%88_%D8%AD%D8%A7%D9%85%D8%AF_%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A", sourceNameAr: "فهرس مؤلفات الغزالي — ويكي مصدر", sourceNameEn: "Al-Ghazali works catalogue — Wikisource" },
  ],
  "ghazali:3": [
    { url: "https://ar.wikisource.org/wiki/%D9%85%D8%B4%D9%83%D8%A7%D8%A9_%D8%A7%D9%84%D8%A3%D9%86%D9%88%D8%A7%D8%B1_%28%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A%29", sourceNameAr: "ويكي مصدر — نص مشكاة الأنوار", sourceNameEn: "Wikisource — Mishkat al-Anwar full text" },
    { url: "https://drsaeedfoudah.com/references/ghazali", sourceNameAr: "مكتبة نصوص الغزالي — 26 عملًا رقميًا", sourceNameEn: "Al-Ghazali text collection — 26 digital works" },
  ],
  "ghazali:4": [
    { url: "https://ar.wikisource.org/wiki/%D8%A3%D9%8A%D9%87%D8%A7_%D8%A7%D9%84%D9%88%D9%84%D8%AF", sourceNameAr: "أيها الولد — ويكي مصدر", sourceNameEn: "Ayyuha al-Walad — Wikisource" },
    { url: "https://ar.wikisource.org/wiki/%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9_%D8%A7%D9%84%D9%87%D8%AF%D8%A7%D9%8A%D8%A9", sourceNameAr: "بداية الهداية — ويكي مصدر", sourceNameEn: "Beginning of Guidance — Wikisource" },
    { url: "https://drsaeedfoudah.com/references/ghazali", sourceNameAr: "مكتبة نصوص الغزالي — 26 عملًا رقميًا", sourceNameEn: "Al-Ghazali text collection — 26 digital works" },
  ],
  "taha_hussein:0": [
    { url: "https://sites.dlib.nyu.edu/viewer/books/aub_aco000170/display?lang=ar", sourceNameAr: "الأيام — المكتبة الرقمية للجامعة الأمريكية ببيروت", sourceNameEn: "Al-Ayyam — American University of Beirut Digital Library" },
  ],
  "taha_hussein:1": [
    { url: "https://downloads.hindawi.org/books/59309248.pdf", sourceNameAr: "في الأدب الجاهلي — هنداوي PDF", sourceNameEn: "Pre-Islamic Literature — Hindawi PDF" },
    { url: "https://downloads.hindawi.org/books/20958591.pdf", sourceNameAr: "حديث الأربعاء — هنداوي PDF", sourceNameEn: "Hadith al-Arbi'a — Hindawi PDF" },
  ],
  "taha_hussein:2": [
    { url: "https://downloads.hindawi.org/books/91860682.pdf", sourceNameAr: "مستقبل الثقافة في مصر — هنداوي PDF", sourceNameEn: "The Future of Culture in Egypt — Hindawi PDF" },
  ],
  "ibn_khaldun:0": [
    { url: "https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86", sourceNameAr: "مقدمة ابن خلدون — ويكي مصدر", sourceNameEn: "The Muqaddimah — Wikisource" },
  ],
  "hakim:1": [
    { url: "https://downloads.hindawi.org/books/31425393.pdf", sourceNameAr: "عودة الروح — مؤسسة هنداوي PDF", sourceNameEn: "Return of the Spirit — Hindawi PDF", noteAr: "نسخة رقمية من مؤسسة هنداوي؛ افتحها للقراءة على موقع المصدر.", noteEn: "Digital edition from Hindawi; opens on the source site." },
  ],
  "gibran:0": [
    { url: "https://www.gutenberg.org/ebooks/58585", sourceNameAr: "النبي — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Prophet — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة هنا باللغة الإنجليزية؛ يفتح المصدر الخارجي ولا تستضيف مِحور النص.", noteEn: "English edition; opens the external source and is not hosted by MIHWAR." },
  ],
  "gibran:1": [
    { url: "https://downloads.hindawi.org/books/46094724.pdf", sourceNameAr: "الأجنحة المتكسرة — مؤسسة هنداوي PDF", sourceNameEn: "The Broken Wings — Hindawi PDF" },
    { url: "https://downloads.hindawi.org/books/91827302.pdf", sourceNameAr: "الأرواح المتمردة — مؤسسة هنداوي PDF", sourceNameEn: "The Rebellious Spirits — Hindawi PDF" },
  ],
  "shakespeare:0": [
    { url: "https://www.gutenberg.org/ebooks/1524", sourceNameAr: "هاملت — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Hamlet — Project Gutenberg (English edition)", noteAr: "طبعة باللغة الإنجليزية من Project Gutenberg؛ راجع إشعار الحقوق حسب بلدك.", noteEn: "English edition from Project Gutenberg; check the rights notice for your country." },
  ],
  "shakespeare:1": [
    { url: "https://www.gutenberg.org/ebooks/1533", sourceNameAr: "ماكبث — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Macbeth — Project Gutenberg (English edition)", noteAr: "طبعة باللغة الإنجليزية من Project Gutenberg؛ راجع إشعار الحقوق حسب بلدك.", noteEn: "English edition from Project Gutenberg; check the rights notice for your country." },
  ],
  "shakespeare:2": [
    { url: "https://www.gutenberg.org/ebooks/1531", sourceNameAr: "عطيل — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Othello — Project Gutenberg (English edition)", noteAr: "طبعة باللغة الإنجليزية من Project Gutenberg؛ راجع إشعار الحقوق حسب بلدك.", noteEn: "English edition from Project Gutenberg; check the rights notice for your country." },
  ],
  "shakespeare:3": [
    { url: "https://www.gutenberg.org/ebooks/1532", sourceNameAr: "الملك لير — Project Gutenberg (بالإنجليزية)", sourceNameEn: "King Lear — Project Gutenberg (English edition)", noteAr: "طبعة باللغة الإنجليزية من Project Gutenberg؛ راجع إشعار الحقوق حسب بلدك.", noteEn: "English edition from Project Gutenberg; check the rights notice for your country." },
  ],
  "shakespeare:4": [
    { url: "https://www.gutenberg.org/ebooks/1515", sourceNameAr: "تاجر البندقية — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Merchant of Venice — Project Gutenberg (English edition)", noteAr: "طبعة باللغة الإنجليزية من Project Gutenberg؛ راجع إشعار الحقوق حسب بلدك.", noteEn: "English edition from Project Gutenberg; check the rights notice for your country." },
  ],
  "dostoevsky:0": [
    { url: "https://www.gutenberg.org/ebooks/2554", sourceNameAr: "الجريمة والعقاب — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Crime and Punishment — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "dostoevsky:1": [
    { url: "https://www.gutenberg.org/ebooks/28054", sourceNameAr: "الإخوة كارامازوف — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Brothers Karamazov — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "dostoevsky:2": [
    { url: "https://www.gutenberg.org/ebooks/2638", sourceNameAr: "الأبله — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Idiot — Project Gutenberg (English edition)", noteAr: "ترجمة إنجليزية؛ راجع إشعار الحقوق بحسب بلدك.", noteEn: "English translation; check the rights notice for your country." },
    { url: "https://www.gutenberg.org/ebooks/600", sourceNameAr: "رسائل من تحت الأرض — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Notes from the Underground — Project Gutenberg (English edition)", noteAr: "ترجمة إنجليزية؛ راجع إشعار الحقوق بحسب بلدك.", noteEn: "English translation; check the rights notice for your country." },
  ],
  "tolstoy:0": [
    { url: "https://www.gutenberg.org/ebooks/2600", sourceNameAr: "الحرب والسلام — Project Gutenberg (بالإنجليزية)", sourceNameEn: "War and Peace — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "tolstoy:1": [
    { url: "https://www.gutenberg.org/ebooks/1399", sourceNameAr: "آنا كارينينا — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Anna Karenina — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "tolstoy:2": [
    { url: "https://www.gutenberg.org/ebooks/79990", sourceNameAr: "موت إيفان إيليتش وقصص أخرى — Project Gutenberg", sourceNameEn: "The Death of Ivan Ilyitch and Other Stories — Project Gutenberg", noteAr: "مجموعة باللغة الإنجليزية تضم موت إيفان إيليتش؛ ليست رابطًا مباشرًا لكتاب ما الذي يحيا به الناس.", noteEn: "English collection containing The Death of Ivan Ilyitch; not a direct edition of What Men Live By." },
  ],
  "hugo:0": [
    { url: "https://www.gutenberg.org/ebooks/135", sourceNameAr: "البؤساء — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Les Misérables — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "hugo:1": [
    { url: "https://www.gutenberg.org/ebooks/2610", sourceNameAr: "أحدب نوتردام — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Hunchback of Notre Dame — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "hugo:2": [
    { url: "https://www.gutenberg.org/ebooks/author/85", sourceNameAr: "فهرس فيكتور هوجو — Project Gutenberg", sourceNameEn: "Victor Hugo catalogue — Project Gutenberg", noteAr: "فهرس أعمال باللغات المتاحة لدى المصدر؛ تحقق من العنوان واللغة قبل القراءة.", noteEn: "Catalogue of works in the source's available languages; check the title and language before reading." },
  ],
  "dickens:0": [
    { url: "https://www.gutenberg.org/ebooks/98", sourceNameAr: "قصة مدينتين — Project Gutenberg (بالإنجليزية)", sourceNameEn: "A Tale of Two Cities — Project Gutenberg (English edition)", noteAr: "طبعة إنجليزية؛ سجل المصدر يوضح أنها متاحة في الملكية العامة بالولايات المتحدة، ويجب مراجعة قوانين بلدك.", noteEn: "English edition; the source lists it as public domain in the United States. Check your country's laws." },
  ],
  "dickens:1": [
    { url: "https://www.gutenberg.org/ebooks/1400", sourceNameAr: "آمال عظيمة — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Great Expectations — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "dickens:2": [
    { url: "https://www.gutenberg.org/ebooks/730", sourceNameAr: "أوليفر تويست — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Oliver Twist — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
    { url: "https://www.gutenberg.org/ebooks/46", sourceNameAr: "ترنيمة عيد الميلاد — Project Gutenberg (بالإنجليزية)", sourceNameEn: "A Christmas Carol — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "cervantes:0": [
    { url: "https://www.gutenberg.org/ebooks/996", sourceNameAr: "دون كيخوته — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Don Quixote — Project Gutenberg (English edition)", noteAr: "هذه طبعة باللغة الإنجليزية من دون كيخوته؛ يفتح الرابط سجل الكتاب لدى المصدر.", noteEn: "English edition of Don Quixote; the link opens the book record at the source." },
  ],
  "kafka:0": [
    { url: "https://www.gutenberg.org/ebooks/5200", sourceNameAr: "المسخ (التحوّل) — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Metamorphosis — Project Gutenberg (English edition)", noteAr: "طبعة إنجليزية؛ راجع إشعار الحقوق داخل سجل المصدر بحسب بلدك.", noteEn: "English edition; check the source's rights notice for your country." },
  ],
  "kafka:1": [
    { url: "https://www.gutenberg.org/ebooks/7849", sourceNameAr: "المحاكمة — Project Gutenberg (بالإنجليزية)", sourceNameEn: "The Trial — Project Gutenberg (English edition)", noteAr: "طبعة إنجليزية؛ راجع إشعار الحقوق داخل سجل المصدر بحسب بلدك.", noteEn: "English edition; check the source's rights notice for your country." },
  ],
  "austen:0": [
    { url: "https://www.gutenberg.org/ebooks/1342", sourceNameAr: "كبرياء وتحامل — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Pride and Prejudice — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],
  "austen:1": [
    { url: "https://www.gutenberg.org/ebooks/21839", sourceNameAr: "العقل والعاطفة — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Sense and Sensibility — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
    { url: "https://www.gutenberg.org/ebooks/158", sourceNameAr: "إيما — Project Gutenberg (بالإنجليزية)", sourceNameEn: "Emma — Project Gutenberg (English edition)", noteAr: "النسخة المتاحة باللغة الإنجليزية.", noteEn: "English edition." },
  ],

};
