import type { Lang } from "@/lib/i18n";

const uz = {
  title: "Alibek | Biznesingizga mos sayt va ilovalar",
  description: "Tayyor kalit sizning eshigingizni ochmaydi. Sayt, ilova va Telegram botni aynan sizning biznesingiz uchun yasayman.",
  nav: { work: "Ishlar", write: "Yozish" },
  cover: { title: "Tayyor kalit sizning eshigingizni ochmaydi", text: "Har biznesning mijozi boshqa. Sayt va ilovani aynan sizniki uchun yasayman.", cta: "Loyihani muhokama qilish", work: "Ishlarni ko‘rish" },
  pins: ["Mijozingiz kim?", "U nima izlaydi?", "Nima uni to‘xtatadi?", "Nimaga ishonadi?", "Sizga qanday yozadi?"],
  steps: [
    { title: "Avval qulfni o‘rganaman", text: "Har bir shtift bitta savol. Javobi faqat sizning biznesingizda bor." },
    { title: "Shakl javoblardan chiqadi", text: "Nima kerak, nima ortiqcha, shu chiziqda ko‘rinadi. Ishni boshlashdan oldin uni siz bilan kelishamiz." },
    { title: "Keyin aynan shuni yasayman", text: "Ortiqchasini olib tashlayman. Faqat ishlaydigan qismi qoladi." },
    { title: "Har bir tishini sinayman", text: "Bittasi mos kelmasa ham, eshik ochilmaydi." },
    { title: "Mana endi kirishadi", text: "Mijoz keldi, tushundi va yozdi. Sayt aynan shuning uchun kerak." },
  ],
  work: { title: "Har biri o‘z eshigi uchun", text: "Men yasagan ishlar. Nomi boshqa, kaliti ham boshqa." },
  make: [["Veb-sayt", "Kompaniya, do‘kon yoki xizmatingiz uchun"], ["Mobil ilova", "Android va iPhone uchun"], ["Telegram bot", "Buyurtma va savollarni qabul qiladi"]],
  end: { title: "Bu kalit hali kesilmagan", text: "Biznesingiz nomini yozing. Har harf bitta tish kesadi.", field: "Biznesingiz nomi", button: "Alibekka yozish", ready: "Bu sizning kalitingiz" },
  mail: { subject: "Yangi loyiha", body: "Assalomu alaykum, Alibek.\n\nBiznesim: ", more: "\nMenga kerak: " },
  top: "Boshiga qaytish",
};

const en: typeof uz = {
  title: "Alibek | Websites and apps made to fit your business",
  description: "A ready-made key won't open your door. I build websites, apps and Telegram bots for one business at a time: yours.",
  nav: { work: "Work", write: "Write" },
  cover: { title: "A ready-made key won’t open your door", text: "Every business has different customers. I build websites and apps to fit yours.", cta: "Discuss a project", work: "See the work" },
  pins: ["Who is your customer?", "What do they want?", "What stops them?", "What do they trust?", "How do they reach you?"],
  steps: [
    { title: "First I study the lock", text: "Each pin is a question. Only your business has the answers." },
    { title: "The answers give the shape", text: "This line shows what is needed and what is not. We agree on it before the work starts." },
    { title: "Then I make exactly that", text: "I cut away the rest. Only the part that works stays." },
    { title: "I test every tooth", text: "If even one is off, the door stays shut." },
    { title: "Now they come in", text: "A customer arrived, understood and wrote to you. That is what a website is for." },
  ],
  work: { title: "Each one made for its own door", text: "Work I have built. Different name, different key." },
  make: [["Website", "For your company, shop or service"], ["Mobile app", "For Android and iPhone"], ["Telegram bot", "Takes orders and answers questions"]],
  end: { title: "This key hasn’t been cut yet", text: "Type your business name. Each letter cuts a tooth.", field: "Your business name", button: "Write to Alibek", ready: "This one is yours" },
  mail: { subject: "New project", body: "Hello Alibek,\n\nMy business: ", more: "\nWhat I need: " },
  top: "Back to top",
};

export const kalit: Record<Lang, typeof uz> = { en, uz };
export const mailLink = (email: string, name: string, m: (typeof uz)["mail"]) =>
  `mailto:${email}?subject=${encodeURIComponent(name ? `${m.subject}: ${name}` : m.subject)}&body=${encodeURIComponent(m.body + name + m.more)}`;
