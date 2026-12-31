export const en = {
  meta: {
    title: "Alibek — Software Engineer",
    description: "Portfolio of Alibek, a Software Engineer from Uzbekistan building modern web and mobile products.",
  },
  a11y: { story: "Story chapters", skip: "Skip to content", language: "Language", mainNav: "Main navigation", footerNav: "Footer navigation", backToTop: "Back to top" },
  nav: { about: "About", work: "Work", contact: "Contact" },
  story: {
    cover: { text: "Software Engineer from Uzbekistan. This is how I work.", start: "See the process", contact: "Get in touch" },
    steps: [
      { title: "Understand", text: "First I understand the problem. Only then do I think about a solution." },
      { title: "Plan", text: "Before I write code, I decide how it should be structured." },
      { title: "Build", text: "I start with small parts and connect them into one system." },
      { title: "Check", text: "I don't call it finished until I have checked that it works." },
    ],
    tools: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Git", "GitHub"],
    read: "Read about the project",
    about: { title: "About me", text: "I'm Alibek. I started programming in 2022 and have around one year of experience building web and digital products. My focus is frontend engineering." },
    next: { title: "The next project", text: "If you have a project or a position to discuss, write to me." },
  },
  work: { illustrative: "Drawings, not app screenshots.", live: "Live site" },
  project: { task: "Task", solution: "Solution", result: "Result", stack: "Technologies", backToWork: "Back to work", nextProject: "Next project" },
  contact: {
    copy: "Copy email",
    copied: "Copied",
    copyFallback: "Email selected. Copy it by hand.",
  },
};

export type Dictionary = typeof en;

export const uz: Dictionary = {
  meta: {
    title: "Alibek — Dasturiy ta'minot muhandisi",
    description: "Alibek portfoliosi: zamonaviy veb va mobil mahsulotlar yaratuvchi O'zbekistonlik dasturiy ta'minot muhandisi.",
  },
  a11y: { story: "Hikoya boblari", skip: "Mazmunga o'tish", language: "Til", mainNav: "Asosiy navigatsiya", footerNav: "Pastki navigatsiya", backToTop: "Tepaga qaytish" },
  nav: { about: "Men haqimda", work: "Ishlar", contact: "Aloqa" },
  story: {
    cover: { text: "O'zbekistonlik dasturiy ta'minot muhandisi. Mana, men qanday ishlayman.", start: "Jarayonni ko'rish", contact: "Bog'lanish" },
    steps: [
      { title: "Tushunish", text: "Avval muammoni tushunaman, keyin yechim haqida o'ylayman." },
      { title: "Loyihalash", text: "Kod yozishdan oldin tuzilishini aniqlayman." },
      { title: "Qurish", text: "Kichik qismlardan boshlab, ularni bir tizimga ulayman." },
      { title: "Tekshirish", text: "Ishlayotganini tekshirmaguncha tugadi demayman." },
    ],
    tools: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Git", "GitHub"],
    read: "Loyiha haqida o'qish",
    about: { title: "Men haqimda", text: "Men Alibek. Dasturlashni 2022-yilda boshlaganman, veb va raqamli mahsulotlar yaratishda taxminan bir yillik tajribam bor. Asosiy yo'nalishim frontend." },
    next: { title: "Keyingi loyiha", text: "Muhokama qiladigan loyihangiz yoki ish taklifingiz bo'lsa, menga yozing." },
  },
  work: { illustrative: "Chizma, ilova skrinshoti emas.", live: "Jonli sayt" },
  project: { task: "Vazifa", solution: "Yechim", result: "Natija", stack: "Texnologiyalar", backToWork: "Ishlarga qaytish", nextProject: "Keyingi loyiha" },
  contact: {
    copy: "Emailni nusxalash",
    copied: "Nusxalandi",
    copyFallback: "Email belgilandi. Uni qo'lda nusxalang.",
  },
};
