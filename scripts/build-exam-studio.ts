import fs from "node:fs";
import path from "node:path";
import { GRADE3_SUBJECTS } from "../client/src/features/mihwar-suite/data/grade3Data";
import { GRADE4_SUBJECTS } from "../client/src/features/mihwar-suite/data/grade4Data";
import grade3ExamsRaw from "../client/src/features/mihwar-suite/data/grade3Exams.json";
import grade4ExamsRaw from "../client/src/features/mihwar-suite/data/grade4Exams.json";
import preparatoryRaw from "../client/src/features/mihwar-suite/data/preparatory.json";
import {
  ASSESSMENT_EXAMS,
  GRAMMAR_MYSTERIES,
  DIFFERENCE_GAMES,
} from "../client/src/features/mihwar-suite/data/arabicGrade5Data";
import {
  ENGLISH_MOCK_EXAMS,
  ENGLISH_UNITS,
} from "../client/src/features/mihwar-suite/data/englishGrade5Data";
import {
  MATH_MOCK_EXAMS,
  MENTAL_MATH_STRATEGIES,
} from "../client/src/features/mihwar-suite/data/mathGrade5Data";
import {
  ALL_SCIENCE_QUESTIONS,
  SCIENCE_CONCEPTS,
} from "../client/src/features/mihwar-suite/data/scienceGrade5Data";
import {
  ALL_SOCIAL_QUESTIONS,
  SOCIAL_UNITS,
} from "../client/src/features/mihwar-suite/data/socialGrade5Data";
import {
  ALL_ICT_QUESTIONS,
  ICT_AXES,
  PHISHING_INSPECTOR_CASES,
} from "../client/src/features/mihwar-suite/data/ictGrade5Data";

interface QuestionItem {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trap?: string;
  tip?: string;
}

interface FlashcardItem {
  id: string;
  subject: string;
  front: string;
  back: string;
  hint?: string;
}

interface TrapItem {
  id: string;
  subject: string;
  title: string;
  wrongBelief: string;
  truth: string;
  quickCheck: string;
}

interface ConceptItem {
  id: string;
  subject: string;
  title: string;
  summary: string;
  keyPoints: string[];
  fiveSecondKey?: string;
  trap?: string;
}

interface GradePack {
  id: string;
  stage: "primary" | "preparatory";
  stageAr: string;
  titleAr: string;
  shortTitleAr: string;
  subtitleAr: string;
  filePath: string;
  examFocusAr: string;
  defaultMinutes: number;
  subjects: string[];
  concepts: ConceptItem[];
  flashcards: FlashcardItem[];
  traps: TrapItem[];
  questions: QuestionItem[];
}

const OUT_DIR = path.resolve("client/public/exam-studio");

function ensureDir(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanText(val: unknown): string {
  if (typeof val !== "string") return "";
  return val.replace(/\s+/g, " ").trim();
}

function uniqueStrings(arr: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of arr) {
    const c = cleanText(s);
    if (c && !seen.has(c)) {
      seen.add(c);
      out.push(c);
    }
  }
  return out;
}

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\//g, "<\\/").replace(/<!--/g, "<\\!--");
}

function buildGrade3(): GradePack {
  const baseQuestions: QuestionItem[] = (grade3ExamsRaw as any[]).map((q) => ({
    id: q.id,
    subject: cleanText(q.subjectAr),
    question: cleanText(q.question),
    options: (q.options || []).map(cleanText),
    correctIndex: q.correctIndex,
    explanation: cleanText(q.explanation),
  }));

  const extraQuestions: QuestionItem[] = [
    {
      id: "g3-ex-8",
      subject: "اللغة العربية",
      question: "ما جمع كلمة «عالم» وجمع كلمة «مكتبة» على الترتيب؟",
      options: ["علماء · مكتبات", "عالمون · مكاتب", "علوم · مكتوب"],
      correctIndex: 0,
      explanation: "جمع «عالم» (صاحب العلم) علماء، وجمع «مكتبة» مكتبات، بينما «مكاتب» جمع مكتب.",
      trap: "الخلط بين جمع «مكتبة» (مكتبات) وجمع «مكتب» (مكاتب).",
    },
    {
      id: "g3-ex-9",
      subject: "اللغة العربية",
      question: "«لا ترفعْ صوتَكَ في المكتبةِ» — هذا الأسلوب يُسمى:",
      options: ["أسلوب نهي", "أسلوب نفي", "أسلوب تعجب"],
      correctIndex: 0,
      explanation: "«لا» هنا تنهى المخاطب عن فعل شيء (لا + فعل مضارع يبدأ بتاء)، لذا فهو أسلوب نهي.",
      trap: "الخلط بين «لا» الناهية (طلب الامتناع) و«لا» النافية (إخبار عن عدم حدوث الفعل).",
    },
    {
      id: "g3-ex-10",
      subject: "اللغة العربية",
      question: "أي كلمة من الكلمات الآتية بها «لام شمسية»؟",
      options: ["الشمسُ", "القمرُ", "الكتابُ"],
      correctIndex: 0,
      explanation: "في «الشمسُ» تُكتب اللام ولا تُنطق ويكون الحرف بعدها مشددًا (الشين).",
      trap: "الظن أن اللام الشمسية لا تُكتب؛ الصواب أنها تُكتب ولا تُنطق.",
    },
    {
      id: "g3-ex-11",
      subject: "الرياضيات",
      question: "مستطيل طوله 6 سم وعرضه 4 سم — ما محيطه؟",
      options: ["20 سم", "24 سم", "10 سم"],
      correctIndex: 0,
      explanation: "المحيط هو مجموع الأضلاع الأربعة: 6 + 4 + 6 + 4 = 20 سم (أو (6 + 4) × 2).",
      trap: "ضرب الطول × العرض (24) فهذا يعطي المساحة وليس المحيط.",
    },
    {
      id: "g3-ex-12",
      subject: "الرياضيات",
      question: "العدد 3,540 مكتوبًا بالصيغة الممتدة هو:",
      options: ["3,000 + 500 + 40", "300 + 50 + 4", "3,000 + 50 + 400"],
      correctIndex: 0,
      explanation: "3 في الآلاف = 3,000، و5 في المئات = 500، و4 في العشرات = 40، والصفر في الآحاد.",
      trap: "نسيان قيمة الخانة (المكانية) وكتابة الرقم مجردًا.",
    },
    {
      id: "g3-ex-13",
      subject: "الرياضيات",
      question: "قسمنا 24 قلمًا بالتساوي على 6 تلاميذ — نصيب كل تلميذ هو:",
      options: ["4 أقلام", "6 أقلام", "3 أقلام"],
      correctIndex: 0,
      explanation: "لأن 6 × 4 = 24، فناتج 24 ÷ 6 = 4 أقلام لكل تلميذ.",
    },
    {
      id: "g3-ex-14",
      subject: "اللغة الإنجليزية Connect 3",
      question: "Yesterday, I _______ to the park with my family.",
      options: ["went", "go", "going"],
      correctIndex: 0,
      explanation: "كلمة Yesterday تدل على الماضي البسيط، والماضي من go هو went.",
      trap: "استخدام المضارع (go) مع علامة الماضي (yesterday).",
    },
    {
      id: "g3-ex-15",
      subject: "اللغة الإنجليزية Connect 3",
      question: "She _______ reading a short story now.",
      options: ["is", "are", "am"],
      correctIndex: 0,
      explanation: "مع الفاعل المفرد (She) في المضارع المستمر نستخدم (is + verb-ing).",
    },
    {
      id: "g3-ex-16",
      subject: "التربية الدينية والقيم",
      question: "ما أول ركن من أركان الإسلام؟",
      options: ["الشهادتان", "الزكاة", "الحج"],
      correctIndex: 0,
      explanation: "أركان الإسلام خمسة، وأولها شهادة أن لا إله إلا الله وأن محمدًا رسول الله.",
    },
    {
      id: "g3-ex-17",
      subject: "اكتشف والمهارات",
      question: "أي من الآتي يُعد عادة صحية تحافظ على نشاط الجسم في المدرسة؟",
      options: ["تناول فطور متوازن والنوم مبكرًا", "السهر الطويل أمام الشاشات", "شرب المشروبات الغازية بدل الماء"],
      correctIndex: 0,
      explanation: "الفطور المتوازن والنوم الكافي يمدّان الدماغ بالتركيز والطاقة طوال اليوم الدراسي.",
    },
    {
      id: "g3-ex-18",
      subject: "أنشطة التوكاتسو",
      question: "إذا اختلف زميلان في الفصل، ما أفضل خطوة لحل الخلاف؟",
      options: ["الاستماع للطرفين بهدوء والتوصل لحل عادل", "المقاطعة ورفع الصوت", "تجاهل المشكلة دائمًا"],
      correctIndex: 0,
      explanation: "الحوار والاستماع المتبادل أساس التعاون والاحترام داخل الفصل.",
    },
  ];

  const concepts: ConceptItem[] = GRADE3_SUBJECTS.map((sub: any) => ({
    id: `g3-c-${sub.id}`,
    subject: cleanText(sub.titleAr),
    title: cleanText(sub.titleAr),
    summary: cleanText(sub.overviewAr),
    keyPoints: (sub.unitsOutline || [])
      .flatMap((u: any) => [cleanText(u.unitTitleAr), ...(u.topicsAr || []).slice(0, 2).map(cleanText)])
      .filter(Boolean)
      .slice(0, 6),
    fiveSecondKey:
      sub.id.includes("ar")
        ? "اسأل نفسك قبل الإعراب أو التحديد: الكلمة تدل على حدث (فعل) أم اسم يقبل (الـ)؟"
        : sub.id.includes("math")
          ? "المحيط = جمع الأضلاع · المساحة = الطول × العرض."
          : sub.id.includes("en")
            ? "look for time words first: yesterday (past) · now (is/are + ing) · every day (do/does)."
            : "اقرأ الموقف أولًا ثم اختر التصرف الأمانة والتعاون والأكثر فائدة للجميع.",
  }));

  const flashcards: FlashcardItem[] = [
    { id: "g3-f1", subject: "اللغة العربية", front: "كيف تفرّق بين اللام الشمسية واللام القمرية في ثانية؟", back: "القمرية: تُكتب وتُنطق وساكنة (القَمَر). الشمسية: تُكتب ولا تُنطق والحرف بعدها مشدد (الشَّمس)." },
    { id: "g3-f2", subject: "اللغة العربية", front: "ما الفرق بين أسلوب النهي وأسلوب النفي؟", back: "النهي يطلب منك التوقف: «لا تلعبْ بالكرة في الشارع». النفي يخبرك فقط: «لا يلعبُ أحمد في الشارع»." },
    { id: "g3-f3", subject: "اللغة العربية", front: "ما أقسام الفعل الثلاثة؟", back: "ماضٍ (انتهى: كتبَ) · مضارع (يحدث الآن: يكتبُ) · أمر (طلب: اكتبْ)." },
    { id: "g3-f4", subject: "الرياضيات", front: "قانون محيط المستطيل وقانون مساحته؟", back: "المحيط = (الطول + العرض) × 2 بوحدة (سم/م) · المساحة = الطول × العرض بوحدة (سم²/م²)." },
    { id: "g3-f5", subject: "الرياضيات", front: "كيف تستخدم خاصية التوزيع لحساب 4 × 8؟", back: "قسّم 8 إلى (5 + 3)، ثم (4×5) + (4×3) = 20 + 12 = 32." },
    { id: "g3-f6", subject: "اللغة الإنجليزية Connect 3", front: "متى نستخدم am / is / are؟", back: "I → am · He / She / It → is · You / We / They → are." },
    { id: "g3-f7", subject: "اللغة الإنجليزية Connect 3", front: "ما الفرق بين do و does في السؤال؟", back: "Do مع (I, you, we, they) · Does مع (he, she, it)." },
    { id: "g3-f8", subject: "التربية الدينية والقيم", front: "ما أركان الإسلام الخمسة بالترتيب؟", back: "الشهادتان · إقام الصلاة · إيتاء الزكاة · صوم رمضان · حج البيت لمن استطاع إليه سبيلا." },
    { id: "g3-f9", subject: "الرياضيات", front: "ما معنى القيمة المكانية مقابل قيمة الرقم في 3,540؟", back: "القيمة المكانية للرقم 5 هي «مئات»، وقيمته العددية هي «500»." },
    { id: "g3-f10", subject: "أنشطة التوكاتسو", front: "لماذا ندوّر مسؤولية قائد الفصل بين كل التلاميذ؟", back: "لتدريب الجميع على القيادة، تحمل المسؤولية، والعدالة بين الزملاء." },
  ];

  const traps: TrapItem[] = [
    { id: "g3-t1", subject: "اللغة العربية", title: "فخ اللام الشمسية", wrongBelief: "اللام الشمسية لا تُكتب في الكلمة مثل «الشمس».", truth: "اللام الشمسية تُكتب دائمًا، لكنها لا تُنطق والحرف الذي بعدها يحمل شدّة.", quickCheck: "انطق «الشَّمس» و«التُّفاح»: سمعت اللام؟ لأ — لكنها مكتوبة!" },
    { id: "g3-t2", subject: "الرياضيات", title: "فخ المحيط والمساحة", wrongBelief: "محيط المستطيل 6 × 4 = 24.", truth: "الضرب يعطي المساحة (المربعات بالداخل). المحيط هو طول الإطار الخارجي: (6 + 4) × 2 = 20.", quickCheck: "محيط = سور حول الحديقة · مساحة = عشب يغطي الحديقة." },
    { id: "g3-t3", subject: "اللغة الإنجليزية Connect 3", title: "فخ Does مع You", wrongBelief: "How does you feel?", truth: "الفاعل you يأخذ do دائمًا: How do you feel?", quickCheck: "does تحب s في آخرها وتأتي فقط مع he / she / it." },
    { id: "g3-t4", subject: "اللغة العربية", title: "فخ لا الناهية ولا النافية", wrongBelief: "أي جملة تبدأ بـ «لا» هي أسلوب نهي.", truth: "النهي يوجّه طلبًا لمخاطب: «لا تهملْ واجبك»، بينما «لا أحب الضوضاء» نفي وإخبار.", quickCheck: "لو الجملة بتنصحك تبطل حاجة → نهي." },
    { id: "g3-t5", subject: "الرياضيات", title: "فخ قراءة الساعة بعد 45 دقيقة", wrongBelief: "9:15 + 45 دقيقة = 9:60 صباحًا.", truth: "كل 60 دقيقة تتحول فورًا إلى ساعة كاملة: 9:15 + 45 دقيقة = 10:00 صباحًا.", quickCheck: "لا توجد ساعة اسمها :60 أبدًا!" },
  ];

  const allQ = [...baseQuestions, ...extraQuestions];
  return {
    id: "grade-3",
    stage: "primary",
    stageAr: "المرحلة الابتدائية",
    titleAr: "مراجعة الصف الثالث الابتدائي الشاملة",
    shortTitleAr: "الصف الثالث الابتدائي",
    subtitleAr: "العربية · الرياضيات · Connect 3 · التربية الدينية · اكتشف · التوكاتسو",
    filePath: "primary/grade-3.html",
    examFocusAr: "تثبيت التأسيس السريع بطريقة الألعاب البصرية والفهم بدل الحفظ",
    defaultMinutes: 15,
    subjects: uniqueStrings(allQ.map((q) => q.subject)),
    concepts,
    flashcards,
    traps,
    questions: allQ,
  };
}

