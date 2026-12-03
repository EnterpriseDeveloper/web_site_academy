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

function normalizeQuestion(question: string) {
  return question.normalize("NFKC").toLowerCase().replace(/\p{P}/gu, " ").replace(/\s+/gu, " ").trim();
}

export function getProgramOverview(question: string, language: Language) {
  const [answer] = programOverviews[language];
  const normalized = normalizeQuestion(question);
  return Object.values(programOverviews).some(([, ...questions]) =>
    questions.some((example) => normalizeQuestion(example) === normalized),
  ) ? answer : undefined;
}
