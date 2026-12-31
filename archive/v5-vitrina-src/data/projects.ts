import type { Lang } from "@/lib/i18n";

type L10n = Record<Lang, string>;

export type Project = {
  slug: string;
  status: "published" | "draft";
  name: string;
  /** The product's own colour, shown only in the centre of its star. */
  color: string;
  year?: number;
  category: L10n;
  description: L10n;
  technologies: string[];
  story?: { task: L10n; solution: L10n; result: L10n };
  /** Four learning steps, drawn by FlowScreens. */
  flow?: Record<Lang, [string, string, string, string]>;
  github?: string;
  showGithub: boolean;
  liveUrl?: string;
  /** The live URL is kept but not shown until the deployment works. */
  showLive: boolean;
  /** Real screenshots only. The gallery renders when this has entries. */
  gallery?: { src: string; alt: L10n }[];
};

export const projects: Project[] = [
  {
    slug: "hdp-academy",
    status: "published",
    name: "HDP Academy",
    color: "#9BE04B", // the green used most in the app's own code
    year: 2026,
    category: { en: "Educational mobile app", uz: "Ta'limiy mobil ilova" },
    description: {
      en: "A mobile app that teaches mathematics step by step. Correct answers earn coins, and coins can be exchanged for prizes.",
      uz: "Matematikani bosqichma-bosqich o'rgatadigan mobil ilova. To'g'ri javoblar coin keltiradi, coinlar esa sovg'alarga almashtiriladi.",
    },
    // Facts below come from the repository README and package.json.
    technologies: ["React Native", "Expo", "TypeScript", "Zustand", "React Navigation"],
    flow: { en: ["Video lesson", "Example", "Test", "Result"], uz: ["Video dars", "Misol", "Test", "Natija"] },
    story: {
      task: {
        en: "Teach mathematics on a phone in clear steps, and give learners a reason to keep going.",
        uz: "Matematikani telefonda aniq bosqichlar bilan o'rgatish va o'quvchida davom etishga istak uyg'otish.",
      },
      solution: {
        en: "Every lesson follows one path: video, example, test, result. The test opens only after the example is solved. Correct answers earn coins and XP, and repeating a solved task does not pay again.",
        uz: "Har bir dars bitta yo'ldan boradi: video, misol, test, natija. Test faqat misol yechilgandan keyin ochiladi. To'g'ri javoblar coin va XP keltiradi, yechilgan masalani takrorlash esa qayta coin bermaydi.",
      },
      result: {
        en: "A 22-screen app with lessons, tests, saved progress and a shop where coins are exchanged for prizes.",
        uz: "Darslar, testlar, saqlanadigan progress va coinlar sovg'aga almashtiriladigan do'kondan iborat 22 ekranli ilova.",
      },
    },
    github: "https://github.com/alibek-developer/HDP-App",
    // Hidden 2026-12-31: the public repo contains hidden obfuscated code (init, backend/init, eslint.config.js).
    // Set to true only after the repo is cleaned.
    showGithub: false,
    liveUrl: "https://hdpapp-topaz.vercel.app/",
    showLive: false,
  },
  {
    slug: "al-khwarizmi",
    status: "published",
    name: "Al-Khwarizmi",
    color: "#2F6BFF",
    category: { en: "Education platform", uz: "Ta'lim platformasi" },
    description: {
      en: "A platform for a learning centre: public website, admin panel and student dashboard on one database.",
      uz: "O'quv markazi uchun platforma: ochiq sayt, admin panel va o'quvchi kabineti bitta bazada.",
    },
    // Facts from the repository README. The repo and demo are not linked: the repo contains the hidden code (see hdp-academy).
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
    story: {
      task: { en: "Bring a learning centre's website, its students and its lessons into one place.", uz: "O'quv markazining sayti, o'quvchilari va darslarini bir joyga yig'ish." },
      solution: {
        en: "Visitors see courses, prices and an enrolment form. Staff manage students, courses and mentors. Students follow their progress, hand in homework and play learning games.",
        uz: "Mehmon kurslar, narxlar va ariza formasini ko'radi. Xodimlar o'quvchi, kurs va mentorlarni boshqaradi. O'quvchi natijasini kuzatadi, vazifa topshiradi va o'quv o'yinlarini o'ynaydi.",
      },
      result: { en: "Three connected parts in English and Uzbek, with certificates and data export.", uz: "Ingliz va o'zbek tilida ishlaydigan uchta bog'langan qism, sertifikat va ma'lumotlarni yuklab olish bilan." },
    },
    showGithub: false,
    showLive: false,
  },
  {
    slug: "exportyor-ai",
    status: "published",
    name: "ExportYor.AI",
    color: "#1F9D61",
    category: { en: "AI tool for exporters", uz: "Eksportchilar uchun AI yordamchi" },
    description: {
      en: "Prepares customs rates, logistics costs and export documents with the help of AI.",
      uz: "AI yordamida bojxona stavkalari, logistika narxi va eksport hujjatlarini tayyorlaydi.",
    },
    technologies: ["Next.js", "TypeScript", "React"],
    story: {
      task: { en: "Give exporters the rates, costs and papers they need in one place.", uz: "Eksportchiga kerakli stavka, narx va hujjatlarni bir joyda berish." },
      solution: { en: "A web app where AI helps with three jobs: customs rates, logistics costs and export documents.", uz: "AI uchta ishda yordam beradigan veb-ilova: bojxona stavkalari, logistika narxi va eksport hujjatlari." },
      result: { en: "One tool that covers the preparation steps before a shipment.", uz: "Yuk jo'natishdan oldingi tayyorgarlikni qamrab olgan bitta vosita." },
    },
    showGithub: false,
    showLive: false,
  },
  {
    slug: "readscribe",
    status: "published",
    name: "ReadScribe",
    color: "#FFC93C",
    category: { en: "Language learning app", uz: "Til o'rganish ilovasi" },
    description: {
      en: "Reading, vocabulary and essay practice in English for Uzbek speakers.",
      uz: "O'zbek tilli o'rganuvchilar uchun inglizcha mutolaa, so'z yodlash va insho yozish ilovasi.",
    },
    technologies: ["React Native", "Expo", "TypeScript"],
    story: {
      task: { en: "Help Uzbek speakers read English texts without leaving the page for a dictionary.", uz: "O'zbek tilli o'quvchiga lug'at qidirib chiqib ketmasdan inglizcha matn o'qishga yordam berish." },
      solution: { en: "Tap a word to translate it, hear it read aloud, and learn it later with flashcards. Text size and colours can be adjusted.", uz: "So'z bosilsa, tarjimasi chiqadi, talaffuzi eshitiladi va keyin kartochkada yodlanadi. Shrift o'lchami va ranglari sozlanadi." },
      result: { en: "Reading, vocabulary and writing in one app, with statistics from real reading time.", uz: "Mutolaa, lug'at va yozish bitta ilovada, statistikasi haqiqiy o'qish vaqtidan olinadi." },
    },
    showGithub: false,
    showLive: false,
  },
  // Drafts: not rendered, not routed. Fill in real details and set status to "published".
  { slug: "project-two", status: "draft", name: "", color: "", category: { en: "", uz: "" }, description: { en: "", uz: "" }, technologies: [], showGithub: false, showLive: false },
  { slug: "project-three", status: "draft", name: "", color: "", category: { en: "", uz: "" }, description: { en: "", uz: "" }, technologies: [], showGithub: false, showLive: false },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.status === "published");
}

export function getProject(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}
