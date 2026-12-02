"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import outline from "@/data/shield-outline.json";

/**
 * 3D version of the Pristine FM shield. The body is extruded from the logo's
 * traced outline; the real logo artwork is mapped onto the front face. A red
 * "patrol" light circles a dotted perimeter ring around it.
 */

function Shield() {
  const group = useRef<THREE.Group>(null);
  const texture = useMemo(() => {
    const t = new THREE.TextureLoader().load("/brand/shield.png");
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  const { pointer } = useThree();

  const geometry = useMemo(() => {
    const pts = outline.points as [number, number][];
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 6,
      curveSegments: 4,
    });
    g.center();
    return g;
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = pointer.x * 0.55 + Math.sin(t * 0.35) * 0.18;
    const targetX = -pointer.y * 0.35 + Math.cos(t * 0.3) * 0.05;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, dt);
    g.position.y = Math.sin(t * 0.8) * 0.04;
  });

  const aspect = outline.aspect;
  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow>
        <meshPhysicalMaterial color="#0b1424" metalness={0.75} roughness={0.32} clearcoat={1} clearcoatRoughness={0.25} />
      </mesh>
      {/* Logo artwork on the front face */}
      <mesh position={[0, 0, 0.135]}>
        <planeGeometry args={[2 * aspect, 2]} />
        <meshStandardMaterial map={texture} transparent alphaTest={0.05} roughness={0.35} metalness={0.15} />
      </mesh>
    </group>
  );
}

function PatrolRing() {
  const light = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.PointLight>(null);
  const radius = 1.75;
  const dots = useMemo(() => {
    const n = 90;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * radius;
      arr[i * 3 + 1] = Math.sin(a) * radius * 0.32 - 0.05;
      arr[i * 3 + 2] = Math.sin(a) * radius * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((state) => {
    const a = state.clock.elapsedTime * 0.6;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius * 0.32 - 0.05;
    const z = Math.sin(a) * radius * 0.6;
    light.current?.position.set(x, y, z);
    glow.current?.position.set(x, y, z + 0.2);
  });

  return (
    <>
      <points geometry={dots}>
        <pointsMaterial size={0.025} color="#5b6f8c" transparent opacity={0.8} sizeAttenuation />
      </points>
      <mesh ref={light}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#ff4a3d" />
      </mesh>
      <pointLight ref={glow} color="#d6322a" intensity={6} distance={2.6} decay={2} />
    </>
  );
}

export default function ShieldScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, -1, 2]} intensity={0.8} color="#5b9bcb" />
      <pointLight position={[0, 0, 3]} intensity={1.5} color="#ffffff" />
      <Shield />
      <PatrolRing />
    </Canvas>
  );
}
