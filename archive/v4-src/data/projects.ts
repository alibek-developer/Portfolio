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
