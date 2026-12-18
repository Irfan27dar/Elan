"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { SPACE } from "@/lib/content";
const N = SPACE.length, R = 7.2, W = 3.1, H = W * 1.25, STEP = (Math.PI * 2) / N;
function Panel({ url, i }: { url: string; i: number }) {
  const tex = useTexture(url); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(W, H, 32, 1); const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), a = x / R; p.setX(k, Math.sin(a) * R); p.setZ(k, Math.cos(a) * R - R); }
    g.computeVertexNormals(); return g;
  }, []);
  const a = -i * STEP;
  return (
    <group rotation={[0, a, 0]}>
      <mesh geometry={geo} position={[0, 0, R]}><meshBasicMaterial map={tex} side={THREE.DoubleSide} toneMapped={false} /></mesh>
    </group>
  );
}
// Keep the front photo inside a safe box: under the nav + label, above the room name.
const FIT_H = 0.5, FIT_W = 0.62, CENTER = 0.03, FOV = 36;
function Rig({ prog }: { prog: { current: number } }) {
  const g = useRef<THREE.Group>(null!); const { pointer, camera, size, scene } = useThree(); const cur = useRef(0);
  useFrame((_, dt) => {
    const target = prog.current * (N - 1) * STEP;
    cur.current += (target - cur.current) * Math.min(1, dt * 4.5);
    g.current.rotation.y = cur.current;
    g.current.rotation.x += ((-pointer.y * 0.06) - g.current.rotation.x) * Math.min(1, dt * 2);
    const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2)), aspect = size.width / size.height;
    const d = Math.max(H / (2 * FIT_H * t), W / (2 * FIT_W * t * aspect));
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = FOV; cam.position.z = R + d; cam.position.y = 0;
    cam.position.x += ((pointer.x * 0.5) - cam.position.x) * Math.min(1, dt * 2);
    cam.updateProjectionMatrix();
    g.current.position.y = CENTER * 2 * d * t;
    if (scene.fog instanceof THREE.Fog) { scene.fog.near = d + 3.4; scene.fog.far = d + 2 * R + 1; }
  });
  return <group ref={g}>{SPACE.map((s, i) => <Panel key={i} i={i} url={`/media/img/${s[1]}.webp`} />)}</group>;
}
export default function SpaceRing({ prog }: { prog: { current: number } }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, R + 8.6], fov: 36 }} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <fog attach="fog" args={["#E8E0D4", 12, 24]} />
      <Rig prog={prog} />
    </Canvas>
  );
}
