"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  Preload,
} from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { Avatar } from "./Avatar";
import { GlbAvatar } from "./GlbAvatar";
import { createFloorTexture, createPanelTexture } from "./textures";

type SceneProps = {
  avatarMode: "procedural" | "glb";
  avatarMediaId: string | null;
  avatarScale: number;
  avatarRotation: number;
  avatarPositionY: number;
  particles: boolean;
  floatingIcons: boolean;
  autoRotate: boolean;
  animationIntensity: number;
  scrollAnimation: boolean;
  effects: boolean;
  active: boolean;
  onReady?: () => void;
};

function CameraAim() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    const mobile = size.width < 640;
    camera.position.set(0, mobile ? 0.95 : 1.02, mobile ? 7.6 : 6.35);
    camera.lookAt(0, mobile ? 0.28 : 0.36, 0);
  }, [camera, size.width]);

  return null;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count = 170, intensity = 1 }: { count?: number; intensity?: number }) {
  const points = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const random = mulberry32(42);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#38bdf8"),
      new THREE.Color("#c4b5fd"),
    ];

    for (let index = 0; index < count; index += 1) {
      const radius = 2.2 + random() * 3.6;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[index * 3] = Math.sin(phi) * Math.cos(theta) * radius;
      positions[index * 3 + 1] = Math.cos(phi) * radius * 0.65 + 0.6;
      positions[index * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius * 0.65 - 0.8;

      const color = palette[index % palette.length];
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }

    return [positions, colors];
  }, [count]);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.025 * intensity;
    points.current.rotation.x = Math.sin(performance.now() * 0.00012) * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rings() {
  const first = useRef<THREE.Mesh>(null);
  const second = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (first.current) first.current.rotation.z += delta * 0.08;
    if (second.current) second.current.rotation.z -= delta * 0.05;
  });

  return (
    <group position={[0, 0.55, -1.7]}>
      <mesh ref={first}>
        <torusGeometry args={[2.05, 0.007, 8, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh ref={second}>
        <torusGeometry args={[2.36, 0.005, 8, 128]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.32, 0, 0]}>
        <torusGeometry args={[1.72, 0.004, 8, 96]} />
        <meshBasicMaterial color="#c4b5fd" transparent opacity={0.26} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Hologram() {
  const texture = useMemo(() => createPanelTexture(), []);
  const mesh = useRef<THREE.Mesh>(null);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.position.y = 0.98 + Math.sin(clock.elapsedTime * 0.85) * 0.045;
  });

  return (
    <group position={[1.86, 0.98, 0.12]} rotation={[0, -0.42, 0]}>
      <mesh ref={mesh} scale={[1.45, 0.97, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -0.02]} scale={[1.49, 1.01, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.08}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Glyphs() {
  const items: Array<{
    position: [number, number, number];
    color: string;
    geometry: "octa" | "box" | "torus";
    size: number;
  }> = [
    { position: [-2.1, 1.55, -0.35], color: "#38bdf8", geometry: "octa", size: 0.16 },
    { position: [2.15, 0.25, 0.25], color: "#a78bfa", geometry: "box", size: 0.13 },
    { position: [-2.2, 0.05, 0.2], color: "#34d399", geometry: "torus", size: 0.14 },
    { position: [1.55, 1.85, -1.2], color: "#f0abfc", geometry: "octa", size: 0.1 },
  ];

  return (
    <>
      {items.map((item, index) => (
        <Float
          key={index}
          speed={1.4 + index * 0.2}
          rotationIntensity={0.6}
          floatIntensity={0.8}
        >
          <mesh position={item.position} rotation={[0.4, 0.2, 0.1]}>
            {item.geometry === "octa" ? (
              <octahedronGeometry args={[item.size, 0]} />
            ) : item.geometry === "box" ? (
              <boxGeometry args={[item.size, item.size, item.size]} />
            ) : (
              <torusGeometry args={[item.size, item.size * 0.22, 8, 24]} />
            )}
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={1.4}
              roughness={0.25}
              metalness={0.6}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Floor() {
  const texture = useMemo(() => createFloorTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group position={[0, -1.32, 0.35]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4.8, 64]} />
        <meshStandardMaterial
          color="#060a17"
          roughness={0.72}
          metalness={0.35}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[4.75, 64]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {[2.35, 3.1, 3.9].map((radius) => (
        <mesh key={radius} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[radius, 0.004, 6, 128]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.22} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({
  avatarMode,
  avatarMediaId,
  avatarScale,
  avatarRotation,
  avatarPositionY,
  particles,
  floatingIcons,
  autoRotate,
  animationIntensity,
  scrollAnimation,
  effects,
}: Omit<SceneProps, "active">) {
  const root = useRef<THREE.Group>(null);
  const size = useThree((state) => state.size);
  const scale = size.width < 640 ? 0.72 : size.width < 1024 ? 0.88 : 1;

  useFrame((state, delta) => {
    if (!root.current || !scrollAnimation) return;
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    const damping = 1 - Math.exp(-delta * 3);
    root.current.position.y = THREE.MathUtils.lerp(
      root.current.position.y,
      -scroll * 0.42,
      damping,
    );
    root.current.rotation.y = THREE.MathUtils.lerp(
      root.current.rotation.y,
      scroll * 0.22,
      damping,
    );
  });

  return (
    <>
      <CameraAim />
      <color attach="background" args={["#05060f"]} />
      <fog attach="fog" args={["#05060f", 9, 17]} />

      <ambientLight intensity={0.55} color="#8994ff" />
      <hemisphereLight args={["#818cf8", "#05060f", 0.6]} />
      <directionalLight
        position={[3.6, 5.2, 4.4]}
        intensity={2.35}
        color="#e0e7ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
      />
      <pointLight position={[-3.4, 2.3, -1.2]} intensity={26} distance={9} color="#7c3aed" />
      <pointLight position={[3.2, 1.1, 0.4]} intensity={18} distance={7} color="#0ea5e9" />
      <spotLight
        position={[0, 4.8, 1.5]}
        angle={0.55}
        penumbra={0.8}
        intensity={20}
        color="#c4b5fd"
        distance={12}
      />

      <group ref={root} scale={scale}>
        <Floor />

        {avatarMode === "glb" && avatarMediaId ? (
          <Suspense fallback={<Avatar intensity={animationIntensity} autoRotate={autoRotate} />}>
            <GlbAvatar
              url={`/api/media/${avatarMediaId}`}
              scale={avatarScale}
              rotation={avatarRotation}
              positionY={avatarPositionY}
            />
          </Suspense>
        ) : (
          <Avatar intensity={animationIntensity} autoRotate={autoRotate} />
        )}

        <Rings />
        <Hologram />
        {floatingIcons ? <Glyphs /> : null}
        {particles ? <Particles intensity={animationIntensity} /> : null}

        <ContactShadows
          position={[0, -1.3, 0.25]}
          opacity={0.62}
          scale={9}
          blur={2.8}
          far={4.5}
          resolution={256}
          color="#000000"
          frames={1}
        />
      </group>

      {effects ? (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.32}
            luminanceSmoothing={0.22}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.16} darkness={0.52} />
        </EffectComposer>
      ) : null}

      <Preload all />
    </>
  );
}

export default function HeroScene(props: SceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, props.effects ? 1.6 : 1.2]}
      frameloop={props.active ? "always" : "demand"}
      camera={{ position: [0, 1.02, 6.35], fov: 30, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
        props.onReady?.();
      }}
    >
      <Suspense fallback={null}>
        <SceneContent {...props} />
      </Suspense>
    </Canvas>
  );
}
