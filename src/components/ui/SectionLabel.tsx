import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="label flex items-center gap-4">
      <span aria-hidden className="h-px w-10 bg-line" />
      {children}
    </p>
  );
}