function buildGrade4(): GradePack {
  const baseQuestions: QuestionItem[] = (grade4ExamsRaw as any[]).map((q) => ({
    id: q.id,
    subject: cleanText(q.subjectAr),
    question: cleanText(q.question),
    options: (q.options || []).map(cleanText),
    correctIndex: q.correctIndex,
    explanation: cleanText(q.explanation),
  }));

  const extraQuestions: QuestionItem[] = [
    {
      id: "g4-ex-8",
      subject: "اللغة العربية",
      question: "«السماءُ صافيةٌ في الصباحِ» — ما إعراب كلمة «صافيةٌ»؟",
      options: ["خبر مرفوع وعلامة رفعه الضمة", "مبتدأ مرفوع بالضمة", "فاعل مرفوع بالضمة"],
      correctIndex: 0,
      explanation: "«صافيةٌ» هي الكلمة التي أتمّت معنى المبتدأ «السماءُ»، فهي خبر مرفوع بالضمة.",
    },
    {
      id: "g4-ex-9",
      subject: "اللغة العربية",
      question: "«قرأَ التلميذانِ قصتينِ» — ما علامة رفع كلمة «التلميذانِ»؟",
      options: ["الألف لأنه مثنى", "الضمة لأنه مفرد", "الواو لأنه جمع مذكر"],
      correctIndex: 0,
      explanation: "«التلميذانِ» مثنى قام بالفعل «قرأَ»، فيُعرب فاعلًا مرفوعًا وعلامة رفعه الألف.",
      trap: "الخلط بين المثنى (يرفع بالألف) وجمع المذكر السالم (يرفع بالواو).",
    },
    {
      id: "g4-ex-10",
      subject: "اللغة العربية",
      question: "أي الجمل الآتية جملة اسمية صحيحة؟",
      options: ["المهندسون بارعون في العملِ", "المهندسين بارعون في العملِ", "المهندسون بارعين في العملِ"],
      correctIndex: 0,
      explanation: "المبتدأ والخبر كلاهما مرفوع؛ جمع المذكر السالم يُرفع بالواو (المهندسون بارعون).",
    },
    {
      id: "g4-ex-11",
      subject: "الرياضيات",
      question: "تقريب العدد 4,762 لأقرب مائة هو:",
      options: ["4,800", "4,700", "5,000"],
      correctIndex: 0,
      explanation: "خانة المئات هي 7 وعلى يمينها 6 (أكبر من أو تساوي 5)، فتزيد لتصبح 8 → 4,800.",
      trap: "التقريب لأقرب ألف (5,000) رغم أن السؤال طلب لأقرب مائة.",
    },
    {
      id: "g4-ex-12",
      subject: "الرياضيات",
      question: "أي عدد من الآتي يُعد مضاعفًا مشتركًا للعددين 3 و4 معًا؟",
      options: ["12", "10", "14"],
      correctIndex: 0,
      explanation: "12 يقبل القسمة على 3 (=4) وعلى 4 (=3) بدون باقٍ.",
    },
    {
      id: "g4-ex-13",
      subject: "الرياضيات",
      question: "الكسر المكافئ للكسر 1/2 هو:",
      options: ["4/8", "3/8", "2/5"],
      correctIndex: 0,
      explanation: "بضرب البسط والمقام في 4 نحصل على 4/8، وهي تساوي النصف تمامًا.",
    },
    {
      id: "g4-ex-14",
      subject: "العلوم",
      question: "تغيّر لون فراء ثعلب الفنك ليماثل لون رمال الصحراء يُسمّى:",
      options: ["تكيفًا تركيبيًا يساعد على التخفي", "تكيفًا سلوكيًا", "تحولًا كيميائيًا"],
      correctIndex: 0,
      explanation: "اللون جزء من تركيب جسم الحيوان نفسه لمساعدته على التخفي من الأعداء والفرائس.",
      trap: "الخلط بين التكيف التركيبي (في الجسم) والسلوكي (تصرف يفعله الكائن مثل الهجرة).",
    },
    {
      id: "g4-ex-15",
      subject: "العلوم",
      question: "أين يبدأ هضم النشويات في الجهاز الهضمي للإنسان؟",
      options: ["في الفم بفضل اللعاب", "في الأمعاء الغليظة", "في المريء"],
      correctIndex: 0,
      explanation: "اللعاب في الفم يرطّب الطعام ويبدأ تكسير النشويات إلى سكريات أبسط.",
    },
    {
      id: "g4-ex-16",
      subject: "الدراسات الاجتماعية",
      question: "أي بحر يقع شمال جمهورية مصر العربية؟",
      options: ["البحر المتوسط", "البحر الأحمر", "البحر الميت"],
      correctIndex: 0,
      explanation: "يحد مصر من الشمال البحر المتوسط، ومن الشرق البحر الأحمر.",
    },
    {
      id: "g4-ex-17",
      subject: "الدراسات الاجتماعية",
      question: "الفرق بين الطقس والمناخ يكمن أساسًا في:",
      options: ["الفترة الزمنية (الطقس قصير والمناخ طويل)", "المكان فقط", "درجة الحرارة فقط"],
      correctIndex: 0,
      explanation: "الطقس يصف الجو لفترة قصيرة (يوم/أسبوع)، بينما المناخ لفترة طويلة (فصل/سنة).",
      trap: "عكس التعريفين والظن أن المناخ يوم واحد والطقس عام كامل.",
    },
    {
      id: "g4-ex-18",
      subject: "تكنولوجيا المعلومات ICT",
      question: "أي مما يلي يُعد مثالًا لكلمة مرور قوية وآمنة؟",
      options: ["Mh#94!kR2q", "12345678", "ahmed2015"],
      correctIndex: 0,
      explanation: "كلمة المرور القوية تجمع حروفًا كبيرة وصغيرة وأرقامًا ورموزًا ولا تحتوي بياناتك الشخصية.",
    },
  ];

  const concepts: ConceptItem[] = GRADE4_SUBJECTS.map((sub: any) => ({
    id: `g4-c-${sub.id}`,
    subject: cleanText(sub.titleAr),
    title: cleanText(sub.titleAr),
    summary: cleanText(sub.overviewAr),
    keyPoints: (sub.unitsOutline || [])
      .flatMap((u: any) => [cleanText(u.unitTitleAr), ...(u.objectivesAr || []).slice(0, 2).map(cleanText)])
      .filter(Boolean)
      .slice(0, 6),
    fiveSecondKey:
      sub.id.includes("ar")
        ? "علامات الرفع: مفرد/تكسير/مؤنث سالم (الضمة) · مثنى (الألف) · جمع مذكر سالم (الواو)."
        : sub.id.includes("math")
          ? "التقريب: انظر للرقم يمين الخانة المطلوبة (5 فأكثر يزوّد 1)."
          : sub.id.includes("sci")
            ? "في جسم الكائن = تركيبي · تصرف يفعله = سلوكي."
            : sub.id.includes("soc")
              ? "الطقس = أيام · المناخ = شهور وسنوات."
              : "اختر المعلومة من مصدر رسمي موثوق واحمِ بياناتك الشخصية.",
  }));

  const flashcards: FlashcardItem[] = [
    { id: "g4-f1", subject: "اللغة العربية", front: "ما علامات رفع الفاعل والمبتدأ والخبر؟", back: "الضمة (المفرد، جمع التكسير، جمع المؤنث السالم) · الألف (المثنى) · الواو (جمع المذكر السالم)." },
    { id: "g4-f2", subject: "الرياضيات", front: "المحيط والمساحة للمربع (طول الضلع s)؟", back: "محيط المربع = 4 × s · مساحة المربع = s × s." },
    { id: "g4-f3", subject: "العلوم", front: "فرّق بين التكيف التركيبي والسلوكي بمثال.", back: "تركيبي: أذنا ثعلب الفنك الكبيرتان. سلوكي: اختباء الثعلب في الجحر نهارًا." },
    { id: "g4-f4", subject: "العلوم", front: "مسار الطاقة في المصباح الكهربائي؟", back: "طاقة كهربائية ← طاقة ضوئية + طاقة حرارية." },
    { id: "g4-f5", subject: "الدراسات الاجتماعية", front: "اذكر عناصر الخريطة الخمسة الأساسية.", back: "العنوان · وردة البوصلة · مقياس الرسم · مفتاح الخريطة · شبكة الإحداثيات." },
    { id: "g4-f6", subject: "الدراسات الاجتماعية", front: "الفرق بين الطقس والمناخ؟", back: "الطقس: وصف الجو لفترة قصيرة (يوم – أسبوع). المناخ: لفترة طويلة (فصل – سنة)." },
    { id: "g4-f7", subject: "تكنولوجيا المعلومات ICT", front: "أين نبحث عن مصادر تعليمية مصرية رسمية مجانية؟", back: "بنك المعرفة المصري (EKB) — محتوى مراجع ومجاني." },
    { id: "g4-f8", subject: "اللغة الإنجليزية Connect 4", front: "الفرق بين who و which؟", back: "who للعاقل (شخص) · which لغير العاقل (شيء أو حيوان)." },
    { id: "g4-f9", subject: "العلوم", front: "ما وظيفة الرئتين والحجاب الحاجز في التنفس؟", back: "عند الشهيق ينزل الحجاب الحاجز للأسفل فيتسع القفص الصدري ويدخل الأكسجين." },
    { id: "g4-f10", subject: "القيم والمهارات المهنية", front: "لماذا نفصل المخلفات العضوية عن البلاستيك والورق؟", back: "لتسهيل إعادة التدوير وتحويل المخلفات العضوية إلى سماد نافع (كمبوست)." },
  ];

  const traps: TrapItem[] = [
    { id: "g4-t1", subject: "اللغة العربية", title: "فخ جمع المذكر السالم في المبتدأ والخبر", wrongBelief: "«المهندسين بارعين» جملة اسمية صحيحة.", truth: "المبتدأ والخبر مرفوعان دائمًا، وجمع المذكر السالم يُرفع بالواو: «المهندسون بارعون».", quickCheck: "مرفوع = ون (المهندسون) وليس ين." },
    { id: "g4-t2", subject: "العلوم", title: "فخ التكيف التركيبي والسلوكي", wrongBelief: "هجرة الطيور شتاءً تكيف تركيبي.", truth: "الهجرة «تصرف» يقوم به الطائر فهي تكيف سلوكي، بينما الريش والمناقير تكيف تركيبي.", quickCheck: "لو بتقدر تصوره في عضلات أو شكل الجسم → تركيبي." },
    { id: "g4-t3", subject: "الدراسات الاجتماعية", title: "فخ مقياس الرسم ومفتاح الخريطة", wrongBelief: "مفتاح الخريطة يحسب المسافة بين المحافظات.", truth: "المفتاح يفسّر الألوان والرموز، بينما «مقياس الرسم» هو الذي يحسب النسبة والمسافة الحقيقية.", quickCheck: "رموز وألوان = مفتاح · سنتيمترات وكيلومترات = مقياس رسم." },
    { id: "g4-t4", subject: "الرياضيات", title: "فخ التقريب عند الخانة المطلوبة", wrongBelief: "تقريب 4,762 لأقرب مائة هو 5,000.", truth: "حدد خانة المئات (7) وانظر ليمينها (6≥5) فتصبح 8 → 4,800.", quickCheck: "ضع خطًا تحت الخانة المطلوبة أولًا قبل أي خطوة!" },
    { id: "g4-t5", subject: "اللغة الإنجليزية Connect 4", title: "فخ who / which مع الحيوانات والأشياء", wrongBelief: "A desert fox has ears who help it.", truth: "الآذان غير عاقل فنستخدم which (أو that).", quickCheck: "عاقل = who · غير عاقل = which." },
  ];

  const allQ = [...baseQuestions, ...extraQuestions];
  return {
    id: "grade-4",
    stage: "primary",
    stageAr: "المرحلة الابتدائية",
    titleAr: "مراجعة الصف الرابع الابتدائي الشاملة",
    shortTitleAr: "الصف الرابع الابتدائي",
    subtitleAr: "العربية · الرياضيات · العلوم · الدراسات · Connect 4 · ICT · القيم",
    filePath: "primary/grade-4.html",
    examFocusAr: "الربط والتحليل وعلامات الإعراب والتكيف وقراءة الخرائط",
    defaultMinutes: 20,
    subjects: uniqueStrings(allQ.map((q) => q.subject)),
    concepts,
    flashcards,
    traps,
    questions: allQ,
  };
}

