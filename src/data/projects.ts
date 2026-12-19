import type { Lang } from "@/lib/i18n";

type L10n = Record<Lang, string>;

export type Project = {
  slug: string;
  status: "published" | "draft";
  name: string;
  year?: number;
  category: L10n;
  description: L10n;
  technologies: string[];
  features?: Record<Lang, string[]>;
  github?: string;
  liveUrl?: string;
  /** The live URL is kept but not shown until the deployment works. */
  showLive: boolean;
  mockup: "device" | "none";
  /** Real screenshots only. The gallery section renders when this has entries. */
  gallery?: { src: string; alt: L10n }[];
};

export const projects: Project[] = [
  {
    slug: "hdp-academy",
    status: "published",
    name: "HDP Academy",
    year: 2026,
    category: { en: "Educational mobile application", uz: "Ta'limiy mobil ilova" },
    description: {
      en: "An educational mobile application designed to support mathematics learning through a modern digital experience.",
      uz: "Matematikani o'rganishni zamonaviy raqamli tajriba orqali qo'llab-quvvatlash uchun yaratilgan ta'limiy mobil ilova.",
    },
    // Verified from the repository's package.json and README (2026-12-19).
    technologies: ["React Native", "Expo", "TypeScript", "Zustand", "React Navigation"],
    features: {
      en: [
        "Learning flow: video lesson, example, test, result",
        "Correct answers earn coins and XP",
        "A shop where coins can be exchanged for prizes",
      ],
      uz: [
        "O'rganish bosqichlari: video dars, misol, test, natija",
        "To'g'ri javoblar coin va XP keltiradi",
        "Coinlarni sovg'alarga almashtirish mumkin bo'lgan do'kon",
      ],
    },
    github: "https://github.com/alibek-developer/HDP-App",
    liveUrl: "https://hdpapp-topaz.vercel.app/",
    showLive: false,
    mockup: "device",
  },
  // Drafts: not rendered, not routed. Fill in real details and set status to "published".
  { slug: "project-two", status: "draft", name: "", category: { en: "", uz: "" }, description: { en: "", uz: "" }, technologies: [], showLive: false, mockup: "none" },
  { slug: "project-three", status: "draft", name: "", category: { en: "", uz: "" }, description: { en: "", uz: "" }, technologies: [], showLive: false, mockup: "none" },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.status === "published");
}

export function getProject(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}
