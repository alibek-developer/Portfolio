import type { Lang } from "@/lib/i18n";

const uz = {
  title: "Alibek: biznesingiz uchun sayt va ilovalar",
  description: "Odam to'xtab qaraydigan, tushunadigan va yozadigan sayt, ilova va Telegram botlar.",
  design: "Dizayn",
  open: "OCHIQ",
  nav: { work: "Ishlar", services: "Xizmatlar", contact: "Aloqa" },
  cover: { title: "Saytingiz biznesingizning vitrinasi", text: "Men uni odam to'xtab qaraydigan qilib yarataman.", cta: "Loyihani muhokama qilish", work: "Ishlarni ko'rish" },
  steps: [
    { title: "Odamlar yonidan o'tib ketyapti", text: "Ishingiz yaxshi bo'lishi mumkin. Lekin vitrina qorong'i bo'lsa, buni hech kim bilmaydi." },
    { title: "Avval to'xtab qarashadi", text: "Birinchi ekranning o'zida nima taklif qilayotganingiz aniq ko'rinadi." },
    { title: "Keyin ishonishadi", text: "Hamma narsa joyida, telefonda ham qulay, keraklisi darrov topiladi." },
    { title: "Va ichkariga kirishadi", text: "Eshik ochiq. Mana, men qurgan ishlar." },
  ],
  read: "Loyiha haqida",
  drawing: "Ekrandagi tasvir chizma, skrinshot emas.",
  services: { title: "Sizga nima quraman", items: [["Veb-sayt", "Kompaniya, do'kon yoki xizmatingiz uchun."], ["Mobil ilova", "Android va iPhone uchun bitta loyihada."], ["Telegram bot", "Buyurtma va savollarni qabul qiladi."]] },
  contact: { title: "Vitrinangizni yoritamizmi?", text: "Biznesingiz haqida ikki og'iz yozing. Nimadan boshlashni birga aniqlaymiz.", write: "Email yozish", copy: "Nusxalash", copied: "Nusxalandi", failed: "Emailni qo'lda belgilab nusxalang" },
  page: { back: "Ishlarga qaytish", next: "Keyingisi", task: "Vazifa", solution: "Yechim", result: "Natija", stack: "Texnologiyalar" },
};

const en: typeof uz = {
  title: "Alibek: websites and apps for your business",
  description: "Websites, apps and Telegram bots that make people stop, understand and get in touch.",
  design: "Design",
  open: "OPEN",
  nav: { work: "Work", services: "Services", contact: "Contact" },
  cover: { title: "Your website is your shop window", text: "I build the kind people stop to look at.", cta: "Discuss a project", work: "See the work" },
  steps: [
    { title: "People are walking past", text: "Your work may be good. If the window is dark, nobody will know." },
    { title: "First, they stop", text: "The first screen alone makes it clear what you offer." },
    { title: "Then they trust you", text: "Everything has its place, works on a phone and is quick to find." },
    { title: "And they come in", text: "The door is open. This is what I have built." },
  ],
  read: "About the project",
  drawing: "The screen shows a drawing, not a screenshot.",
  services: { title: "What I can build for you", items: [["Website", "For your company, shop or service."], ["Mobile app", "Android and iPhone from one project."], ["Telegram bot", "Takes orders and answers questions."]] },
  contact: { title: "Shall we light up your window?", text: "Tell me about your business in a line or two. We'll work out where to start together.", write: "Write an email", copy: "Copy", copied: "Copied", failed: "Select the email and copy it by hand" },
  page: { back: "Back to work", next: "Next", task: "Task", solution: "Solution", result: "Result", stack: "Technologies" },
};

export const vitrina: Record<Lang, typeof uz> = { en, uz };
