import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Pure-CSS infinite ticker. Content is duplicated once; the second copy is hidden from assistive tech. */
export function Marquee({ items, className, speed = 40, separator = "✦" }: { items: string[]; className?: string; speed?: number; separator?: ReactNode }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span>{t}</span>
          <span aria-hidden className="mx-[0.6em] text-accent">{separator}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee overflow-hidden", className)} style={{ ["--marquee-speed" as string]: `${speed}s` }}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
