import type { Language } from "./languages";

const programOverviews: Record<Language, readonly [answer: string, ...questions: string[]]> = {
  de: ["Hier findest du unsere Programme, die dich beim Einstieg in Arbeit oder Ausbildung unterstützen.",
    "Welche Kurse bietet ihr an?", "Welche Kurse gibt es?", "Welche Kurse sind verfügbar?", "Welche Kurse bieten Sie an?"],
  en: ["Here are our programs to help you get started in work or vocational training.",
    "What courses do you offer?", "Which courses do you offer?", "What courses are available?", "What programs do you offer?"],
  uk: ["Тут зібрані наші програми, які допоможуть тобі знайти роботу або розпочати професійне навчання.",
    "Які курси ви пропонуєте?", "Які курси у вас доступні?", "Які курси у вас є?", "Які курси ви маєте?", "Які курси доступні?"],
  ar: ["هنا تجد برامجنا التي تساعدك على دخول سوق العمل أو بدء التدريب المهني.",
    "ما الدورات التي تقدمونها؟", "ما هي الدورات المتاحة؟", "ما الدورات المتاحة؟"],
  prs: ["در این صفحه برنامه‌هایی را می‌بینی که به تو برای شروع کار یا آموزش حرفه‌ای کمک می‌کنند.",
    "چه کورس‌هایی ارائه می‌دهید؟", "چه کورس‌هایی دارید؟", "چه کورس‌هایی موجود است؟"],
  ru: ["Здесь собраны наши программы, которые помогут найти работу или начать профессиональное обучение.",
    "Какие курсы вы предлагаете?", "Какие курсы у вас есть?", "Какие курсы доступны?", "Какие у вас есть курсы?"],
  tr: ["İşe veya mesleki eğitime başlamana yardımcı olan programlarımızı burada bulabilirsin.",
    "Hangi kursları sunuyorsunuz?", "Hangi kurslar var?", "Hangi kurslar mevcut?"],
  kmr: ["Li vir tu bernameyên me yên ji bo destpêkirina kar an perwerdehiya pîşeyî dibînî.",
    "Hûn kîjan kursan pêşkêş dikin?", "Kîjan kurs hene?"],
  fr: ["Voici nos programmes pour t’aider à trouver un emploi ou à commencer une formation professionnelle.",
    "Quels cours proposez-vous ?", "Quels cours sont disponibles ?", "Quelles formations proposez-vous ?"],
  hy: ["Այստեղ կգտնես մեր ծրագրերը, որոնք օգնում են սկսել աշխատանք կամ մասնագիտական ուսուցում։",
    "Ի՞նչ դասընթացներ եք առաջարկում։", "Ի՞նչ դասընթացներ կան։"],
};

const workOverviews: Record<Language, readonly [answer: string, ...questions: string[]]> = {
  de: ["Auf der Partnerseite findest du unsere Partnerbetriebe für Praktika, Ausbildung und Jobs.", "Arbeit", "Job", "Jobs", "Arbeit finden", "Ich suche Arbeit"],
  en: ["Find our partner employers for internships, vocational training, and jobs on the Partners page.", "Work", "Job", "Jobs", "Find a job", "I'm looking for work"],
  uk: ["На сторінці партнерів знайдеш компанії, які пропонують стажування, професійне навчання та роботу.", "Робота", "Шукаю роботу", "Знайти роботу", "Вакансії"],
  ar: ["تجد في صفحة الشركاء جهات العمل التي توفر فرص التدريب والعمل.", "عمل", "العمل", "وظيفة", "وظائف", "البحث عن عمل"],
  prs: ["در صفحۀ شرکا می‌توانی کارفرمایان همکار ما برای کارآموزی، آموزش حرفه‌ای و کار را پیدا کنی.", "کار", "وظیفه", "پیدا کردن کار", "دنبال کار هستم"],
  ru: ["На странице партнёров собраны компании, которые предлагают стажировки, профессиональное обучение и работу.", "Работа", "Ищу работу", "Найти работу", "Вакансии"],
  tr: ["Staj, mesleki eğitim ve iş fırsatları sunan iş ortaklarımızı bu sayfada bulabilirsin.", "İş", "İş arıyorum", "İş bulmak", "İş ilanları"],
  kmr: ["Li rûpela hevkaran tu dikarî şîrketên hevkar ji bo staj, perwerdehiya pîşeyî û kar bibînî.", "Kar", "Ez li kar digerim", "Kar peyda kirin"],
  fr: ["La page Partenaires présente nos entreprises partenaires pour les stages, la formation professionnelle et l’emploi.", "Travail", "Emploi", "Recherche d’emploi", "Je cherche du travail"],
  hy: ["Գործընկերների էջում կգտնես ընկերություններ, որոնք առաջարկում են պրակտիկա, մասնագիտական ուսուցում և աշխատանք։", "Աշխատանք", "Աշխատանք եմ փնտրում", "Թափուր աշխատատեղեր"],
};

function normalizeQuestion(question: string) {
  return question.normalize("NFKC").toLowerCase().replace(/\u0307/g, "").replace(/\p{P}/gu, " ").replace(/\s+/gu, " ").trim();
}

const shortcuts = [
  { href: "/massnahmen", overviews: programOverviews },
  { href: "/partner", overviews: workOverviews },
];

export function getAssistantShortcut(question: string, language: Language) {
  const normalized = normalizeQuestion(question);
  const shortcut = shortcuts.find(({ overviews }) => Object.values(overviews).some(([, ...questions]) =>
    questions.some((example) => normalizeQuestion(example) === normalized),
  ));
  if (shortcut) return { href: shortcut.href, answer: shortcut.overviews[language][0] };
}
