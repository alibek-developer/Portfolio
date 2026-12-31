import Link from "next/link";
import type { MouseEventHandler } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/** Pill button with a text-roll hover. Renders a link when `href` is set. */
export function Button({ label, href, onClick, variant = "solid", external, className, ariaLabel }: Props) {
  const classes = cn(
    "group inline-flex min-h-12 items-center gap-3 rounded-full border px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-500 active:scale-[0.98]",
    variant === "solid" ? "border-fg bg-fg text-bg hover:bg-transparent hover:text-fg" : "border-line text-fg hover:border-fg hover:bg-fg hover:text-bg",
    className,
  );
  const content = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:-translate-y-full">{label}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-y-0">
          {label}
        </span>
      </span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" />
    </>
  );

  if (!href) {
    return (
      <button type="button" onClick={onClick as MouseEventHandler<HTMLButtonElement>} className={classes} aria-label={ariaLabel}>
        {content}
      </button>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} onClick={onClick as MouseEventHandler<HTMLAnchorElement>} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