function buildGrade5(): GradePack {
  const questions: QuestionItem[] = [];
  const traps: TrapItem[] = [];
  const flashcards: FlashcardItem[] = [];
  const concepts: ConceptItem[] = [];

  // Arabic G5
  for (const ex of ASSESSMENT_EXAMS as any[]) {
    for (const q of (ex.questions || []).slice(0, 8)) {
      if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
        questions.push({
          id: `g5-ar-${ex.id}-${q.id}`,
          subject: "اللغة العربية",
          question: cleanText(q.question),
          options: q.options.map(cleanText),
          correctIndex: q.correctIndex,
          explanation: cleanText(q.explanation || ""),
          trap: cleanText(q.trap || ""),
        });
      }
    }
  }
  for (const gm of (GRAMMAR_MYSTERIES as any[]).slice(0, 6)) {
    concepts.push({
      id: `g5-c-ar-${gm.id}`,
      subject: "اللغة العربية",
      title: cleanText(gm.title),
      summary: cleanText(gm.officialMoeRule || gm.mihwarSimpleExplanation),
      keyPoints: [cleanText(gm.mihwarSimpleExplanation), ...(gm.examples || []).slice(0, 2).map((e: any) => cleanText(e.sentence || e.text || ""))].filter(Boolean),
      fiveSecondKey: cleanText(gm.puzzleQuestion || gm.mysteryTitle),
      trap: cleanText(gm.commonMistakeTrap?.wrong || gm.commonMistakeTrap || ""),
    });
    if (gm.commonMistakeTrap) {
      const wrong = typeof gm.commonMistakeTrap === "string" ? gm.commonMistakeTrap : gm.commonMistakeTrap.wrong || gm.commonMistakeTrap.mistake;
      const right = typeof gm.commonMistakeTrap === "string" ? gm.officialMoeRule : gm.commonMistakeTrap.right || gm.commonMistakeTrap.fix || gm.officialMoeRule;
      if (wrong && right) {
        traps.push({
          id: `g5-t-ar-${gm.id}`,
          subject: "اللغة العربية",
          title: `فخ نحوي: ${cleanText(gm.title)}`,
          wrongBelief: cleanText(wrong),
          truth: cleanText(right),
          quickCheck: cleanText(gm.officialMoeRule),
        });
      }
    }
  }
  for (const dg of (DIFFERENCE_GAMES as any[]).slice(0, 4)) {
    flashcards.push({
      id: `g5-f-ar-${dg.id || Math.random()}`,
      subject: "اللغة العربية",
      front: cleanText(dg.title || dg.question || `${dg.termA} مقابل ${dg.termB}`),
      back: cleanText(dg.summary || dg.explanation || dg.difference || `${dg.ruleA || ""} | ${dg.ruleB || ""}`),
    });
  }

  // English G5
  for (const ex of ENGLISH_MOCK_EXAMS as any[]) {
    for (const q of (ex.questions || []).slice(0, 9)) {
      if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
        questions.push({
          id: `g5-en-${ex.id}-${q.id}`,
          subject: "اللغة الإنجليزية Connect 5",
          question: cleanText(q.question),
          options: q.options.map(cleanText),
          correctIndex: q.correctIndex,
          explanation: cleanText(q.explanation || ""),
          trap: cleanText(q.whyOthersWrong || ""),
        });
      }
    }
  }
  for (const u of (ENGLISH_UNITS as any[]).slice(0, 4)) {
    concepts.push({
      id: `g5-c-en-${u.id}`,
      subject: "اللغة الإنجليزية Connect 5",
      title: cleanText(u.unitTitle || u.themeTitle),
      summary: cleanText(u.arabicSubtitle || u.realLifeStarter?.context || u.themeTitle),
      keyPoints: [cleanText(u.grammarDiscovery?.rule || u.grammarDiscovery?.title || ""), cleanText(u.discoverTheLanguage?.summary || "")].filter(Boolean).slice(0, 3),
      fiveSecondKey: cleanText(u.grammarDiscovery?.quickTip || u.arabicSubtitle || ""),
    });
  }

  // Math G5
  for (const ex of MATH_MOCK_EXAMS as any[]) {
    for (const q of (ex.questions || []).slice(0, 7)) {
      if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
        questions.push({
          id: `g5-mt-${ex.id}-${q.id}`,
          subject: "الرياضيات",
          question: cleanText(q.question),
          options: q.options.map(cleanText),
          correctIndex: q.correctIndex,
          explanation: cleanText(q.stepByStepSolution || q.whyRight || ""),
          trap: cleanText(q.commonMistakeTrap || ""),
          tip: cleanText(q.verificationCheck || ""),
        });
        if (q.commonMistakeTrap && traps.filter((t) => t.subject === "الرياضيات").length < 5) {
          traps.push({
            id: `g5-t-mt-${ex.id}-${q.id}`,
            subject: "الرياضيات",
            title: `فخ حسابي: ${cleanText(q.levelLabel || "تأكد قبل الاختيار")}`,
            wrongBelief: cleanText(q.commonMistakeTrap),
            truth: cleanText(q.stepByStepSolution || q.whyRight || ""),
            quickCheck: cleanText(q.verificationCheck || q.whyRight || ""),
          });
        }
      }
    }
  }
  for (const mm of (MENTAL_MATH_STRATEGIES as any[])) {
    flashcards.push({
      id: `g5-f-mt-${mm.id}`,
      subject: "الرياضيات",
      front: `استراتيجية حساب ذهني: ${cleanText(mm.name)}`,
      back: `${cleanText(mm.example)} — ${cleanText(mm.whyItWorks)}`,
      hint: cleanText(mm.verifyMethod),
    });
  }

  // Science G5
  for (const q of (ALL_SCIENCE_QUESTIONS as any[]).slice(0, 18)) {
    if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
      questions.push({
        id: `g5-sc-${q.id}`,
        subject: "العلوم",
        question: cleanText(q.question),
        options: q.options.map(cleanText),
        correctIndex: q.correctIndex,
        explanation: cleanText(q.scientificReason || ""),
        trap: cleanText(q.misconceptionTrap || ""),
        tip: cleanText(q.egyptLink || ""),
      });
      if (q.misconceptionTrap && traps.filter((t) => t.subject === "العلوم").length < 5) {
        traps.push({
          id: `g5-t-sc-${q.id}`,
          subject: "العلوم",
          title: `مفهوم خاطئ في العلوم`,
          wrongBelief: cleanText(q.misconceptionTrap),
          truth: cleanText(q.scientificReason || ""),
          quickCheck: cleanText(q.egyptLink || q.question),
        });
      }
    }
  }
  for (const c of (SCIENCE_CONCEPTS as any[]).slice(0, 5)) {
    concepts.push({
      id: `g5-c-sc-${c.id}`,
      subject: "العلوم",
      title: cleanText(c.title),
      summary: cleanText(c.stageEDiscover || c.stageFUnderstand || ""),
      keyPoints: [cleanText(c.stageFUnderstand || ""), cleanText(c.stageHRealLifeEgypt || "")].filter(Boolean),
      fiveSecondKey: cleanText(c.stageAMystery || ""),
    });
    flashcards.push({
      id: `g5-f-sc-${c.id}`,
      subject: "العلوم",
      front: cleanText(c.title),
      back: cleanText(c.stageEDiscover || c.stageFUnderstand || ""),
    });
  }

  // Social G5
  for (const q of (ALL_SOCIAL_QUESTIONS as any[]).slice(0, 18)) {
    if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
      questions.push({
        id: `g5-so-${q.id}`,
        subject: "الدراسات الاجتماعية",
        question: cleanText(q.question),
        options: q.options.map(cleanText),
        correctIndex: q.correctIndex,
        explanation: cleanText(q.verifiedFactExplanation || ""),
        tip: cleanText(q.criticalThinkingTip || ""),
      });
    }
  }
  for (const u of (SOCIAL_UNITS as any[]).slice(0, 4)) {
    concepts.push({
      id: `g5-c-so-${u.id}`,
      subject: "الدراسات الاجتماعية",
      title: cleanText(u.title),
      summary: cleanText(u.stageBBigQuestion || u.mapFocus || ""),
      keyPoints: [cleanText(u.stageCMapDetective || ""), cleanText(u.stageHConnectPastToday || "")].filter(Boolean),
      fiveSecondKey: cleanText(u.mapFocus || ""),
    });
    flashcards.push({
      id: `g5-f-so-${u.id}`,
      subject: "الدراسات الاجتماعية",
      front: cleanText(u.title),
      back: cleanText(u.stageDDiscoverPlace || u.stageETravelThroughTime || u.stageHConnectPastToday || ""),
    });
  }

  // ICT G5
  for (const q of (ALL_ICT_QUESTIONS as any[]).slice(0, 16)) {
    if (Array.isArray(q.options) && q.options.length >= 2 && typeof q.correctIndex === "number") {
      questions.push({
        id: `g5-ic-${q.id}`,
        subject: "تكنولوجيا المعلومات ICT",
        question: cleanText(q.question),
        options: q.options.map(cleanText),
        correctIndex: q.correctIndex,
        explanation: cleanText(q.practicalReason || ""),
        tip: cleanText(q.safetyTip || ""),
      });
    }
  }
  for (const ax of (ICT_AXES as any[]).slice(0, 4)) {
    const lessons: string[] = Array.isArray(ax.lessonsIncluded) ? ax.lessonsIncluded.map(cleanText).filter(Boolean) : [];
    concepts.push({
      id: `g5-c-ic-${ax.id}`,
      subject: "تكنولوجيا المعلومات ICT",
      title: cleanText(ax.title),
      summary: cleanText(ax.stageAMission || ax.englishTitle || ""),
      keyPoints: [...lessons.slice(0, 4), cleanText(ax.stageGDigitalSafety || "")].filter(Boolean),
      fiveSecondKey: cleanText(ax.englishTitle || ""),
    });
  }
  for (const ph of (PHISHING_INSPECTOR_CASES as any[])) {
    traps.push({
      id: `g5-t-ic-${ph.id || Math.random()}`,
      subject: "تكنولوجيا المعلومات ICT",
      title: `فخ أمان رقمي: ${cleanText(ph.title || ph.scenario || "رسالة تصيّد")}`,
      wrongBelief: cleanText(ph.message || ph.sample || "الضغط السريع على الرابط للحصول على الجائزة."),
      truth: cleanText(ph.explanation || ph.reason || ph.verdict || "لا تشارك كلمة المرور أو تضغط على روابط مجهولة."),
      quickCheck: cleanText(ph.tip || "افحص عنوان المرسل والرابط دائمًا قبل الضغط."),
    });
  }

  return {
    id: "grade-5",
    stage: "primary",
    stageAr: "المرحلة الابتدائية",
    titleAr: "مراجعة الصف الخامس الابتدائي — الـ 6 مواد كاملة",
    shortTitleAr: "الصف الخامس الابتدائي",
    subtitleAr: "العربية · Connect 5 · الرياضيات · العلوم · الدراسات · ICT",
    filePath: "primary/grade-5.html",
    examFocusAr: "أكبر بنك أسئلة وفخاخ امتحانية في الصف الخامس عبر الـ 6 مواد الأساسية",
    defaultMinutes: 25,
    subjects: uniqueStrings(questions.map((q) => q.subject)),
    concepts,
    flashcards,
    traps,
    questions,
  };
}

function normalizePrepSubject(raw: string): string {
  const s = cleanText(raw);
  if (s.includes("العربية")) return "اللغة العربية";
  if (s.includes("الرياضيات")) return "الرياضيات";
  if (s.includes("العلوم")) return "العلوم";
  if (s.includes("الدراسات")) return "الدراسات الاجتماعية";
  if (s.includes("الإنجليزية")) return "اللغة الإنجليزية";
  if (s.includes("تكنولوجيا") || s.includes("الحاسب") || s.toUpperCase().includes("ICT")) return "تكنولوجيا المعلومات والحاسب";
  return s;
}

function buildPrepGrade(
  gradeId: "prep1" | "prep2" | "prep3",
  shortTitleAr: string,
  titleAr: string,
  filePath: string,
  examFocusAr: string,
  extraQuestions: QuestionItem[],
  extraTraps: TrapItem[],
  extraFlashcards: FlashcardItem[],
): GradePack {
  const prep: any = preparatoryRaw;
  const meta = prep.gradesMeta[gradeId];
  const subs: any[] = prep.subjectsByGrade[gradeId] || [];
  const exam = prep.examsByGrade[gradeId];

  const baseQuestions: QuestionItem[] = (exam?.questions || []).map((q: any) => ({
    id: q.id,
    subject: normalizePrepSubject(q.subjectTitleAr || q.subjectAr || "عام"),
    question: cleanText(q.question),
    options: (q.options || []).map(cleanText),
    correctIndex: q.correctIndex,
    explanation: cleanText(q.explanation || ""),
  }));

  const normalizedExtras = extraQuestions.map((q) => ({ ...q, subject: normalizePrepSubject(q.subject) }));
  const normalizedTraps = extraTraps.map((t) => ({ ...t, subject: normalizePrepSubject(t.subject) }));
  const normalizedExtraFlash = extraFlashcards.map((f) => ({ ...f, subject: normalizePrepSubject(f.subject) }));

  const concepts: ConceptItem[] = subs.map((s) => ({
    id: `${gradeId}-c-${s.id}`,
    subject: normalizePrepSubject(s.titleAr.split("—")[0]),
    title: cleanText(s.titleAr),
    summary: cleanText(s.overviewAr),
    keyPoints: (s.unitsOutline || [])
      .flatMap((u: any) => [cleanText(u.unitTitleAr), ...(u.objectivesAr || u.topicsAr || []).slice(0, 2).map(cleanText)])
      .filter(Boolean)
      .slice(0, 6),
    fiveSecondKey: cleanText(s.cognitiveDepthNoteAr || s.trackNoteAr || ""),
  }));

  const autoFlashcards: FlashcardItem[] = subs.flatMap((s) =>
    (s.lessons || []).slice(0, 2).map((l: any, idx: number) => ({
      id: `${gradeId}-f-${s.id}-${idx}`,
      subject: normalizePrepSubject(s.titleAr.split("—")[0]),
      front: cleanText(l.titleAr || l.nameAr || s.titleAr),
      back: cleanText(l.summaryAr || l.keyTakeawayAr || l.objectiveAr || s.overviewAr),
    }))
  );

  const allQ = [...baseQuestions, ...normalizedExtras];
  return {
    id: gradeId,
    stage: "preparatory",
    stageAr: "المرحلة الإعدادية",
    titleAr,
    shortTitleAr,
    subtitleAr: cleanText(meta?.subtitleAr || ""),
    filePath,
    examFocusAr,
    defaultMinutes: gradeId === "prep3" ? 30 : 25,
    subjects: uniqueStrings(allQ.map((q) => q.subject)),
    concepts,
    flashcards: [...normalizedExtraFlash, ...autoFlashcards].slice(0, 18),
    traps: normalizedTraps,
    questions: allQ,
  };
}

