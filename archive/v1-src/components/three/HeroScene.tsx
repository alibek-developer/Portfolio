"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Sculpture } from "./Sculpture";
import { SceneFallback } from "./SceneFallback";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  // Loaded with ssr:false, so this only ever runs in the browser.
  const [supported] = useState<boolean>(() => hasWebGL());
  const [visible, setVisible] = useState(true);
  const [lost, setLost] = useState(false);
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [supported]);

  const fallback = <SceneFallback />;
  if (!supported || lost) return fallback;

  return (
    <div ref={wrapRef} className="absolute inset-0" role="img" aria-label="Decorative 3D chrome sculpture">
      {supported && (
        <SceneBoundary fallback={fallback}>
          <Canvas
            dpr={[1, mobile ? 1.5 : 2]}
            camera={{ position: [0, 0, 6], fov: 35 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            frameloop={reduced ? "demand" : visible ? "always" : "never"}
            onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => setLost(true))}
            style={{ pointerEvents: "none" }}
          >
            <Environment resolution={256}>
              <Lightformer form="rect" intensity={4} color="#fff3df" position={[0, 5, -5]} scale={[12, 3, 1]} rotation-x={Math.PI / 2} />
              <Lightformer form="rect" intensity={2.4} color="#ffe9c9" position={[-6, 1, 2]} scale={[7, 1.6, 1]} rotation-y={Math.PI / 2} />
              <Lightformer form="ring" intensity={3} color="#ffffff" position={[4, -1, 3]} scale={4} />
              <Lightformer form="rect" intensity={1.1} color="#8c7f6c" position={[0, -5, 0]} scale={[12, 12, 1]} rotation-x={-Math.PI / 2} />
              <Lightformer form="rect" intensity={1.6} color="#d8cbb6" position={[0, 0, 8]} scale={[16, 9, 1]} />
              <Lightformer form="rect" intensity={2.6} color="#fff1dc" position={[6, 3, 5]} scale={[2.5, 7, 1]} />
              <Lightformer form="rect" intensity={2} color="#f2dcbc" position={[-5, -3, 6]} scale={[2, 6, 1]} />
              <Lightformer form="rect" intensity={0.8} color="#4a4339" position={[0, 0, -12]} scale={[40, 40, 1]} />
            </Environment>
            <Sculpture pointer={pointer} reduced={reduced} mobile={mobile} />
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  );
}
