/** Static stand-in for the 3D sculpture: shown while it loads, without WebGL, or if the scene fails. */
export function SceneFallback() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8vw]">
      <div
        className="aspect-square w-[min(72vw,60vh)] rounded-full opacity-90"
        style={{
          background: "conic-gradient(from 210deg, #2a2620, #f3eadb 12%, #4a4339 28%, #cfc3ae 45%, #2a2620 60%, #e9dec9 78%, #2a2620)",
          WebkitMask: "radial-gradient(circle, transparent 54%, #000 55%, #000 68%, transparent 69%)",
          mask: "radial-gradient(circle, transparent 54%, #000 55%, #000 68%, transparent 69%)",
          filter: "blur(0.3px)",
        }}
      />
    </div>
  );
}