const prep1Extras: QuestionItem[] = [
  { id: "p1-x1", subject: "اللغة العربية", question: "الضمير في كلمة «كتابُكَ» نوعه:", options: ["ضمير متصل في محل جر مضاف إليه", "ضمير منفصل في محل رفع مبتدأ", "ضمير مستتر"], correctIndex: 0, explanation: "كاف الخطاب إذا اتصلت باسم تكون دائمًا في محل جر مضاف إليه.", trap: "الخلط بين اتصال الكاف باسم (مضاف إليه) واتصالها بفعل (مفعول به)." },
  { id: "p1-x2", subject: "اللغة العربية", question: "«الشمسُ تشرقُ صباحًا» — ما نوع الخبر؟", options: ["خبر جملة فعلية", "خبر مفرد", "خبر شبه جملة"], correctIndex: 0, explanation: "الخبر بدأ بفعل (تشرقُ) وفاعله ضمير مستتر، فهو جملة فعلية." },
  { id: "p1-x3", subject: "الرياضيات", question: "ناتج جمع العددين النسبيين (-3/4) + (1/2) يساوي:", options: ["-1/4", "+1/4", "-2/6"], correctIndex: 0, explanation: "نوحد المقام إلى 4: (-3/4) + (2/4) = -1/4.", trap: "جمع البسط مع البسط والمقام مع المقام مباشرة (-2/6)!" },
  { id: "p1-x4", subject: "الرياضيات", question: "الزاويتان المتكاملتان مجموع قياسهما يساوي:", options: ["180°", "90°", "360°"], correctIndex: 0, explanation: "المتكاملتان مجموعهما 180° (خط مستقيم)، بينما المتتامتان مجموعهما 90°." },
  { id: "p1-x5", subject: "العلوم المتكاملة", question: "تنتقل الحرارة في الأجسام الصلبة (مثل المعادن) بطريقة:", options: ["التوصيل", "الحمل فقط", "الإشعاع فقط"], correctIndex: 0, explanation: "التوصيل يحدث بتلامس الجزيئات في المواد الصلبة الموصلة كالمعادن." },
  { id: "p1-x6", subject: "العلوم المتكاملة", question: "وحدة بناء المادة التي تشترك في التفاعلات الكيميائية هي:", options: ["الذرة", "الخلية", "المجرة"], correctIndex: 0, explanation: "الذرة هي أصغر وحدة بنائية للعنصر، بينما الخلية وحدة بناء الكائن الحي." },
  { id: "p1-x7", subject: "الدراسات الاجتماعية", question: "أي دائرة عرض رئيسية تمر بوسط قارة أفريقيا؟", options: ["خط الاستواء", "مدار الجدي فقط", "الدائرة القطبية الشمالية"], correctIndex: 0, explanation: "خط الاستواء (0°) يقسم قارة أفريقيا إلى نصفين تقريبًا." },
  { id: "p1-x8", subject: "اللغة الإنجليزية", question: "If it _______ tomorrow, we will stay at home.", options: ["rains", "rained", "will rain"], correctIndex: 0, explanation: "في الحالة الشرطية الأولى: If + Present Simple, will + infinitive.", trap: "وضع will بعد if مباشرة!" },
  { id: "p1-x9", subject: "تكنولوجيا المعلومات والبرمجة", question: "أول خطوة لحل أي مشكلة برمجية بخوارزمية واضحة هي:", options: ["تحديد المشكلة والمدخلات والمخرجات", "شراء جهاز أحدث", "حذف جميع الملفات"], correctIndex: 0, explanation: "فهم المدخلات والمخرجات والشروط أساس كتابة خوارزمية خالية من الأخطاء." },
];

const prep1Traps: TrapItem[] = [
  { id: "p1-t1", subject: "الرياضيات", title: "فخ المتتامتين والمتكاملتين", wrongBelief: "مجموع الزاويتين المتتامتين 180°.", truth: "المتتامتان = 90° (زاوية قائمة) · المتكاملتان = 180° (خط مستقيم).", quickCheck: "تذكر: تاء التأنيث (تـ تـ متتامتان) أصغر = 90° · كاف (متكاملتان) أكبر = 180°." },
  { id: "p1-t2", subject: "الرياضيات", title: "فخ جمع الكسور بدون توحيد المقام", wrongBelief: "1/2 + 1/3 = 2/5.", truth: "لا نجمع المقامات أبدًا! نوحّد المقام على 6: 3/6 + 2/6 = 5/6.", quickCheck: "النصف + الثلث أكبر من النصف، فمستحيل يطلع 2/5 (أقل من النصف)!" },
  { id: "p1-t3", subject: "اللغة العربية", title: "فخ اتصال الضمير بالاسم مقابل الفعل", wrongBelief: "الهاء والكاف في آخر أي كلمة تعرب مفعولًا به.", truth: "مع الاسم = في محل جر مضاف إليه (كتابُكَ). مع الفعل = في محل نصب مفعول به (ساعدَكَ).", quickCheck: "اختبر الكلمة قبل الضمير: اسم أم فعل؟" },
  { id: "p1-t4", subject: "اللغة الإنجليزية", title: "فخ will بعد if", wrongBelief: "If it will rain, we will stay.", truth: "لا تأتي will في جملة if أبدًا؛ الصواب: If it rains, we will stay.", quickCheck: "فعل الشرط دائمًا مضارع بسيط في الحالة الأولى." },
];

const prep1Flash: FlashcardItem[] = [
  { id: "p1-fl1", subject: "اللغة العربية", front: "ما أنواع الخبر الثلاثة؟", back: "مفرد (كلمة واحدة) · جملة (اسمية أو فعلية وتحتاج رابطًا) · شبه جملة (جار ومجرور أو ظرف)." },
  { id: "p1-fl2", subject: "الرياضيات", front: "مجموع قياسات الزوايا المتجمعة حول نقطة واحدة؟", back: "360° دائمًا." },
  { id: "p1-fl3", subject: "العلوم المتكاملة", front: "طرق انتقال الحرارة الثلاث؟", back: "التوصيل (صلب) · الحمل (سائل وغاز) · الإشعاع (في الفراغ والأوساط المادية)." },
  { id: "p1-fl4", subject: "الدراسات الاجتماعية", front: "الفرق بين خطوط الطول ودوائر العرض؟", back: "خطوط الطول تحدد الوقت وفروق التوقيت، دوائر العرض تحدد المناخ والمناطق الحرارية." },
];

const prep2Extras: QuestionItem[] = [
  { id: "p2-x1", subject: "اللغة العربية", question: "أي من الأسماء الآتية مبني دائمًا؟", options: ["هذا (اسم إشارة للمفرد)", "الطالبُ", "المعلمون"], correctIndex: 0, explanation: "أسماء الإشارة مبنية ما عدا المثنى (هذان، هاتان) فيُعرب إعراب المثنى.", trap: "اعتبار هذان وهاتان مبنيتين مثل بقية أسماء الإشارة." },
  { id: "p2-x2", subject: "اللغة العربية", question: "«جاءَ الطلابُ جميعُهم» — كلمة «جميعُهم» تُعرب:", options: ["توكيدًا معنويًا مرفوعًا", "حالًا منصوبًا", "نعتًا مجرورًا"], correctIndex: 0, explanation: "ألفاظ التوكيد المعنوي (نفس، عين، كل، جميع، كلا، كلتا) متى اتصل بها ضمير وأمكن حذفها فهي توكيد." },
  { id: "p2-x3", subject: "الرياضيات", question: "نقطة تقاطع متوسطات المثلث تقسم كل متوسط بنسبة ....... من جهة القاعدة:", options: ["1 : 2", "2 : 1", "1 : 3"], correctIndex: 0, explanation: "من جهة القاعدة 1 : 2، ومن جهة الرأس 2 : 1.", trap: "عكس النسبة بين جهة الرأس وجهة القاعدة!" },
  { id: "p2-x4", subject: "الرياضيات", question: "تحليل المقدار س² − 25 تحليلًا تامًا هو:", options: ["(س − 5)(س + 5)", "(س − 5)²", "(س − 25)(س + 1)"], correctIndex: 0, explanation: "فرق بين مربعين: جذر الأول ± جذر الثاني.", trap: "خلط الفرق بين مربعين بالمربع الكامل!" },
  { id: "p2-x5", subject: "العلوم", question: "تزداد الخاصية الفلزية في الجدول الدوري الحديث كلما اتجهنا:", options: ["من اليمين لليسار في الدورة ومن أعلى لأسفل في المجموعة", "من اليسار لليمين فقط", "لا تتغير"], correctIndex: 0, explanation: "لأن الحجم الذري يزداد فيسهل فقد إلكترونات التكافؤ." },
  { id: "p2-x6", subject: "العلوم", question: "موجات الصوت تُعد موجات:", options: ["ميكانيكية طولية", "كهرومغناطيسية مستعرضة", "ميكانيكية مستعرضة"], correctIndex: 0, explanation: "الصوت يحتاج وسطًا ماديًا (ميكانيكية) وتهتز جزيئاته في نفس اتجاه الانتشار (طولية)." },
  { id: "p2-x7", subject: "الدراسات الاجتماعية", question: "المضيق الذي يربط البحر المتوسط بالمحيط الأطلنطي هو مضيق:", options: ["جبل طارق", "باب المندب", "هرمز"], correctIndex: 0, explanation: "مضيق جبل طارق بين المغرب وإسبانيا يصل البحر المتوسط بالمحيط الأطلنطي." },
  { id: "p2-x8", subject: "اللغة الإنجليزية", question: "The bridge _______ by skilled engineers in 2024.", options: ["was built", "built", "is building"], correctIndex: 0, explanation: "الجملة مبنية للمجهول في الماضي البسيط: was/were + past participle.", trap: "استخدام المعلوم (built) مع غير العاقل الذي وقع عليه الفعل." },
  { id: "p2-x9", subject: "الحاسب الآلي", question: "الوسم المسؤول عن إنشاء رابط تشعبي في لغة HTML هو:", options: ["<a href=\"...\">", "<img src=\"...\">", "<p>"], correctIndex: 0, explanation: "وسم <a> (Anchor) مع خاصية href ينشئ رابطًا لصفحة أو موقع آخر." },
  { id: "p2-x10", subject: "الرياضيات", question: "في المثلث القائم الذي ضلعا قائمته 6 سم و8 سم، طول الوتر يساوي:", options: ["10 سم", "14 سم", "48 سم"], correctIndex: 0, explanation: "بحسب فيثاغورس: √(6² + 8²) = √(36 + 64) = √100 = 10 سم." },
];

const prep2Traps: TrapItem[] = [
  { id: "p2-t1", subject: "الرياضيات", title: "فخ نسبة متوسط المثلث", wrongBelief: "نقطة تقاطع المتوسطات تقسم المتوسط بنسبة 2 : 1 من جهة القاعدة.", truth: "من جهة القاعدة = 1 : 2 (الجزء القصير عند القاعدة)، ومن جهة الرأس = 2 : 1.", quickCheck: "تخيّل رأس المثلث عالي وطويل (2) والقاعدة قريبة (1)." },
  { id: "p2-t2", subject: "اللغة العربية", title: "فخ التمييز بين «جميعهم» وتوكيدها", wrongBelief: "«جميعًا» حال دائمًا، و«جميعهم» حال أيضًا.", truth: "«جميعًا» بدون ضمير = حال منصوب. أما «جميعُهم» بضمير بعد مؤكد = توكيد معنوي يتبع ما قبله.", quickCheck: "جرّب حذف «جميعُهم»: لو المعنى سليم فهي توكيد." },
  { id: "p2-t3", subject: "الرياضيات", title: "فخ الفرق بين مربعين", wrongBelief: "س² − 25 = (س − 5)².", truth: "(س − 5)² = س² − 10س + 25. أما الفرق بين مربعين س² − 25 = (س − 5)(س + 5).", quickCheck: "لا يوجد حد أوسط ← قوسان مختلفتا الإشارة." },
  { id: "p2-t4", subject: "العلوم", title: "فخ الصوت والضوء", wrongBelief: "الصوت ينتقل في الفضاء مثل الضوء.", truth: "الضوء كهرومغناطيسي ينتقل في الفراغ. الصوت ميكانيكي لا ينتقل بدون وسط مادي.", quickCheck: "لماذا لا نسمع انفجارات الشمس؟ لأن الفضاء فراغ!" },
];

const prep2Flash: FlashcardItem[] = [
  { id: "p2-fl1", subject: "الرياضيات", front: "ثلاثيات فيثاغورس الشهيرة التي توفّر وقت اللجنة؟", back: "(3، 4، 5) · (6، 8، 10) · (5، 12، 13) · (9، 12، 15)." },
  { id: "p2-fl2", subject: "اللغة العربية", front: "متى تكون «كم» استفهامية ومتى تكون خبرية؟", back: "الاستفهامية: تمييزها مفرد منصوب غالبًا وتنتهي بعلامة (؟). الخبرية: مفرد أو جمع مجرور وتدل على الكثرة (!)." },
  { id: "p2-fl3", subject: "الدراسات الاجتماعية", front: "ما المضايق العربية الأربعة الكبرى؟", back: "هرمز · باب المندب · جبل طارق · قناة السويس (ممر مائي)." },
  { id: "p2-fl4", subject: "اللغة الإنجليزية", front: "قاعدة المبني للمجهول (Passive)؟", back: "be (بزمن الجملة) + التصريف الثالث للفعل (P.P)." },
];

