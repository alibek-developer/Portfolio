export type SkillCategoryId = "frontend" | "development" | "ai";

export const skills: { id: SkillCategoryId; items: string[] }[] = [
  { id: "frontend", items: ["JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { id: "development", items: ["Git", "GitHub"] },
  { id: "ai", items: ["AI Engineering"] },
];
