import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = { label: string; href: string; variant?: "solid" | "outline"; external?: boolean };

export function Button({ label, href, variant = "solid", external }: Props) {
  const className = cn(
    "inline-flex min-h-12 items-center rounded-[2px] border px-6 text-base font-semibold transition-colors duration-200",
    variant === "solid" ? "border-fg bg-fg text-bg hover:border-brass hover:bg-brass" : "border-fg/50 text-fg hover:border-fg hover:bg-fg hover:text-bg",
  );
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>;
  if (/^(#|mailto:)/.test(href)) return <a href={href} className={className}>{label}</a>;
  return <Link href={href} className={className}>{label}</Link>;
}