const prep3Extras: QuestionItem[] = [
  { id: "p3-x1", subject: "اللغة العربية", question: "«يا طلابَ العلمِ، اجتهدوا» — ما نوع المنادى «طلابَ»؟ وما حكمه؟", options: ["منادى مضاف · حكمه معرب منصوب", "منادى علم مفرد · مبني على الضم", "منادى نكرة مقصودة · مبني"], correctIndex: 0, explanation: "جاء بعده مضاف إليه (العلمِ) يتمّم معناه، فهو منادى مضاف معرب منصوب بالفتحة.", trap: "اعتبار «طلابَ العلمِ» شبيهًا بالمضاف رغم عدم وجود تنوين أو حرف جر." },
  { id: "p3-x2", subject: "اللغة العربية", question: "«قرأتُ الكتابَ نصفَهُ» — ما نوع البدل «نصفَهُ»؟", options: ["بدل بعض من كل", "بدل اشتمال", "بدل مطابق"], correctIndex: 0, explanation: "النصف جزء مادي حقيقي من الكتاب يمكن فصله أو تحديده، لذا هو بدل بعض من كل.", trap: "الخلط بين بدل البعض من الكل (جزء مادي) وبدل الاشتمال (صفة معنوية مثل: أعجبني الكتابُ أسلوبُهُ)." },
  { id: "p3-x3", subject: "اللغة العربية", question: "أي من الكلمات الآتية ممنوعة من الصرف لعلة واحدة؟", options: ["مساجدُ (صيغة منتهى الجموع)", "أحمدُ", "عمرُ"], correctIndex: 0, explanation: "«مساجدُ» جمع تكسير بعد ألفه حرفان (صيغة منتهى الجموع) فتُمنع من الصرف لعلة واحدة." },
  { id: "p3-x4", subject: "الرياضيات", question: "إذا كانت د(س) = س² − 4، فإن د(2) تساوي:", options: ["0", "4", "8"], correctIndex: 0, explanation: "نعوّض عن س = 2: 2² − 4 = 4 − 4 = 0." },
  { id: "p3-x5", subject: "الرياضيات", question: "في حساب المثلثات، قيمة جا 30° تساوي:", options: ["1/2", "√3/2", "1"], correctIndex: 0, explanation: "من النسب المثلثية للزوايا الخاصة: جا 30° = 1/2 = جتا 60°.", trap: "الخلط بين جا 30° (1/2) وجتا 30° (√3/2)." },
  { id: "p3-x6", subject: "الرياضيات", question: "الميل للخط المستقيم المار بالنقطتين (1، 2) و(3، 6) هو:", options: ["2", "4", "1/2"], correctIndex: 0, explanation: "الميل = فرق الصادات ÷ فرق السينات = (6 − 2) ÷ (3 − 1) = 4 ÷ 2 = 2.", trap: "عكس القانون بقسمة فرق السينات على فرق الصادات!" },
  { id: "p3-x7", subject: "العلوم", question: "سيارة تغيّرت سرعتها من صفر إلى 20 م/ث خلال 4 ثوانٍ — عجلة حركتها تساوي:", options: ["5 م/ث²", "80 م/ث²", "16 م/ث²"], correctIndex: 0, explanation: "العجلة جـ = (ع₂ − ع₁) ÷ ز = (20 − 0) ÷ 4 = 5 م/ث².", trap: "نسيان التربيع في وحدة قياس العجلة (م/ث²)." },
  { id: "p3-x8", subject: "العلوم", question: "حسب قانون أوم، إذا كان فرق الجهد 12 فولت والمقاومة 4 أوم، فإن شدة التيار تساوي:", options: ["3 أمبير", "48 أمبير", "0.33 أمبير"], correctIndex: 0, explanation: "ت = ج ÷ م = 12 ÷ 4 = 3 أمبير." },
  { id: "p3-x9", subject: "الدراسات الاجتماعية", question: "اتفق البريطانيون والفرنسيون على إطلاق يد بريطانيا في مصر مقابل إطلاق يد فرنسا في مراكش بموجب:", options: ["الاتفاق الودي 1904", "معاهدة لندن 1840", "اتفاقية العريش 1800"], correctIndex: 0, explanation: "الاتفاق الودي عام 1904 أضعف الحركة الوطنية المصرية بعد تخلي فرنسا عن دعم مصطفى كامل." },
  { id: "p3-x10", subject: "اللغة الإنجليزية", question: "He said that he _______ to Alexandria the week before.", options: ["had travelled", "travels", "will travel"], correctIndex: 0, explanation: "في الكلام المنقول (Reported Speech)، الماضي البسيط يتحول للماضي التام (had + P.P) عند وجود the week before." },
  { id: "p3-x11", subject: "الحاسب الآلي", question: "الشكل الهندسي المستخدم لاتخاذ القرار (سؤال له إجابتان نعم/لا) في خرائط التدفق هو:", options: ["المعين (Diamond)", "المستطيل (Rectangle)", "متوازي الأضلاع"], correctIndex: 0, explanation: "المعين للقرار، المستطيل للمعالجة والعمليات الحسابية، ومتوازي الأضلاع للإدخال والإخراج." },
];

const prep3Traps: TrapItem[] = [
  { id: "p3-t1", subject: "اللغة العربية", title: "فخ الممنوع من الصرف بالكسرة والفتحة", wrongBelief: "الممنوع من الصرف يُجر بالفتحة في كل الأحوال.", truth: "يُجر بالفتحة فقط إذا كان مجردًا من (الـ) والإضافة. أما إذا عُرِّف بـ (الـ) أو أُضيف فيُجر بالكسرة (صليتُ في المساجدِ).", quickCheck: "ابحث عن (الـ) أو مضاف إليه بعد الممنوع من الصرف قبل الإعراب!" },
  { id: "p3-t2", subject: "العلوم", title: "فخ العجلة التناقصية والتزايدية", wrongBelief: "عند توقف السيارة (ع₂ = 0) تكون العجلة موجبة.", truth: "ع₂ أقل من ع₁ ← (0 − ع₁) ÷ ز = قيمة سالبة (عجلة سالبة / تناقصية).", quickCheck: "اقرأ آخر الجملة: «حتى توقفت» تعني فورًا ع₂ = 0!" },
  { id: "p3-t3", subject: "الرياضيات", title: "فخ ميل المستقيم", wrongBelief: "الميل = (س₂ − س₁) ÷ (ص₂ − ص₁).", truth: "الصادات فوق دائمًا: الميل = (ص₂ − ص₁) ÷ (س₂ − س₁).", quickCheck: "ص/س: الرأسي فوق الأفقي." },
  { id: "p3-t4", subject: "اللغة العربية", title: "فخ بدل البعض من الكل وبدل الاشتمال", wrongBelief: "«أعجبني الولدُ ذكاؤهُ» بدل بعض من كل.", truth: "الذكاء شيء معنوي لا يُلمس باليد، لذا فهو بدل اشتمال.", quickCheck: "مادي يُمسك باليد = بعض من كل · معنوي = اشتمال." },
  { id: "p3-t5", subject: "الحاسب الآلي", title: "فخ أشكال خرائط التدفق", wrongBelief: "المستطيل يُستخدم للإدخال والإخراج.", truth: "متوازي الأضلاع للإدخال/الإخراج · المستطيل للمعالجة · المعين للقرار · البيضاوي للبداية والنهاية.", quickCheck: "احفظ الـ 4 أشكال بالرسم — سؤال مضمون في الامتحان!" },
];

const prep3Flash: FlashcardItem[] = [
  { id: "p3-fl1", subject: "اللغة العربية", front: "الفرق بين حبّذا ونِعمَ في المدح؟", back: "مع «حبّذا» المخصوص واجب التأخير دائمًا (حبّذا الصدقُ). مع «نِعمَ» جائز التأخير (نِعمَ العملُ الصدقُ / الصدقُ نِعمَ العملُ)." },
  { id: "p3-fl2", subject: "الرياضيات", front: "نسب الزوايا الخاصة (30°، 45°، 60°)؟", back: "جا30 = جتا60 = 1/2 · جا60 = جتا30 = √3/2 · ظا45 = 1 · جا45 = جتا45 = 1/√2." },
  { id: "p3-fl3", subject: "العلوم", front: "مثلث قانون أوم ومثلث قانون السرعة؟", back: "أوم: جـ = م × ت · السرعة: ف = ع × ز." },
  { id: "p3-fl4", subject: "اللغة الإنجليزية", front: "تحويل أزمنة الكلام المنقول؟", back: "Present Simple → Past Simple · Past Simple → Past Perfect · will → would · can → could." },
];

const allPacks: GradePack[] = [
  buildGrade3(),
  buildGrade4(),
  buildGrade5(),
  buildPrepGrade(
    "prep1",
    "الصف الأول الإعدادي",
    "مراجعة الصف الأول الإعدادي — النظام المطوّر",
    "preparatory/prep-1.html",
    "تأسيس التفكير الاستدلالي عبر المواد الست بالنظام المطوّر 2026–2027",
    prep1Extras,
    prep1Traps,
    prep1Flash,
  ),
  buildPrepGrade(
    "prep2",
    "الصف الثاني الإعدادي",
    "مراجعة الصف الثاني الإعدادي الشاملة",
    "preparatory/prep-2.html",
    "الربط والتحليل الجبري والهندسي والعلمي واللغوي",
    prep2Extras,
    prep2Traps,
    prep2Flash,
  ),
  buildPrepGrade(
    "prep3",
    "الصف الثالث الإعدادي (الشهادة)",
    "مراجعة الشهادة الإعدادية الشاملة — ليلة الامتحان",
    "preparatory/prep-3.html",
    "مفاتيح الدرجة النهائية وأشهر فخاخ امتحانات المحافظات",
    prep3Extras,
    prep3Traps,
    prep3Flash,
  ),
];

const STUDIO_CSS = `/* MIHWAR Exam Revision Studio — Clean Academic Editorial Theme */
:root {
  --bg: #f6f8f7;
  --surface: #ffffff;
  --surface-muted: #eef3f1;
  --border: #d9e3df;
  --border-strong: #bfd0ca;
  --ink: #102422;
  --ink-muted: #4b615d;
  --accent: #0d6e63;
  --accent-hover: #0a574e;
  --accent-soft: #e6f4f1;
  --amber: #b45309;
  --amber-soft: #fef6e7;
  --amber-border: #ecc889;
  --danger: #b42318;
  --danger-soft: #fef3f2;
  --success: #067647;
  --success-soft: #ecfdf3;
  --radius: 14px;
  --shadow: 0 2px 10px rgba(16, 36, 34, 0.04);
  --font: "Tajawal", "Cairo", "IBM Plex Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif;
}

*, *::before, *::after { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

a { color: inherit; }

button, input, select { font: inherit; }

.tabular { font-variant-numeric: tabular-nums; }

/* Top Bar Contract: 3 zones, single line */
.studio-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.studio-header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.studio-brand {
  font-size: 17px;
  font-weight: 800;
  text-decoration: none;
  color: var(--ink);
  white-space: nowrap;
  flex-shrink: 0;
}

.studio-nav {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.studio-nav a {
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  padding-block: 4px;
  border-bottom: 2px solid transparent;
  transition: color 0.16s, border-color 0.16s;
}

.studio-nav a:hover,
.studio-nav a.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s, border-color 0.16s, color 0.16s, transform 0.16s;
}

.btn:hover { background: var(--surface-muted); border-color: var(--accent); }
.btn:focus-visible { outline: 3px solid rgba(13, 110, 99, 0.3); outline-offset: 2px; }

.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.btn-primary:hover { background: var(--accent-hover); border-color: var(--accent-hover); }

.btn-amber {
  background: var(--amber-soft);
  border-color: var(--amber-border);
  color: var(--amber);
}

.btn-amber:hover { background: #fdebc8; border-color: var(--amber); }

.btn-sm { min-height: 34px; padding: 6px 12px; font-size: 12px; }

/* Containers */
.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 24px 64px;
}

/* Hero / Editorial Header */
.hero {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 32px;
  box-shadow: var(--shadow);
  margin-bottom: 24px;
}

.kicker {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 8px;
}

.hero h1 {
  margin: 0;
  font-size: clamp(24px, 3.2vw, 36px);
  line-height: 1.28;
  font-weight: 900;
  text-wrap: balance;
  color: var(--ink);
}

.hero p {
  margin: 10px 0 0;
  max-width: 68ch;
  color: var(--ink-muted);
  font-size: 15px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-top: 16px;
  font-size: 13px;
  color: var(--ink-muted);
  font-weight: 600;
}

.hero-meta span strong {
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

/* Grid & Cards */
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-link {
  text-decoration: none;
  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
}

.card-link:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  box-shadow: 0 8px 22px rgba(16, 36, 34, 0.07);
}

.card-meta {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.card h2, .card h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.4;
}

.card p {
  margin: 0;
  font-size: 14px;
  color: var(--ink-muted);
}

.card-cta {
  margin-top: auto;
  padding-top: 8px;
  font-size: 13px;
  font-weight: 800;
  color: var(--accent);
}

/* Mode Segmented Tabs */
.studio-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
}

.mode-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 5px;
  background: var(--surface-muted);
  border-radius: 12px;
  border: 1px solid var(--border);
}

.mode-tab {
  min-height: 38px;
  padding: 7px 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ink-muted);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}

.mode-tab:hover { color: var(--ink); }

.mode-tab.active {
  background: var(--surface);
  color: var(--accent);
  box-shadow: 0 1px 4px rgba(16, 36, 34, 0.08);
}

.subject-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.filter-btn {
  min-height: 34px;
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.15s;
}

.filter-btn:hover { border-color: var(--accent); color: var(--ink); }
.filter-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; }

/* Progress Bar */
.progress-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: var(--surface-muted);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  transition: width 0.25s ease;
}

/* Concept Decks */
.concept-points {
  margin: 0;
  padding: 0 18px 0 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  color: var(--ink);
}

.callout-key {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--accent-soft);
  border: 1px solid #b9e2dc;
  font-size: 13px;
  color: #0b4a42;
}

.callout-trap {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--amber-soft);
  border: 1px solid var(--amber-border);
  font-size: 13px;
  color: #7c3706;
}

/* 3D Flip Flashcards */
.flashcard-stage {
  max-width: 720px;
  margin: 0 auto;
}

.flashcard-box {
  perspective: 1200px;
  cursor: pointer;
  margin: 16px 0;
}

.flashcard-inner {
  position: relative;
  min-height: 270px;
  transform-style: preserve-3d;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.flashcard-box.flipped .flashcard-inner {
  transform: rotateY(180deg);
}

.flashcard-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 26px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  box-shadow: var(--shadow);
}

.flashcard-back {
  transform: rotateY(180deg);
  background: #f0f9f7;
  border-color: #9ad1c9;
}

.flashcard-body {
  font-size: clamp(18px, 2.2vw, 22px);
  font-weight: 800;
  line-height: 1.55;
  text-align: center;
  margin-block: auto;
  padding-block: 16px;
}

.flashcard-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

/* Exam Simulator */
.exam-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 16px;
}

.timer-readout {
  font-size: 20px;
  font-weight: 900;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.timer-readout.urgent { color: var(--danger); }

.question-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  margin-bottom: 14px;
}

.question-text {
  margin: 8px 0 14px;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.6;
}

.options-list {
  display: grid;
  gap: 9px;
}

.option-btn {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 11px 14px;
  text-align: start;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;
}

.option-btn:hover:not(:disabled) { border-color: var(--accent); background: var(--accent-soft); }
.option-btn.selected { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.option-btn.correct { border-color: var(--success); background: var(--success-soft); color: var(--success); }
.option-btn.wrong { border-color: var(--danger); background: var(--danger-soft); color: var(--danger); }

.feedback-box {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.65;
  background: var(--surface-muted);
  color: var(--ink);
}

.section-heading {
  margin: 28px 0 14px;
  font-size: 20px;
  font-weight: 900;
}

.diag-row {
  display: grid;
  grid-template-columns: 180px 1fr 64px;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  font-weight: 700;
}

.diag-row:last-child { border-bottom: 0; }

.studio-footer {
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: var(--ink-muted);
}

.hidden { display: none !important; }

/* Responsive */
@media (max-width: 960px) {
  .grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 680px) {
  .studio-header-inner { padding: 10px 14px; gap: 10px; }
  .studio-nav { display: none; }
  .wrap { padding: 16px 14px 48px; }
  .hero { padding: 20px; }
  .grid-3, .grid-2 { grid-template-columns: 1fr; }
  .diag-row { grid-template-columns: 120px 1fr 52px; }
  .flashcard-inner { min-height: 240px; }
}

/* Crisp Ink-Saving A4 Print Sheet */
@media print {
  .studio-header,
  .studio-toolbar,
  .subject-filters,
  .hero-actions,
  .no-print,
  .studio-footer { display: none !important; }

  body, html { background: #fff; color: #000; font-size: 12px; }
  .wrap { max-width: 100%; padding: 0; }
  .hero, .card, .question-card {
    box-shadow: none !important;
    border: 1px solid #cbd5e1 !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .print-only { display: block !important; }
  .grid-2, .grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
}

.print-only { display: none; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; }
}
`;

