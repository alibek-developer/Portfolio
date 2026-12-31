"use client";

import { useEffect, useRef } from "react";
import { drawScreen } from "./screens";

export function ScreenArt({ slug, name, color, className }: { slug: string; name: string; color: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (c) document.fonts.ready.then(() => drawScreen(c, slug, name, color, getComputedStyle(c.canvas).fontFamily));
  }, [slug, name, color]);
  return <canvas ref={ref} width={1280} height={800} aria-hidden className={className} />;
}
