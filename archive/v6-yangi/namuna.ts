import type { Lang } from "@/lib/i18n";

/** Copy for the "see your business" design. The clinic is a made-up sample and is labelled as one on the page. */
const uz = {
  title: "Biznesingiz saytini hozir ko‘ring | Alibek",
  description: "Biznesingiz nomini yozing va saytingiz, telefondagi ko‘rinishi va yozuvlaringiz qanday bo‘lishini ko‘ring.",
  nav: { work: "Ishlar", write: "Loyihani boshlash" },
  h1: ["Biznesingiz saytini", "hozir ko‘ring"],
  lead: "Nomini yozing, pastdagi sayt darrov sizniki bo‘ladi.",
  field: "Biznesingiz nomi",
  placeholder: "Biznesingiz nomi",
  show: "Ko‘rish",
  sampleName: "Oq Marvarid",
  sample: "Namuna: stomatologiya klinikasi. Sizniki o‘z sohangizga moslab quriladi.",
  cta: { lead: ["", " uchun haqiqiysini quramizmi?"], empty: "Sizga ham haqiqiysini quramizmi?", button: "Alibekka yozish", subject: "Sayt haqida", body: "Assalomu alaykum, Alibek. Biznesim nomi: " },
  work: "Alibek qurgan ishlar",
  stage: "Namuna: klinika sayti, telefondan yozilish, Telegram bot va kunlik yozuvlar",
  site: { links: ["Xizmatlar", "Shifokorlar", "Narxlar"], book: "Qabulga yozilish", h: "Tish shifokoriga xotirjam boring", p: "Vaqtni o‘zingiz tanlaysiz, navbat kutmaysiz.", items: ["Ko‘rik", "Tozalash", "Tekislash"], call: "Qo‘ng‘iroq qilish" },
  phone: { title: "Vaqtni tanlang", days: ["Se", "Cho", "Pa", "Ju"], service: "Tish tozalash", button: "14:30 ga yozilish" },
  chat: { status: "bot", ask: "Ertaga tish tozalashga bormoqchi edim", reply: "Ertaga bo‘sh vaqtlar:", pick: "14:30", done: "Yozib qo‘ydim. Ertaga 14:30 da kutamiz.", input: "Xabar" },
  desk: { title: "Ertangi yozuvlar", fresh: "Yangi yozuv", rows: [["10:00", "Ko‘rik"], ["11:30", "Tekislash"], ["14:30", "Tish tozalash"], ["16:00", "Ko‘rik"]], from: "Telegram orqali" },
};

const en: typeof uz = {
  title: "See your business website now | Alibek",
  description: "Type your business name and see how your website, its phone version and your bookings could look.",
  nav: { work: "Work", write: "Start a project" },
  h1: ["See your business", "website now"],
  lead: "Type the name and the site below becomes yours.",
  field: "Your business name",
  placeholder: "Your business name",
  show: "Show me",
  sampleName: "White Pearl",
  sample: "Sample: a dental clinic. Yours is built around your own trade.",
  cta: { lead: ["Shall we build the real one for ", "?"], empty: "Shall we build the real one for you?", button: "Write to Alibek", subject: "About a website", body: "Hello Alibek. My business is called: " },
  work: "Built by Alibek",
  stage: "Sample: a clinic website, booking on a phone, a Telegram bot and the day's bookings",
  site: { links: ["Services", "Doctors", "Prices"], book: "Book a visit", h: "A calm visit to the dentist", p: "You choose the time. No waiting in line.", items: ["Check-up", "Cleaning", "Aligners"], call: "Call us" },
  phone: { title: "Choose a time", days: ["Tue", "Wed", "Thu", "Fri"], service: "Teeth cleaning", button: "Book for 14:30" },
  chat: { status: "bot", ask: "I'd like a cleaning tomorrow", reply: "Free times tomorrow:", pick: "14:30", done: "You're booked. See you tomorrow at 14:30.", input: "Message" },
  desk: { title: "Tomorrow's bookings", fresh: "New booking", rows: [["10:00", "Check-up"], ["11:30", "Aligners"], ["14:30", "Teeth cleaning"], ["16:00", "Check-up"]], from: "From Telegram" },
};

export const namuna: Record<Lang, typeof uz> = { en, uz };

export const NAME_MAX = 28;
export const cleanName = (s: string) => s.replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
export const mailLink = (email: string, name: string, c: (typeof uz)["cta"]) =>
  `mailto:${email}?subject=${encodeURIComponent(name ? `${c.subject}: ${name}` : c.subject)}&body=${encodeURIComponent(name ? c.body + name : c.body)}`;