const STUDIO_JS = `/* MIHWAR Exam Revision Studio — Offline-First Interactive Engine */
(function () {
  var PACK = window.MIHWAR_PACK;
  if (!PACK) return;

  var STORAGE_KEY = "mihwar_exam_studio_" + PACK.id;
  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  var state = loadState();
  if (!state.mastered) state.mastered = {};
  if (!state.bestScore) state.bestScore = null;

  var activeMode = "concepts";
  var activeSubject = "الكل";
  var flashIdx = 0;
  var flashOnlyReview = false;
  var revealedTraps = {};

  // Exam state
  var examStarted = false;
  var examSubmitted = false;
  var examMinutes = PACK.defaultMinutes || 20;
  var examSecondsLeft = examMinutes * 60;
  var examTimer = null;
  var examQuestions = [];
  var examAnswers = {};

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (ch) {
      if (ch == null) return;
      if (typeof ch === "string") node.appendChild(document.createTextNode(ch));
      else node.appendChild(ch);
    });
    return node;
  }

  function matchSubject(itemSub) {
    if (activeSubject === "الكل") return true;
    return (itemSub || "").indexOf(activeSubject) !== -1 || activeSubject.indexOf(itemSub || "___") !== -1;
  }

  function getFiltered(arr) {
    return (arr || []).filter(function (x) { return matchSubject(x.subject); });
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateSummaryStrip() {
    var strip = document.getElementById("progress-summary");
    if (!strip) return;
    var masteredCount = Object.keys(state.mastered).filter(function (k) { return state.mastered[k]; }).length;
    var totalFlash = (PACK.flashcards || []).length;
    var bestText = state.bestScore != null ? state.bestScore + "%" : "لم يبدأ بعد";
    strip.textContent =
      "إتقان البطاقات: " + masteredCount + "/" + totalFlash + " · أعلى نتيجة في المحاكي: " + bestText;
  }

  function stopTimer() {
    if (examTimer) {
      clearInterval(examTimer);
      examTimer = null;
    }
  }

  function startExam(customList) {
    stopTimer();
    examQuestions = customList ? customList.slice() : getFiltered(PACK.questions);
    if (examQuestions.length === 0) examQuestions = PACK.questions.slice();
    examAnswers = {};
    examStarted = true;
    examSubmitted = false;
    examSecondsLeft = examMinutes * 60;
    examTimer = setInterval(function () {
      examSecondsLeft -= 1;
      var t = document.getElementById("exam-timer-val");
      if (t) {
        t.textContent = formatTime(Math.max(0, examSecondsLeft));
        if (examSecondsLeft <= 120) t.classList.add("urgent");
      }
      if (examSecondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
    render();
  }

  function submitExam() {
    stopTimer();
    examSubmitted = true;
    var correct = 0;
    examQuestions.forEach(function (q) {
      if (examAnswers[q.id] === q.correctIndex) correct += 1;
    });
    var pct = examQuestions.length ? Math.round((correct / examQuestions.length) * 100) : 0;
    if (state.bestScore == null || pct > state.bestScore) {
      state.bestScore = pct;
      saveState(state);
    }
    updateSummaryStrip();
    render();
  }

  function renderConcepts(root) {
    var list = getFiltered(PACK.concepts);
    if (!list.length) {
      root.appendChild(el("div", { class: "card" }, [el("p", { text: "لا توجد كبسولات لهذا الفلتر — اختر «الكل» لعرض كل المواد." })]));
      return;
    }
    var grid = el("div", { class: "grid-2" });
    list.forEach(function (c, i) {
      var points = (c.keyPoints || []).map(function (pt) { return el("li", { text: pt }); });
      grid.appendChild(el("article", { class: "card" }, [
        el("div", { class: "card-meta", text: String(i + 1).padStart(2, "0") + " · " + c.subject }),
        el("h3", { text: c.title }),
        el("p", { text: c.summary }),
        points.length ? el("ul", { class: "concept-points" }, points) : null,
        c.fiveSecondKey ? el("div", { class: "callout-key" }, [el("strong", { text: "مفتاح الفهم السريع: " }), c.fiveSecondKey]) : null,
        c.trap ? el("div", { class: "callout-trap" }, [el("strong", { text: "انتبه من الفخ: " }), c.trap]) : null,
      ]));
    });
    root.appendChild(grid);
  }

  function renderFlashcards(root) {
    var all = getFiltered(PACK.flashcards);
    var list = flashOnlyReview
      ? all.filter(function (f) { return !state.mastered[f.id]; })
      : all;

    var stage = el("div", { class: "flashcard-stage" });

    var bar = el("div", { class: "exam-bar" }, [
      el("span", {
        class: "tabular",
        style: "font-size:13px;font-weight:700;",
        text: "البطاقات المعروضة: " + list.length + " · المتقن منها: " + all.filter(function (f) { return state.mastered[f.id]; }).length + "/" + all.length,
      }),
      el("button", {
        class: "btn btn-sm" + (flashOnlyReview ? " btn-primary" : ""),
        text: flashOnlyReview ? "عرض كل البطاقات" : "المراجعة فقط (غير المتقن)",
        onClick: function () {
          flashOnlyReview = !flashOnlyReview;
          flashIdx = 0;
          render();
        },
      }),
    ]);
    stage.appendChild(bar);

    if (!list.length) {
      stage.appendChild(el("div", { class: "card", style: "text-align:center;padding:36px;" }, [
        el("h3", { text: "رائع! أتقنت كل البطاقات المعروضة." }),
        el("p", { text: "جرّب الانتقال إلى «صائد الفخاخ» أو «محاكي اللجنة» لاختبار نفسك تحت الضغط." }),
        el("div", { style: "margin-top:12px;" }, [
          el("button", {
            class: "btn btn-primary",
            text: "إعادة عرض كل البطاقات",
            onClick: function () { flashOnlyReview = false; flashIdx = 0; render(); },
          }),
        ]),
      ]));
      root.appendChild(stage);
      return;
    }

    if (flashIdx >= list.length) flashIdx = 0;
    if (flashIdx < 0) flashIdx = list.length - 1;
    var card = list[flashIdx];
    var isMastered = !!state.mastered[card.id];

    var pct = Math.round(((flashIdx + 1) / list.length) * 100);
    stage.appendChild(el("div", { class: "progress-track" }, [
      el("div", { class: "progress-fill", style: "width:" + pct + "%;" }),
    ]));

    var box = el("div", {
      class: "flashcard-box",
      tabindex: "0",
      role: "button",
      "aria-label": "اضغط لقلب البطاقة",
      onClick: function () { box.classList.toggle("flipped"); },
      onKeydown: function (ev) {
        if (ev.key === " " || ev.key === "Enter") {
          ev.preventDefault();
          box.classList.toggle("flipped");
        }
      },
    }, [
      el("div", { class: "flashcard-inner" }, [
        el("div", { class: "flashcard-face" }, [
          el("div", { class: "card-meta tabular", text: (flashIdx + 1) + " / " + list.length + " · " + card.subject + " · سؤال الاسترجاع" }),
          el("div", { class: "flashcard-body", text: card.front }),
          el("div", { class: "card-meta", style: "text-align:center;", text: "اضغط على البطاقة لإظهار الإجابة" }),
        ]),
        el("div", { class: "flashcard-face flashcard-back" }, [
          el("div", { class: "card-meta", text: card.subject + " · الإجابة النموذجية" }),
          el("div", { class: "flashcard-body", text: card.back }),
          el("div", { class: "card-meta", style: "text-align:center;", text: card.hint || "اضغط للعودة للسؤال" }),
        ]),
      ]),
    ]);
    stage.appendChild(box);

    var controls = el("div", { class: "flashcard-controls" }, [
      el("div", { style: "display:flex;gap:8px;" }, [
        el("button", { class: "btn", text: "السابقة", onClick: function () { flashIdx -= 1; render(); } }),
        el("button", { class: "btn", text: "التالية", onClick: function () { flashIdx += 1; render(); } }),
      ]),
      el("div", { style: "display:flex;gap:8px;" }, [
        el("button", {
          class: "btn btn-amber",
          text: "أحتاج مراجعتها",
          onClick: function () {
            state.mastered[card.id] = false;
            saveState(state);
            flashIdx += 1;
            updateSummaryStrip();
            render();
          },
        }),
        el("button", {
          class: "btn btn-primary",
          text: isMastered ? "تم إتقانها ✓" : "أتقنتها ✓",
          onClick: function () {
            state.mastered[card.id] = true;
            saveState(state);
            flashIdx += 1;
            updateSummaryStrip();
            render();
          },
        }),
      ]),
    ]);
    stage.appendChild(controls);
    root.appendChild(stage);
  }

  function renderTraps(root) {
    var list = getFiltered(PACK.traps);
    if (!list.length) {
      root.appendChild(el("div", { class: "card" }, [el("p", { text: "لا توجد فخاخ مسجلة لهذا الفلتر — اختر «الكل»." })]));
      return;
    }
    var grid = el("div", { class: "grid-2" });
    list.forEach(function (t, i) {
      var shown = !!revealedTraps[t.id];
      grid.appendChild(el("article", { class: "card" }, [
        el("div", { class: "card-meta", text: "فخ رقم " + (i + 1) + " · " + t.subject }),
        el("h3", { text: t.title }),
        el("div", { class: "callout-trap" }, [
          el("strong", { text: "ما يقع فيه الطالب: " }),
          t.wrongBelief,
        ]),
        shown
          ? el("div", { class: "callout-key" }, [
              el("strong", { text: "الصواب العلمي: " }),
              t.truth,
              t.quickCheck ? el("div", { style: "margin-top:6px;font-weight:700;", text: "اختبار الـ 5 ثوانٍ: " + t.quickCheck }) : null,
            ])
          : el("button", {
              class: "btn btn-primary btn-sm",
              text: "اكشف التصحيح ومفتاح الحل",
              onClick: function () { revealedTraps[t.id] = true; render(); },
            }),
      ]));
    });
    root.appendChild(grid);
  }

  function renderExam(root) {
    if (!examStarted) {
      var pool = getFiltered(PACK.questions);
      var setup = el("div", { class: "card", style: "max-width:760px;margin:0 auto;padding:28px;" }, [
        el("div", { class: "card-meta", text: "محاكي اللجنة · " + PACK.shortTitleAr }),
        el("h2", { style: "font-size:24px;", text: "ابدأ امتحانًا تجريبيًا بمؤقت حقيقي وتقرير نقاط الضعف" }),
        el("p", { text: "بعد التسليم ستظهر لك الدرجة فورًا، مع تحليل دقيق لكل مادة لمعرفة المادة التي تحتاج تركيزًا الليلة، وتفسير كل إجابة مع الفخاخ الشائعة." }),
        el("div", { class: "hero-meta", style: "margin-top:10px;" }, [
          el("span", {}, ["عدد الأسئلة المختارة: ", el("strong", { text: String(pool.length) })]),
          el("span", {}, ["المادة: ", el("strong", { text: activeSubject })]),
        ]),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px;" }, [
          el("label", { style: "font-size:13px;font-weight:700;" }, [
            "مدة اللجنة: ",
            el("select", {
              style: "margin-inline-start:6px;padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:#fff;",
              onChange: function (ev) { examMinutes = Number(ev.target.value) || 20; },
            }, [
              el("option", { value: "10", selected: examMinutes === 10 ? "selected" : null, text: "10 دقائق (سريع)" }),
              el("option", { value: "15", selected: examMinutes === 15 ? "selected" : null, text: "15 دقيقة" }),
              el("option", { value: "20", selected: examMinutes === 20 ? "selected" : null, text: "20 دقيقة" }),
              el("option", { value: "25", selected: examMinutes === 25 ? "selected" : null, text: "25 دقيقة" }),
              el("option", { value: "30", selected: examMinutes === 30 ? "selected" : null, text: "30 دقيقة (لجنة كاملة)" }),
            ]),
          ]),
          el("button", { class: "btn btn-primary", text: "ابدأ اللجنة الآن", onClick: function () { startExam(); } }),
        ]),
      ]);
      root.appendChild(setup);
      return;
    }

    var answeredCount = examQuestions.filter(function (q) { return examAnswers[q.id] != null; }).length;
    var bar = el("div", { class: "exam-bar" }, [
      el("span", { class: "tabular", style: "font-size:13px;font-weight:700;", text: "تمت الإجابة: " + answeredCount + " / " + examQuestions.length }),
      !examSubmitted
        ? el("span", { id: "exam-timer-val", class: "timer-readout" + (examSecondsLeft <= 120 ? " urgent" : ""), text: formatTime(examSecondsLeft) })
        : el("span", { style: "font-size:13px;font-weight:800;color:var(--accent);", text: "انتهت اللجنة — تقريرك جاهز" }),
      !examSubmitted
        ? el("button", { class: "btn btn-primary btn-sm", text: "تسليم وتصحيح فوري", onClick: submitExam })
        : el("button", { class: "btn btn-sm", text: "لجنة جديدة", onClick: function () { examStarted = false; examSubmitted = false; render(); } }),
    ]);
    root.appendChild(bar);

    if (examSubmitted) {
      var correct = 0;
      var bySub = {};
      var wrongList = [];
      examQuestions.forEach(function (q) {
        if (!bySub[q.subject]) bySub[q.subject] = { total: 0, ok: 0 };
        bySub[q.subject].total += 1;
        if (examAnswers[q.id] === q.correctIndex) {
          correct += 1;
          bySub[q.subject].ok += 1;
        } else {
          wrongList.push(q);
        }
      });
      var pct = examQuestions.length ? Math.round((correct / examQuestions.length) * 100) : 0;

      var diagRows = Object.keys(bySub).map(function (sub) {
        var r = bySub[sub];
        var sp = Math.round((r.ok / r.total) * 100);
        return el("div", { class: "diag-row" }, [
          el("span", { text: sub }),
          el("div", { class: "progress-track" }, [
            el("div", { class: "progress-fill", style: "width:" + sp + "%;background:" + (sp >= 75 ? "var(--success)" : sp >= 50 ? "var(--amber)" : "var(--danger)") + ";" }),
          ]),
          el("span", { class: "tabular", style: "text-align:end;", text: sp + "% (" + r.ok + "/" + r.total + ")" }),
        ]);
      });

      var weakest = Object.keys(bySub).sort(function (a, b) {
        return (bySub[a].ok / bySub[a].total) - (bySub[b].ok / bySub[b].total);
      })[0];

      root.appendChild(el("div", { class: "card", style: "margin-bottom:18px;" }, [
        el("div", { class: "card-meta", text: "تقرير الأداء التشخيصي · " + PACK.shortTitleAr }),
        el("h2", { class: "tabular", style: "font-size:28px;", text: "نتيجتك: " + correct + " من " + examQuestions.length + " (" + pct + "%)" }),
        el("p", {
          text: pct >= 85
            ? "مستوى ممتاز وجاهزية عالية للامتحان! راجع الأخطاء البسيطة فقط."
            : pct >= 60
              ? "بداية قوية. ركّز الليلة على مادة: " + weakest + " لتصل للدرجة النهائية."
              : "لا تقلق — الامتحان التجريبي كشف نقاط المراجعة بوضوح. ابدأ بكبسولة الفهم في مادة: " + weakest + ".",
        }),
        el("div", { style: "margin-top:8px;" }, diagRows),
        el("div", { style: "display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;" }, [
          wrongList.length ? el("button", { class: "btn btn-amber", text: "أعد الأسئلة الغلط فقط (" + wrongList.length + ")", onClick: function () { startExam(wrongList); } }) : null,
          el("button", { class: "btn", text: "طباعة تقرير الدرجات", onClick: function () { window.print(); } }),
        ]),
      ]));
    }

    examQuestions.forEach(function (q, idx) {
      var chosen = examAnswers[q.id];
      var opts = q.options.map(function (optText, oi) {
        var cls = "option-btn";
        if (examSubmitted) {
          if (oi === q.correctIndex) cls += " correct";
          else if (oi === chosen && chosen !== q.correctIndex) cls += " wrong";
        } else if (oi === chosen) {
          cls += " selected";
        }
        return el("button", {
          class: cls,
          disabled: examSubmitted ? "disabled" : null,
          onClick: function () {
            examAnswers[q.id] = oi;
            render();
          },
        }, [
          el("strong", { class: "tabular", text: ["أ", "ب", "ج", "د"][oi] || String(oi + 1) }),
          el("span", { text: optText }),
        ]);
      });

      var feedback = examSubmitted ? el("div", { class: "feedback-box" }, [
        el("div", { style: "font-weight:800;margin-bottom:4px;color:" + (chosen === q.correctIndex ? "var(--success)" : "var(--danger)") + ";", text: chosen === q.correctIndex ? "✓ إجابة صحيحة" : "✗ الإجابة الصحيحة: " + q.options[q.correctIndex] }),
        q.explanation ? el("div", { text: "التفسير: " + q.explanation }) : null,
        q.trap ? el("div", { style: "margin-top:4px;color:var(--amber);font-weight:700;", text: "فخ شائع: " + q.trap }) : null,
        q.tip ? el("div", { style: "margin-top:4px;color:var(--ink-muted);", text: "ملاحظة: " + q.tip }) : null,
      ]) : null;

      root.appendChild(el("article", { class: "question-card" }, [
        el("div", { class: "card-meta tabular", text: "سؤال " + (idx + 1) + " من " + examQuestions.length + " · " + q.subject }),
        el("div", { class: "question-text", text: q.question }),
        el("div", { class: "options-list" }, opts),
        feedback,
      ]));
    });
  }

  function render() {
    var root = document.getElementById("studio-root");
    if (!root) return;
    root.innerHTML = "";

    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === activeMode);
    });

    var filters = document.getElementById("subject-filters");
    if (filters) {
      filters.innerHTML = "";
      var allSubs = ["الكل"].concat(PACK.subjects || []);
      allSubs.forEach(function (sub) {
        filters.appendChild(el("button", {
          class: "filter-btn" + (activeSubject === sub ? " active" : ""),
          text: sub,
          onClick: function () {
            activeSubject = sub;
            flashIdx = 0;
            if (!examSubmitted) examStarted = false;
            render();
          },
        }));
      });
    }

    if (activeMode === "concepts") renderConcepts(root);
    else if (activeMode === "flashcards") renderFlashcards(root);
    else if (activeMode === "traps") renderTraps(root);
    else if (activeMode === "exam") renderExam(root);
  }

  function init() {
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeMode = btn.getAttribute("data-mode") || "concepts";
        render();
      });
    });
    var printBtn = document.getElementById("print-btn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
    updateSummaryStrip();
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
`;

