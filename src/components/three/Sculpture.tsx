"use client";

import { useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";

type Props = {
  pointer: MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
  mobile: boolean;
};

/** Chrome torus knot: slow self-rotation plus a damped lean toward the pointer. */
export function Sculpture({ pointer, reduced, mobile }: Props) {
  const group = useRef<Group>(null);
  const mesh = useRef<Mesh>(null);
  const viewport = useThree((s) => s.viewport);

  useFrame((_, dt) => {
    const g = group.current;
    const m = mesh.current;
    if (!g || !m || reduced) return;
    const k = Math.min(1, dt * 3);
    g.rotation.y += (pointer.current.x * 0.55 - g.rotation.y) * k;
    g.rotation.x += (-pointer.current.y * 0.35 - g.rotation.x) * k;
    m.rotation.y += dt * 0.12;
    m.rotation.z += dt * 0.07;
  });

  const scale = Math.min(0.74, viewport.width * (mobile ? 0.24 : 0.28));
  const x = mobile ? 0 : viewport.width * 0.24;
  const y = mobile ? viewport.height * 0.12 : viewport.height * 0.06;

  return (
    <group ref={group} position={[x, y, 0]} scale={scale}>
      <mesh ref={mesh} rotation={[0.5, 0.3, 0]}>
        <torusKnotGeometry args={[1, 0.3, mobile ? 128 : 300, mobile ? 24 : 56, 2, 3]} />
        <meshPhysicalMaterial color="#1b1814" metalness={1} roughness={0.16} clearcoat={0.8} clearcoatRoughness={0.12} envMapIntensity={1.6} />
      </mesh>
    </group>
  );
}
