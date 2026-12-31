import type { ReactNode } from "react";

const bar = "block h-2 rounded-full";

/** Abstract drawings of the four learning steps. Not screenshots. */
export const SCREENS: ReactNode[] = [
  <div key="video" className="flex h-full flex-col gap-3">
    <span className="grid aspect-[4/3] place-items-center rounded-lg bg-malachite">
      <svg viewBox="0 0 24 24" className="size-9 fill-fg"><path d="M7 4v16l13-8z" /></svg>
    </span>
    <span className={`${bar} w-full bg-fg/15`}><span className={`${bar} w-3/5 bg-brass`} /></span>
    <span className={`${bar} w-4/5 bg-fg/60`} />
    <span className={`${bar} w-1/2 bg-fg/25`} />
  </div>,
  <div key="example" className="flex h-full flex-col gap-4">
    <svg viewBox="0 0 100 78" className="w-full fill-none stroke-fg" strokeWidth="2.500" strokeLinejoin="round">
      <path d="M12 68h76L12 12z" fill="var(--malachite)" />
      <path d="M12 58h10v10" />
    </svg>
    <span className="text-center text-lg leading-none sm:text-xl">a² + b² = c²</span>
    <span className={`${bar} w-full bg-fg/25`} />
    <span className={`${bar} w-2/3 bg-fg/25`} />
  </div>,
  <div key="test" className="flex h-full flex-col gap-2.5">
    <span className={`${bar} w-4/5 bg-fg/60`} />
    <span className={`${bar} mb-3 w-1/2 bg-fg/25`} />
    {[0, 1, 2, 3].map((i) => (
      <span key={i} className={`flex h-8 items-center gap-2 rounded-md border px-2 ${i === 1 ? "border-brass bg-brass/20" : "border-line"}`}>
        <span className={`size-3 rounded-full border ${i === 1 ? "border-brass bg-brass" : "border-fg/50"}`} />
        <span className={`${bar} w-1/2 bg-fg/30`} />
      </span>
    ))}
  </div>,
  <div key="result" className="flex h-full flex-col items-center justify-center gap-5">
    <svg viewBox="0 0 64 64" className="w-3/5">
      <path d="M12 12h40v40H12z M32 3.700 60.300 32 32 60.300 3.700 32z" className="fill-brass" />
      <path d="m21 33 8 8 15-17" className="fill-none stroke-bg" strokeWidth="5" />
    </svg>
    <span className={`${bar} w-3/5 bg-fg/60`} />
    <span className={`${bar} w-2/5 bg-fg/25`} />
  </div>,
];

export function FlowScreens({ steps, caption }: { steps: string[]; caption: string }) {
  return (
    <figure>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:gap-x-6">
        {steps.map((s, i) => (
          <li key={s}>
            <div aria-hidden className="aspect-[9/15] rounded-2xl sm:aspect-[3/4] border border-line bg-bg p-4">{SCREENS[i]}</div>
            <p className="mt-3 text-base font-medium">{s}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-fg-2">{caption}</figcaption>
    </figure>
  );
}