function renderGradeHtml(pack: GradePack): string {
  const printConceptsHtml = pack.concepts
    .map(
      (c, i) => `<article class="card">
        <div class="card-meta">${String(i + 1).padStart(2, "0")} · ${c.subject}</div>
        <h3>${c.title}</h3>
        <p>${c.summary}</p>
        ${c.fiveSecondKey ? `<div class="callout-key"><strong>مفتاح الحل:</strong> ${c.fiveSecondKey}</div>` : ""}
      </article>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${pack.titleAr} | استوديو مِحور للمراجعات</title>
  <link rel="stylesheet" href="../assets/studio.css" />
</head>
<body>
  <header class="studio-header">
    <div class="studio-header-inner">
      <a class="studio-brand" href="../index.html">مِحور · استوديو المراجعات</a>
      <nav class="studio-nav" aria-label="التنقل السريع">
        <a href="../index.html">كل الصفوف</a>
        <a href="../primary/grade-5.html" class="${pack.id === "grade-5" ? "active" : ""}">خامسة ابتدائي</a>
        <a href="../preparatory/prep-3.html" class="${pack.id === "prep3" ? "active" : ""}">تالتة إعدادي</a>
        <a href="../tools/night-before-planner.html">خطة ليلة الامتحان</a>
      </nav>
      <button id="print-btn" class="btn btn-primary btn-sm" type="button">طباعة ورقة A4</button>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <span class="kicker">${pack.stageAr} · نسخة أوفلاين تفاعلية جاهزة للطباعة</span>
      <h1>${pack.titleAr}</h1>
      <p>${pack.examFocusAr}. كل التقدم والنتائج تُحفظ تلقائيًا داخل جهازك بدون إنترنت أو تسجيل دخول.</p>
      <div class="hero-meta">
        <span><strong>${pack.subjects.length}</strong> مواد أساسية</span>
        <span><strong>${pack.concepts.length}</strong> كبسولات فهم</span>
        <span><strong>${pack.flashcards.length}</strong> بطاقات تقليب</span>
        <span><strong>${pack.traps.length}</strong> فخاخ امتحان</span>
        <span><strong>${pack.questions.length}</strong> سؤال متدرج بالتفسير</span>
      </div>
      <div class="hero-meta" style="margin-top:8px;">
        <span id="progress-summary"></span>
      </div>
    </section>

    <div class="studio-toolbar no-print">
      <div class="mode-tabs" role="tablist" aria-label="أوضاع المراجعة">
        <button class="mode-tab active" data-mode="concepts" type="button">كبسولة الفهم</button>
        <button class="mode-tab" data-mode="flashcards" type="button">بطاقات التقليب</button>
        <button class="mode-tab" data-mode="traps" type="button">صائد الفخاخ</button>
        <button class="mode-tab" data-mode="exam" type="button">محاكي اللجنة</button>
      </div>
      <a class="btn btn-sm" href="../tools/night-before-planner.html">رتّب جدول ليلة الامتحان</a>
    </div>

    <div id="subject-filters" class="subject-filters no-print" aria-label="تصفية حسب المادة"></div>

    <section id="studio-root" aria-live="polite"></section>

    <section class="print-only" aria-label="ملخص الطباعة">
      <h2 class="section-heading">ورقة المراجعة السريعة للطباعة — ${pack.shortTitleAr}</h2>
      <div class="grid-2">${printConceptsHtml}</div>
    </section>

    <footer class="studio-footer">
      <span>مِحور · استوديو المراجعات الذكية 2026 — يعمل أوفلاين من أي متصفح أو عبر GitHub Pages</span>
      <a href="../index.html">العودة لقائمة كل الصفوف</a>
    </footer>
  </main>

  <script>window.MIHWAR_PACK = ${escapeJsonForScript(pack)};</script>
  <script src="../assets/studio.js"></script>
</body>
</html>
`;
}

function renderIndexHtml(packs: GradePack[]): string {
  const totalQ = packs.reduce((n, p) => n + p.questions.length, 0);
  const totalFlash = packs.reduce((n, p) => n + p.flashcards.length, 0);
  const totalTraps = packs.reduce((n, p) => n + p.traps.length, 0);
  const primaryCards = packs
    .filter((p) => p.stage === "primary")
    .map(
      (p) => `<a class="card card-link" href="${p.filePath}">
        <div class="card-meta">${p.stageAr} · ${p.subjects.length} مواد · ${p.questions.length} سؤال</div>
        <h3>${p.shortTitleAr}</h3>
        <p>${p.subtitleAr}</p>
        <span class="card-cta" data-pack-status="${p.id}">افتح الاستوديو ←</span>
      </a>`,
    )
    .join("");
  const prepCards = packs
    .filter((p) => p.stage === "preparatory")
    .map(
      (p) => `<a class="card card-link" href="${p.filePath}">
        <div class="card-meta">${p.stageAr} · ${p.subjects.length} مواد · ${p.questions.length} سؤال</div>
        <h3>${p.shortTitleAr}</h3>
        <p>${p.subtitleAr}</p>
        <span class="card-cta" data-pack-status="${p.id}">افتح الاستوديو ←</span>
      </a>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>استوديو مِحور للمراجعات الذكية 2026 — ابتدائي وإعدادي</title>
  <link rel="stylesheet" href="assets/studio.css" />
</head>
<body>
  <header class="studio-header">
    <div class="studio-header-inner">
      <a class="studio-brand" href="index.html">مِحور · استوديو المراجعات</a>
      <nav class="studio-nav" aria-label="أقسام الاستوديو">
        <a href="#primary">الابتدائي</a>
        <a href="#preparatory">الإعدادي</a>
        <a href="tools/night-before-planner.html">خطة ليلة الامتحان</a>
        <a href="tools/parent-tracker.csv" download>شيت ولي الأمر</a>
      </nav>
      <a class="btn btn-primary btn-sm" href="tools/night-before-planner.html">اصنع جدولك</a>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <span class="kicker">مِحور التعليمية · موسم امتحانات 2026</span>
      <h1>مراجعات تفاعلية مختلفة لطلاب الابتدائي والإعدادي</h1>
      <p>بدل المذكرات التقليدية المكدّسة، كل صف هنا له استوديو مستقل يعمل أوفلاين من الموبايل أو اللابتوب: كبسولات فهم سريعة، بطاقات تقليب 3D لحفظ أذكى، صائد الفخاخ اللي بيقع فيها أغلب الطلاب، محاكي لجنة بمؤقت وتقرير نقاط الضعف، وورقة A4 جاهزة للطباعة.</p>
      <div class="hero-meta">
        <span><strong>6</strong> صفوف دراسية كاملة</span>
        <span><strong>${totalQ}</strong> سؤالًا بالتفسير الكامل</span>
        <span><strong>${totalFlash}</strong> بطاقة تقليب ذكية</span>
        <span><strong>${totalTraps}</strong> فخ امتحاني شائع</span>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#primary">ابدأ بالمرحلة الابتدائية</a>
        <a class="btn" href="#preparatory">المرحلة الإعدادية</a>
        <a class="btn btn-amber" href="tools/night-before-planner.html">مولّد خطة ليلة الامتحان</a>
      </div>
    </section>

    <h2 id="primary" class="section-heading">المرحلة الابتدائية (الثالث · الرابع · الخامس)</h2>
    <div class="grid-3">${primaryCards}</div>

    <h2 id="preparatory" class="section-heading">المرحلة الإعدادية (الأول · الثاني · الشهادة الإعدادية)</h2>
    <div class="grid-3">${prepCards}</div>

    <h2 class="section-heading">أدوات إضافية للطلاب وأولياء الأمور</h2>
    <div class="grid-2">
      <a class="card card-link" href="tools/night-before-planner.html">
        <div class="card-meta">أداة تفاعلية · طباعة A4</div>
        <h3>مولّد خطة ليلة الامتحان</h3>
        <p>أدخل عدد الساعات المتاحة اليوم ومستواك في كل مادة، وسيولّد لك جدول بومودورو ذكي يعطي وزنًا أكبر للمواد التي تحتاج تركيزًا.</p>
        <span class="card-cta">افتح المولّد ←</span>
      </a>
      <a class="card card-link" href="tools/parent-tracker.csv" download>
        <div class="card-meta">ملف Excel / CSV · UTF-8</div>
        <h3>شيت متابعة ولي الأمر والمعلم</h3>
        <p>جدول جاهز لتسجيل نتائج اللجان التجريبية ونقاط الضعف وخطة المراجعة لكل طالب عبر الصفوف الستة.</p>
        <span class="card-cta">تحميل ملف المتابعة ←</span>
      </a>
    </div>

    <footer class="studio-footer">
      <span>مِحور · استوديو المراجعات الذكية 2026 — مجاني ومفتوح، جاهز للرفع المباشر على GitHub Pages</span>
      <span>لا يحتاج خادمًا أو إنترنت بعد التحميل</span>
    </footer>
  </main>

  <script>
    (function () {
      document.querySelectorAll("[data-pack-status]").forEach(function (el) {
        var id = el.getAttribute("data-pack-status");
        try {
          var raw = localStorage.getItem("mihwar_exam_studio_" + id);
          if (!raw) return;
          var st = JSON.parse(raw);
          if (st.bestScore != null) {
            el.textContent = "افتح الاستوديو (أعلى نتيجة: " + st.bestScore + "%) ←";
          }
        } catch (e) {}
      });
    })();
  </script>
</body>
</html>
`;
}

function renderPlannerHtml(): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>مولّد خطة ليلة الامتحان | استوديو مِحور</title>
  <link rel="stylesheet" href="../assets/studio.css" />
</head>
<body>
  <header class="studio-header">
    <div class="studio-header-inner">
      <a class="studio-brand" href="../index.html">مِحور · استوديو المراجعات</a>
      <nav class="studio-nav">
        <a href="../index.html">كل الصفوف</a>
        <a href="../primary/grade-5.html">خامسة ابتدائي</a>
        <a href="../preparatory/prep-3.html">تالتة إعدادي</a>
      </nav>
      <button class="btn btn-primary btn-sm" type="button" onclick="window.print()">طباعة الجدول A4</button>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <span class="kicker">أداة تنظيم ذكية · تعمل أوفلاين</span>
      <h1>مولّد خطة ليلة الامتحان بنظام البومودورو الذكي</h1>
      <p>بدل المذاكرة العشوائية، اكتب عدد الساعات المتاحة اليوم وحدّد مستواك في كل مادة، وسيبني لك الجدول خطة متوازنة تعطي وقتًا أكبر للمادة الأضعف مع استراحات قصيرة.</p>
    </section>

    <div class="grid-2 no-print" style="margin-bottom:20px;">
      <section class="card">
        <h3>إعدادات اليوم</h3>
        <label style="font-size:13px;font-weight:700;">اسم الطالب (اختياري)
          <input id="student-name" type="text" placeholder="مثال: يوسف أحمد" style="width:100%;margin-top:6px;padding:9px 12px;border:1px solid var(--border-strong);border-radius:10px;" />
        </label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <label style="font-size:13px;font-weight:700;">ساعات المذاكرة المتاحة
            <input id="hours-avail" type="number" min="1" max="10" value="4" style="width:100%;margin-top:6px;padding:9px 12px;border:1px solid var(--border-strong);border-radius:10px;" />
          </label>
          <label style="font-size:13px;font-weight:700;">ساعة البداية
            <input id="start-time" type="time" value="16:00" style="width:100%;margin-top:6px;padding:9px 12px;border:1px solid var(--border-strong);border-radius:10px;" />
          </label>
        </div>
        <button id="gen-btn" class="btn btn-primary" type="button">ولّد خطة المذاكرة الآن</button>
      </section>

      <section class="card">
        <h3>مستواك الحالي في كل مادة</h3>
        <div id="subjects-config" style="display:grid;gap:8px;"></div>
      </section>
    </div>

    <section class="card" id="plan-output"></section>
  </main>

  <script>
    (function () {
      var subs = [
        { name: "اللغة العربية", level: "mid" },
        { name: "الرياضيات", level: "weak" },
        { name: "اللغة الإنجليزية", level: "mid" },
        { name: "العلوم", level: "weak" },
        { name: "الدراسات الاجتماعية", level: "strong" },
        { name: "تكنولوجيا المعلومات / الحاسب", level: "strong" }
      ];

      function renderSubs() {
        var box = document.getElementById("subjects-config");
        box.innerHTML = "";
        subs.forEach(function (s, i) {
          var row = document.createElement("div");
          row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--border);padding-bottom:6px;";
          row.innerHTML = '<span style="font-size:13px;font-weight:700;">' + s.name + '</span>';
          var sel = document.createElement("select");
          sel.style.cssText = "padding:6px 10px;border-radius:8px;border:1px solid var(--border-strong);background:#fff;font-size:12px;font-weight:700;";
          [["weak", "يحتاج تركيزًا كبيرًا"], ["mid", "متوسط"], ["strong", "قوي (مراجعة سريعة)"]].forEach(function (o) {
            var opt = document.createElement("option");
            opt.value = o[0];
            opt.textContent = o[1];
            if (s.level === o[0]) opt.selected = true;
            sel.appendChild(opt);
          });
          sel.addEventListener("change", function () { subs[i].level = sel.value; });
          row.appendChild(sel);
          box.appendChild(row);
        });
      }

      function addMinutes(timeStr, add) {
        var parts = timeStr.split(":").map(Number);
        var total = parts[0] * 60 + parts[1] + add;
        var h = Math.floor(total / 60) % 24;
        var m = total % 60;
        var suffix = h >= 12 ? "م" : "ص";
        var h12 = h % 12 === 0 ? 12 : h % 12;
        return h12 + ":" + String(m).padStart(2, "0") + " " + suffix;
      }

      function generate() {
        var hours = Math.max(1, Math.min(10, Number(document.getElementById("hours-avail").value) || 4));
        var start = document.getElementById("start-time").value || "16:00";
        var name = document.getElementById("student-name").value.trim();
        var totalBlocks = Math.floor((hours * 60) / 35); // 25 min focus + 10 min rest
        var weight = { weak: 3, mid: 2, strong: 1 };
        var pool = [];
        subs.forEach(function (s) {
          for (var w = 0; w < weight[s.level]; w++) pool.push(s);
        });

        var tasks = [
          "كبسولة الفهم + استخراج مفتاح الحل",
          "بطاقات التقليب 3D (استرجاع نشط)",
          "صائد الفخاخ وتجنب الأخطاء الشائعة",
          "حل 5 أسئلة في محاكي اللجنة"
        ];

        var out = document.getElementById("plan-output");
        var html = '<div class="card-meta">خطة مخصصة' + (name ? " · " + name : "") + '</div>';
        html += '<h2 style="margin:4px 0 12px;">جدول اليوم: ' + totalBlocks + ' جلسات تركيز (25 دقيقة مذاكرة + 10 دقائق راحة)</h2>';
        html += '<div style="display:grid;gap:8px;">';
        var cursor = 0;
        for (var i = 0; i < totalBlocks; i++) {
          var sub = pool[i % pool.length];
          var task = tasks[i % tasks.length];
          var from = addMinutes(start, cursor);
          var to = addMinutes(start, cursor + 25);
          cursor += 35;
          html += '<label style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:#fafcfb;">' +
            '<span style="display:flex;align-items:center;gap:10px;"><input type="checkbox" /> <strong>' + sub.name + '</strong> <span style="color:var(--ink-muted);font-size:13px;">— ' + task + '</span></span>' +
            '<span class="tabular" style="font-size:12px;font-weight:800;color:var(--accent);white-space:nowrap;">' + from + ' - ' + to + '</span>' +
          '</label>';
        }
        html += '</div><div class="callout-key" style="margin-top:12px;"><strong>قاعدة ذهبية:</strong> أغلق أي إشعارات خلال الـ 25 دقيقة، واشرب ماءً وقم بحركة خفيفة خلال الـ 10 دقائق راحة.</div>';
        out.innerHTML = html;
      }

      renderSubs();
      generate();
      document.getElementById("gen-btn").addEventListener("click", generate);
    })();
  </script>
</body>
</html>
`;
}

const PARENT_CSV = `\uFEFFالمرحلة,الصف الدراسي,المادة,تاريخ المراجعة,درجة محاكي اللجنة (%),نسبة إتقان البطاقات (%),أهم فخ تم كشفه,ملاحظة ولي الأمر,جاهز للامتحان؟
المرحلة الابتدائية,الثالث الابتدائي,اللغة العربية,,,,,,
المرحلة الابتدائية,الثالث الابتدائي,الرياضيات,,,,,,
المرحلة الابتدائية,الثالث الابتدائي,Connect 3,,,,,,
المرحلة الابتدائية,الرابع الابتدائي,اللغة العربية,,,,,,
المرحلة الابتدائية,الرابع الابتدائي,الرياضيات,,,,,,
المرحلة الابتدائية,الرابع الابتدائي,العلوم,,,,,,
المرحلة الابتدائية,الرابع الابتدائي,الدراسات الاجتماعية,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,اللغة العربية,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,Connect 5,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,الرياضيات,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,العلوم,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,الدراسات الاجتماعية,,,,,,
المرحلة الابتدائية,الخامس الابتدائي,ICT,,,,,,
المرحلة الإعدادية,الأول الإعدادي,المواد الست,,,,,,
المرحلة الإعدادية,الثاني الإعدادي,المواد الست,,,,,,
المرحلة الإعدادية,الثالث الإعدادي (الشهادة),المواد الست,,,,,,
`;

const README_AR = `# استوديو مِحور للمراجعات الذكية 2026 (ابتدائي وإعدادي)

هذه الحزمة جاهزة تمامًا للعمل **أوفلاين** أو للرفع المباشر على **GitHub Pages** بدون أي أدوات بناء أو تثبيت.

## محتويات الحزمة
- \`index.html\` — الصفحة الرئيسية للاستوديو لاختيار المرحلة والصف.
- \`primary/\` — مراجعات المرحلة الابتدائية:
  - \`grade-3.html\` (الصف الثالث الابتدائي)
  - \`grade-4.html\` (الصف الرابع الابتدائي)
  - \`grade-5.html\` (الصف الخامس الابتدائي — 6 مواد كاملة)
- \`preparatory/\` — مراجعات المرحلة الإعدادية:
  - \`prep-1.html\` (الصف الأول الإعدادي)
  - \`prep-2.html\` (الصف الثاني الإعدادي)
  - \`prep-3.html\` (الصف الثالث الإعدادي — الشهادة الإعدادية)
- \`tools/night-before-planner.html\` — مولّد خطة ليلة الامتحان بنظام البومودورو (قابل للطباعة A4).
- \`tools/parent-tracker.csv\` — جدول Excel/CSV لولي الأمر والمعلم لمتابعة الدرجات.
- \`assets/\` — ملفات التصميم (\`studio.css\`) ومحرك التفاعل (\`studio.js\`).

## كيف تستخدمها فورًا؟
1. فك ضغط ملف الـ ZIP.
2. افتح \`index.html\` بأي متصفح على الكمبيوتر أو الموبايل (لا تحتاج إنترنت).

## كيف ترفعها على GitHub وتنشرها للناس مجانًا؟
1. أنشئ مستودعًا جديدًا على GitHub (مثلاً \`mihwar-exam-revisions\`) أو ضع المجلد داخل موقعك الحالي.
2. ارفع الملفات والمجلدات كلها كما هي (\`index.html\`، \`assets/\`، \`primary/\`، \`preparatory/\`، \`tools/\`).
3. ادخل **Settings → Pages → Build and deployment → Branch: main / (root) → Save**.
4. خلال دقيقة ستحصل على رابط مجاني مباشر تشاركه مع كل الطلاب وأولياء الأمور!
`;

// Write everything cleanly
ensureDir(path.join(OUT_DIR, "assets"));
ensureDir(path.join(OUT_DIR, "primary"));
ensureDir(path.join(OUT_DIR, "preparatory"));
ensureDir(path.join(OUT_DIR, "tools"));

fs.writeFileSync(path.join(OUT_DIR, "assets/studio.css"), STUDIO_CSS, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "assets/studio.js"), STUDIO_JS, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "index.html"), renderIndexHtml(allPacks), "utf8");
fs.writeFileSync(path.join(OUT_DIR, "tools/night-before-planner.html"), renderPlannerHtml(), "utf8");
fs.writeFileSync(path.join(OUT_DIR, "tools/parent-tracker.csv"), PARENT_CSV, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "README_AR.md"), README_AR, "utf8");

for (const pack of allPacks) {
  fs.writeFileSync(path.join(OUT_DIR, pack.filePath), renderGradeHtml(pack), "utf8");
  console.log(
    `Built ${pack.filePath}: ${pack.subjects.length} subjects, ${pack.concepts.length} concepts, ${pack.flashcards.length} flashcards, ${pack.traps.length} traps, ${pack.questions.length} questions`,
  );
}
console.log(
  `TOTAL: ${allPacks.length} packs | ${allPacks.reduce((n, p) => n + p.questions.length, 0)} questions | ${allPacks.reduce((n, p) => n + p.flashcards.length, 0)} flashcards | ${allPacks.reduce((n, p) => n + p.traps.length, 0)} traps | ${allPacks.reduce((n, p) => n + p.concepts.length, 0)} concepts`,
);
