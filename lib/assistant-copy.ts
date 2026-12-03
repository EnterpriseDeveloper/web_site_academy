import type { Language } from "./languages";

export const assistantHelpPrompt: Record<Language, string> = {
  de: "Brauchst du Hilfe?",
  en: "Need help?",
  uk: "Потрібна допомога?",
  ar: "هل تحتاج إلى مساعدة؟",
  prs: "به کمک نیاز دارید؟",
  ru: "Нужна помощь?",
  tr: "Yardıma ihtiyacın var mı?",
  kmr: "Pêdiviya te bi alîkariyê heye?",
  fr: "Besoin d’aide ?",
  hy: "Օգնության կարիք ունե՞ս։",
};

type AssistantCopy = readonly [
  title: string, subtitle: string, greeting: string, placeholder: string, send: string, close: string,
  courses: string, locations: string, consultation: string, source: string, phone: string, contact: string,
  handoff: string, noAnswer: string, unavailable: string, waiting: string,
];

export const assistantCopy: Record<Language, AssistantCopy> = {
  de: [
    "KI-Assistent", "Antwortet in 10 Sprachen",
    "Hallo! Ich bin der KI-Assistent der Bildungsakademie Kiel. Wie kann ich dir heute helfen?",
    "Frage stellen (z. B. Kurse, AVGS) …", "Nachricht senden", "Chat minimieren",
    "Deutschkurse", "Standorte & Zeiten", "Beratung vereinbaren", "Zur passenden Seite", "Jetzt anrufen", "Zum Kontakt",
    "Möchtest du persönlich mit unserem Team sprechen?",
    "Dazu finde ich auf unserer Website keine sichere Antwort. Ruf uns an oder vereinbare eine Beratung. Unser Team kann dir die Frage genau beantworten.",
    "Der Chat ist gerade nicht erreichbar. Bitte versuche es später erneut.", "Ich suche auf der Website …",
  ],
  en: [
    "AI assistant", "Answers in 10 languages", "Hi! I’m the Bildungsakademie Kiel AI assistant. How can I help today?",
    "Ask a question (e.g. courses, AVGS) …", "Send message", "Minimize chat",
    "German courses", "Locations & hours", "Arrange a consultation", "Open relevant page", "Call now", "Contact",
    "Would you like to speak with our team?", "I couldn’t find a reliable answer on our website. Call us or arrange a consultation for an accurate answer from our team.",
    "The chat is temporarily unavailable. Please try again later.", "Searching the website …",
  ],
  uk: [
    "ШІ-помічник", "Відповідає 10 мовами", "Привіт! Я ШІ-помічник Bildungsakademie Kiel. Чим можу допомогти?",
    "Запитай про курси, AVGS тощо …", "Надіслати", "Згорнути чат",
    "Курси німецької", "Адреси й години роботи", "Домовитися про консультацію", "Відкрити сторінку", "Зателефонувати", "Контакти",
    "Хочеш поговорити з нашою командою?", "Я не знайшов точної відповіді на сайті. Зателефонуй нам або домовся про консультацію, і наша команда відповість на твоє запитання.",
    "Чат тимчасово недоступний. Спробуй пізніше.", "Шукаю на сайті …",
  ],
  ar: [
    "مساعد الذكاء الاصطناعي", "يجيب بعشر لغات", "مرحبًا! أنا مساعد أكاديمية التعليم في كيل. كيف يمكنني مساعدتك؟",
    "اكتب سؤالًا عن الدورات أو AVGS …", "إرسال", "تصغير الدردشة",
    "دورات الألمانية", "المواقع وأوقات العمل", "ترتيب استشارة", "افتح الصفحة ذات الصلة", "اتصل الآن", "جهات الاتصال",
    "هل ترغب في التحدث مع فريقنا؟", "لم أجد إجابة موثوقة على موقعنا. اتصل بنا أو احجز استشارة لتحصل على إجابة دقيقة من فريقنا.",
    "الدردشة غير متاحة مؤقتًا. أعِد المحاولة لاحقًا.", "أبحث في الموقع …",
  ],
  prs: [
    "دستیار هوش مصنوعی", "به ده زبان پاسخ می‌دهد", "سلام! من دستیار هوش مصنوعی اکادمی آموزشی کیل هستم. چگونه کمک کنم؟",
    "دربارهٔ کورس‌ها یا AVGS بپرسید …", "فرستادن پیام", "کوچک کردن گفتگو",
    "کورس‌های آلمانی", "آدرس‌ها و ساعات کاری", "هماهنگی مشاوره", "باز کردن صفحهٔ مربوط", "همین حالا تماس بگیرید", "تماس با ما",
    "می‌خواهید با تیم ما صحبت کنید؟", "در وب‌سایت ما پاسخ دقیقی پیدا نکردم. با ما تماس بگیرید یا برای مشاوره وقت بگیرید تا تیم ما پاسخ دقیقی بدهد.",
    "گفتگو فعلاً در دسترس نیست. لطفاً بعداً دوباره کوشش کنید.", "در حال جستجو در وب‌سایت …",
  ],
  ru: [
    "ИИ-помощник", "Отвечает на 10 языках", "Привет! Я ИИ-помощник Bildungsakademie Kiel. Чем могу помочь?",
    "Напиши вопрос о курсах, AVGS и т. д. …", "Отправить", "Свернуть чат",
    "Курсы немецкого", "Адреса и часы работы", "Договориться о консультации", "Открыть страницу", "Позвонить", "Контакты",
    "Хочешь поговорить с нашей командой?", "На сайте я не нашёл точного ответа. Позвони нам или запишись на консультацию, и наша команда ответит на твой вопрос.",
    "Чат временно недоступен. Попробуй позже.", "Ищу на сайте …",
  ],
  tr: [
    "Yapay zekâ asistanı", "10 dilde yanıt verir", "Merhaba! Ben Bildungsakademie Kiel’in yapay zekâ asistanıyım. Nasıl yardımcı olabilirim?",
    "Kurslar veya AVGS hakkında sor …", "Gönder", "Sohbeti küçült",
    "Almanca kursları", "Adresler ve çalışma saatleri", "Danışma randevusu al", "İlgili sayfayı aç", "Hemen ara", "İletişim",
    "Ekibimizle görüşmek ister misin?", "Web sitemizde kesin bir yanıt bulamadım. Ekibimizden net bir yanıt almak için bizi ara veya danışma randevusu al.",
    "Sohbet geçici olarak kullanılamıyor. Lütfen daha sonra tekrar dene.", "Sitede arıyorum …",
  ],
  kmr: [
    "Alîkarê AI", "Bi 10 zimanan bersiv dide", "Silav! Ez alîkarê Bildungsakademie Kiel im. Ez çawa dikarim alîkarî bikim?",
    "Li ser kursan an AVGS bipirse …", "Bişîne", "Danûstandinê biçûk bike",
    "Kursên almanî", "Navnîşan û dem", "Ji bo şêwirmendiyê biaxive", "Rûpelê veke", "Niha telefon bike", "Têkilî",
    "Dixwazî bi tîma me re biaxivî?", "Min li malpera me bersiveke pêbawer nedît. Ji bo bersiveke rast, telefonî me bike an jî demeke şêwirmendiyê bi tîma me re saz bike.",
    "Danûstandin niha ne berdest e. Ji kerema xwe paşê dîsa biceribîne.", "Li malperê digerim …",
  ],
  fr: [
    "Assistant IA", "Répond en 10 langues", "Bonjour ! Je suis l’assistant de la Bildungsakademie Kiel. Comment puis-je t’aider ?",
    "Pose ta question (cours, AVGS, etc.) …", "Envoyer", "Réduire le chat",
    "Cours d’allemand", "Adresses et horaires", "Organiser un entretien", "Ouvrir la page", "Appeler", "Contact",
    "Souhaites-tu parler à notre équipe ?", "Je n’ai pas trouvé de réponse fiable sur notre site. Appelle-nous ou prends rendez-vous pour obtenir une réponse précise de notre équipe.",
    "Le chat est temporairement indisponible. Réessaie plus tard.", "Je cherche sur le site …",
  ],
  hy: [
    "ԱԲ օգնական", "Պատասխանում է 10 լեզվով", "Բարև՛։ Ես Bildungsakademie Kiel-ի ԱԲ օգնականն եմ։ Ինչո՞վ կարող եմ օգնել։",
    "Հարցրու դասընթացների կամ AVGS-ի մասին …", "Ուղարկել", "Փոքրացնել զրույցը",
    "Գերմաներենի դասընթացներ", "Հասցեներ և ժամեր", "Պայմանավորվել խորհրդատվության համար", "Բացել էջը", "Զանգահարել", "Կապ",
    "Կցանկանա՞ս խոսել մեր թիմի հետ։", "Մեր կայքում հստակ պատասխան չգտա։ Զանգահարիր մեզ կամ պայմանավորվիր խորհրդատվության համար՝ մեր թիմից ճշգրիտ պատասխան ստանալու համար։",
    "Զրույցը ժամանակավորապես անհասանելի է։ Փորձի՛ր ավելի ուշ։", "Որոնում եմ կայքում …",
  ],
};
