import { brand } from "@/data/brands";

/** Decorative: always place it next to the brand's name. */
export function BrandIcon({ name, className = "size-6", mono = false }: { name: string; className?: string; mono?: boolean }) {
  const b = brand(name);
  if (!b) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill={mono ? "currentColor" : b.color}>
      <path d={b.path} />
    </svg>
  );
}
