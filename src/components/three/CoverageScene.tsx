"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import map from "@/data/uk-dots.json";

/**
 * Coverage map in 3D: the UK as a field of 975 columns, raised and lit red
 * around the regions Pristine FM covers, with a light beacon over each of the
 * three offices. It tilts up as the section scrolls into view and leans
 * towards the pointer. One instanced mesh, so it is a single draw call.
 */

type Pt = [number, number];
const [VW, VH] = map.viewBox as [number, number];
const SCALE = 3.2 / VH; // map height ≈ 3.2 world units
const toWorld = ([x, y]: Pt) => new THREE.Vector3((x - VW / 2) * SCALE, 0, (y - VH / 2) * SCALE);

const dots = (map.dots as unknown as Pt[]).map(toWorld);
const places = Object.entries(map.places as unknown as Record<string, Pt>).map(([name, p]) => ({ name, p: toWorld(p) }));
const offices = Object.entries(map.offices as unknown as Record<string, Pt>).map(([name, p]) => ({ name, p: toWorld(p) }));

const BASE = new THREE.Color("#2b3445");
const HOT = new THREE.Color("#d6322a");
const ACTIVE = new THREE.Color("#ff5a4b");

function Columns({ active, intro }: { active: string | null; intro: React.RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  // Influence of every coverage place on every dot (precomputed once).
  const influence = useMemo(
    () =>
      dots.map((d) => {
        const per: Record<string, number> = {};
        let total = 0;
        for (const { name, p } of places) {
          const dist = d.distanceTo(p);
          const w = Math.exp(-(dist * dist) / 0.018);
          per[name] = w;
          total = Math.max(total, w);
        }
        return { per, total };
      }),
    [],
  );

  const current = useRef<Float32Array>(new Float32Array(dots.length));

  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m) return;
    const grow = intro.current ?? 1;
    for (let i = 0; i < dots.length; i++) {
      const inf = influence[i];
      const focus = active ? inf.per[active] ?? 0 : 0;
      const target = 0.03 + inf.total * 0.32 + focus * 0.55;
      current.current[i] = THREE.MathUtils.damp(current.current[i], target, 6, dt);
      const h = Math.max(0.006, current.current[i] * grow);
      tmp.position.set(dots[i].x, h / 2, dots[i].z);
      tmp.scale.set(1, h, 1);
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
      color.copy(BASE).lerp(HOT, Math.min(1, inf.total * 1.25)).lerp(ACTIVE, Math.min(1, focus * 1.4));
      m.setColorAt(i, color);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, dots.length]}>
      <boxGeometry args={[0.022, 1, 0.022]} />
      <meshStandardMaterial roughness={0.55} metalness={0.2} />
    </instancedMesh>
  );
}

function Beacons({ intro }: { intro: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.children.forEach((c, i) => {
      const s = (intro.current ?? 1) * (1 + Math.sin(t * 2 + i) * 0.04);
      c.scale.set(1, s, 1);
    });
  });
  return (
    <group ref={group}>
      {offices.map((o) => (
        <group key={o.name} position={[o.p.x, 0, o.p.z]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 0.9, 6]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <octahedronGeometry args={[0.03, 0]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
            <ringGeometry args={[0.05, 0.062, 32]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Scene({
  active,
  progress,
  pointer,
}: {
  active: string | null;
  progress?: MotionValue<number>;
  pointer: React.RefObject<{ x: number; y: number }>;
}) {
  const root = useRef<THREE.Group>(null);
  const intro = useRef(0);
  useFrame((state, dt) => {
    intro.current = THREE.MathUtils.damp(intro.current, 1, 1.6, dt);
    const r = root.current;
    if (!r) return;
    const p = progress?.get() ?? 1;
    const pt = pointer.current ?? { x: 0, y: 0 };
    const tiltX = THREE.MathUtils.lerp(0.25, 0.72, p) - pt.y * 0.05;
    const spin = THREE.MathUtils.lerp(0.35, -0.08, p) + pt.x * 0.12;
    r.rotation.x = THREE.MathUtils.damp(r.rotation.x, tiltX, 4, dt);
    r.rotation.y = THREE.MathUtils.damp(r.rotation.y, spin, 4, dt);
  });
  return (
    <group ref={root}>
      <Columns active={active} intro={intro} />
      <Beacons intro={intro} />
    </group>
  );
}

export default function CoverageScene({
  active,
  progress,
  running = true,
}: {
  active: string | null;
  progress?: MotionValue<number>;
  running?: boolean;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      pointer.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
    };
    const onLeave = () => (pointer.current = { x: 0, y: 0 });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={running ? "always" : "never"}
        camera={{ position: [0, 2.2, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
        aria-hidden="true"
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[2, 4, 3]} intensity={1.6} />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#74a9d3" />
        <Scene active={active} progress={progress} pointer={pointer} />
      </Canvas>
    </div>
  );
}

