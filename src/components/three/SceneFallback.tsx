/** Static stand-in for the 3D sculpture: shown while it loads, without WebGL, or if the scene fails. */
export function SceneFallback() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8vw]">
      <div
        className="aspect-square w-[min(72vw,60vh)] rounded-full opacity-90"
        style={{
          background: "conic-gradient(from 210deg, #14120f, #ff4f1a 10%, #2b2620 26%, #8a8478 42%, #14120f 58%, #ff7a45 74%, #14120f)",
          WebkitMask: "radial-gradient(circle, transparent 54%, #000 55%, #000 68%, transparent 69%)",
          mask: "radial-gradient(circle, transparent 54%, #000 55%, #000 68%, transparent 69%)",
          filter: "blur(0.3px)",
        }}
      />
    </div>
  );
}
