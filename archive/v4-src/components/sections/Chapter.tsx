import type { CSSProperties, ReactNode } from "react";

/** A stretch of scroll whose content stays pinned while the scene behind it plays. `length` is in screen heights. */
export function Chapter({ id, anchor = 0, also, length, children }: { id: string; /** where links to this chapter land, 0..1 */ anchor?: number; /** a second link target; must sit outside the pinned block */ also?: { id: string; anchor: number }; length: number; children: ReactNode }) {
  return (
    <section data-chapter className="chapter" style={{ "--len": length } as CSSProperties}>
      <span id={id} aria-hidden className="chapter-anchor" style={{ "--at": anchor } as CSSProperties} />
      {also && <span id={also.id} aria-hidden className="chapter-anchor" style={{ "--at": also.anchor } as CSSProperties} />}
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
