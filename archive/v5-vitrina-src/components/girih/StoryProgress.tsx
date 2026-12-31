import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { star, tiling } from "@/lib/girih";

export type ChapterLink = { id: string; label: string };
export type ProgressHandle = { set: (/** 0..1 through the whole story */ share: number, chapter: number) => void };

const tile = { ...tiling(1, 1, 1).find((t) => t.n === 12)!, x: 0, y: 0 };
const outline = star(tile, () => 1.1).map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

/** Where the reader is: a star that completes with the story and a link per chapter. On phones, a thin line under the header. */
export function StoryProgress({ label, chapters, ref }: { label: string; chapters: ChapterLink[]; ref: Ref<ProgressHandle> }) {
  const line = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGPolygonElement>(null);
  const [now, setNow] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useImperativeHandle(ref, () => ({
    set(share, chapter) {
      if (line.current) line.current.style.transform = `scaleX(${share.toFixed(4)})`;
      if (shape.current) shape.current.style.strokeDashoffset = (1 - share).toFixed(4);
      setNow(chapter);
    },
  }), []);

  return (
    <>
      <div aria-hidden className="pointer-events-none sticky top-16 z-20 -mb-0.5 h-0.5 md:hidden">
        <div ref={line} className="h-full origin-left bg-fg" style={{ transform: "scaleX(0)" }} />
      </div>
      <nav aria-label={label} className="story-progress">
        <div className="container-x flex h-full items-center">
          <svg aria-hidden viewBox="-2 -2 4 4" className="mr-4 size-9" fill="none" stroke="#fff" strokeWidth="0.13" strokeLinejoin="round">
            <polygon points={outline} strokeOpacity="0.28" />
            <polygon ref={shape} points={outline} pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: 1 }} />
          </svg>
          <div className="flex" onPointerLeave={() => setHover(null)}>
            {chapters.map((c, i) => (
              <a key={c.id} href={`#${c.id}`} aria-label={c.label} aria-current={i === now ? "step" : undefined} data-done={i <= now || undefined}
                onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} />
            ))}
          </div>
          <span aria-hidden className="ml-4 text-base text-fg-2">{chapters[hover ?? now]?.label}</span>
        </div>
      </nav>
    </>
  );
}
