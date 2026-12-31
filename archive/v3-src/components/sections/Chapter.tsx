import type { CSSProperties, ReactNode } from "react";

/** A stretch of scroll whose content stays pinned while the scene behind it plays. `length` is in screen heights. */
export function Chapter({ id, anchor = 0, length, steps, children }: { id: string; /** where links to this chapter land, 0..1 */ anchor?: number; length: number; steps?: boolean; children: ReactNode }) {
  return (
    <section data-chapter data-step={steps ? "0" : undefined} className="chapter" style={{ "--len": length } as CSSProperties}>
      <span id={id} aria-hidden className="chapter-anchor" style={{ "--at": anchor } as CSSProperties} />
      <div className="chapter-pin">{children}</div>
    </section>
  );
}

/** Text that lights up word by word with the chapter's progress. */
export function Words({ text, className, from = 0, to = 0.6 }: { text: string; className?: string; from?: number; to?: number }) {
  const words = text.split(" ");
  return (
    <p className={className}>
      {words.map((w, i) => (
        <span key={i} className="word" style={{ "--at": (from + ((to - from) * i) / words.length).toFixed(3) } as CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
