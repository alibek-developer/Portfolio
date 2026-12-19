import { cn } from "@/lib/utils";

/** Abstract wireframe screen. Deliberately generic: it is not a screenshot of any app. */
function Screen({ tone }: { tone: "dark" | "light" }) {
  const dark = tone === "dark";
  const block = dark ? "bg-white/10" : "bg-black/10";
  const strong = dark ? "bg-white/85" : "bg-black/80";
  return (
    <div className={cn("flex h-full flex-col gap-3 p-4 pt-9", dark ? "bg-[#151412] text-white" : "bg-[#efe9de] text-black")}>
      <div className="flex items-center justify-between">
        <span className={cn("h-2 w-16 rounded-full", strong)} />
        <span className={cn("size-5 rounded-full", block)} />
      </div>
      <div className={cn("relative mt-1 grid aspect-[16/10] place-items-center rounded-2xl", block)}>
        <span className={cn("grid size-10 place-items-center rounded-full", strong)}>
          <span className={cn("ml-0.5 size-0 border-y-[6px] border-l-[10px] border-y-transparent", dark ? "border-l-black" : "border-l-white")} />
        </span>
      </div>
      <span className={cn("h-2.5 w-3/4 rounded-full", strong)} />
      <span className={cn("h-2 w-1/2 rounded-full", block)} />
      <div className={cn("h-1.5 w-full overflow-hidden rounded-full", block)}>
        <span className={cn("block h-full w-2/3 rounded-full", strong)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <span className={cn("aspect-square rounded-2xl", block)} />
        <span className={cn("aspect-square rounded-2xl", block)} />
      </div>
      <div className="mt-auto flex justify-around pb-1 pt-3">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cn("size-5 rounded-md", i === 0 ? strong : block)} />
        ))}
      </div>
    </div>
  );
}

function Phone({ tone, className }: { tone: "dark" | "light"; className?: string }) {
  return (
    <div className={cn("relative aspect-[9/19] w-[min(46vw,15rem)] overflow-hidden rounded-[2.4rem] border-[6px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]", tone === "dark" ? "border-[#3a3631] bg-[#0f0e0c]" : "border-[#d9d1c3] bg-[#f6f1e7]", className)}>
      <span aria-hidden className={cn("absolute left-1/2 top-2.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full", tone === "dark" ? "bg-[#0f0e0c]" : "bg-[#1c1a17]")} />
      <Screen tone={tone} />
    </div>
  );
}

export function DeviceMockup({ caption }: { caption: string }) {
  return (
    <figure data-device className="flex flex-col items-center gap-6 will-change-transform">
      <div aria-hidden className="relative flex items-center [perspective:1400px]">
        <Phone tone="light" className="-mr-10 translate-y-6 [transform:rotateY(14deg)_rotateZ(-4deg)] md:-mr-14" />
        <Phone tone="dark" className="relative z-10 [transform:rotateY(-12deg)_rotateZ(3deg)]" />
      </div>
      <figcaption className="label">{caption}</figcaption>
    </figure>
  );
}
