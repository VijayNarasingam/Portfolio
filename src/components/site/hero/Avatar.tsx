"use client";

import { useEffect, useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createKeyboardTexture,
  createLogoTexture,
  createScreenTexture,
} from "./textures";

type Gesture = "idle" | "wave" | "nod";

function easeInOut(value: number) {
  return value * value * (3 - 2 * value);
}

export function Avatar({
  intensity = 1,
  autoRotate = true,
}: {
  intensity?: number;
  autoRotate?: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const leftShoulder = useRef<THREE.Group>(null);
  const rightShoulder = useRef<THREE.Group>(null);
  const leftElbow = useRef<THREE.Group>(null);
  const rightElbow = useRef<THREE.Group>(null);
  const screenLight = useRef<THREE.PointLight>(null);
  const pendingWave = useRef(false);
  const gesture = useRef<{ type: Gesture; start: number; next: number }>({
    type: "idle",
    start: -20,
    next: 7,
  });

  const textures = useMemo(
    () => ({
      screen: createScreenTexture(),
      logo: createLogoTexture(),
      keyboard: createKeyboardTexture(),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      textures.screen.dispose();
      textures.logo.dispose();
      textures.keyboard.dispose();
    };
  }, [textures]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointer = state.pointer;
    const damping = 1 - Math.exp(-delta * 5.5);

    if (pendingWave.current) {
      gesture.current = { type: "wave", start: t, next: t + 12 };
      pendingWave.current = false;
    }

    if (gesture.current.type === "idle" && t > gesture.current.next) {
      gesture.current = {
        type: Math.random() > 0.45 ? "wave" : "nod",
        start: t,
        next: t + 12,
      };
    }

    if (
      gesture.current.type !== "idle" &&
      t - gesture.current.start > 2.7
    ) {
      gesture.current = {
        type: "idle",
        start: t,
        next: t + 9 + Math.random() * 7,
      };
    }

    const elapsed = t - gesture.current.start;
    const envelope =
      gesture.current.type === "idle"
        ? 0
        : elapsed < 0.4
          ? easeInOut(elapsed / 0.4)
          : elapsed < 2.05
            ? 1
            : Math.max(0, 1 - (elapsed - 2.05) / 0.65);

    const wave = gesture.current.type === "wave" ? envelope : 0;
    const nod = gesture.current.type === "nod" ? envelope : 0;

    if (root.current) {
      const baseRotation = autoRotate ? Math.sin(t * 0.22) * 0.07 : 0;
      root.current.rotation.y = THREE.MathUtils.lerp(
        root.current.rotation.y,
        baseRotation + pointer.x * 0.13,
        damping,
      );
      root.current.position.y =
        Math.sin(t * 1.3) * 0.012 * intensity +
        (autoRotate ? 0 : 0);
    }

    if (body.current) {
      body.current.scale.y = 1 + Math.sin(t * 1.5) * 0.009 * intensity;
      body.current.rotation.z = Math.sin(t * 0.7) * 0.006 * intensity;
    }

    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(
        head.current.rotation.y,
        pointer.x * 0.36,
        damping,
      );
      head.current.rotation.x = THREE.MathUtils.lerp(
        head.current.rotation.x,
        0.08 - pointer.y * 0.12 + Math.sin(t * 1.1) * 0.012,
        damping,
      );
      head.current.rotation.z = THREE.MathUtils.lerp(
        head.current.rotation.z,
        -pointer.x * 0.04 + nod * Math.sin(elapsed * 5.2) * 0.05,
        damping,
      );
    }

    if (leftShoulder.current && rightShoulder.current) {
      const typing = 1 - Math.max(wave, nod);
      leftShoulder.current.rotation.x =
        -0.94 + Math.sin(t * 7.1) * 0.02 * intensity * typing;
      leftShoulder.current.rotation.z = -0.16;
      rightShoulder.current.rotation.x =
        -0.94 + Math.sin(t * 6.3 + 1.2) * 0.02 * intensity * typing;
      rightShoulder.current.rotation.z = THREE.MathUtils.lerp(
        rightShoulder.current.rotation.z,
        -0.16 + wave * 2.05,
        damping,
      );
      rightShoulder.current.rotation.x += wave * -0.28;
    }

    if (leftElbow.current && rightElbow.current) {
      const typing = 1 - Math.max(wave, nod);
      leftElbow.current.rotation.x =
        -0.62 + Math.sin(t * 7.1) * 0.04 * intensity * typing;
      rightElbow.current.rotation.x =
        -0.62 + Math.sin(t * 6.3 + 1.2) * 0.04 * intensity * typing;
      rightElbow.current.rotation.z = wave * Math.sin(t * 9.5) * 0.32;
    }

    if (screenLight.current) {
      screenLight.current.intensity =
        1.5 + Math.sin(t * 2.1) * 0.16 * intensity;
    }
  });

  return (
    <group
      ref={root}
      onClick={(event) => {
        event.stopPropagation();
        pendingWave.current = true;
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <group ref={body} position={[0, -0.28, 0]}>
        {/* Chair */}
        <RoundedBox
          args={[1.72, 1.9, 0.22]}
          radius={0.1}
          smoothness={3}
          position={[0, 0.1, -0.62]}
          castShadow
        >
          <meshStandardMaterial color="#0a1024" roughness={0.62} metalness={0.35} />
        </RoundedBox>
        <RoundedBox
          args={[1.5, 0.16, 0.9]}
          radius={0.08}
          smoothness={3}
          position={[0, -0.5, -0.16]}
          castShadow
        >
          <meshStandardMaterial color="#0d142b" roughness={0.7} metalness={0.25} />
        </RoundedBox>

        {/* Torso */}
        <RoundedBox
          args={[1.34, 1.36, 0.72]}
          radius={0.34}
          smoothness={5}
          position={[0, 0.22, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#0e1830" roughness={0.72} metalness={0.16} />
        </RoundedBox>

        {/* Hood */}
        <mesh position={[0, 0.82, -0.06]} scale={[1.02, 0.52, 0.7]} castShadow>
          <sphereGeometry args={[0.62, 32, 24]} />
          <meshStandardMaterial color="#111c38" roughness={0.82} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.8, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.4, 0.075, 12, 32]} />
          <meshStandardMaterial color="#0a1226" roughness={0.85} />
        </mesh>

        {/* Zipper */}
        <mesh position={[0, 0.28, 0.365]}>
          <boxGeometry args={[0.022, 0.72, 0.012]} />
          <meshStandardMaterial
            color="#2b3b6d"
            emissive="#38bdf8"
            emissiveIntensity={0.12}
            roughness={0.4}
          />
        </mesh>

        {/* Drawstrings */}
        <mesh position={[-0.13, 0.62, 0.38]} rotation={[0.05, 0, 0.08]}>
          <cylinderGeometry args={[0.011, 0.011, 0.32, 6]} />
          <meshStandardMaterial color="#c7d2fe" roughness={0.8} />
        </mesh>
        <mesh position={[0.13, 0.62, 0.38]} rotation={[0.05, 0, -0.08]}>
          <cylinderGeometry args={[0.011, 0.011, 0.32, 6]} />
          <meshStandardMaterial color="#c7d2fe" roughness={0.8} />
        </mesh>

        {/* VN chest patch */}
        <mesh position={[0, 0.3, 0.375]}>
          <planeGeometry args={[0.5, 0.26]} />
          <meshBasicMaterial map={textures.logo} transparent toneMapped={false} />
        </mesh>

        {/* Shoulders */}
        <mesh position={[-0.6, 0.63, 0]} castShadow>
          <sphereGeometry args={[0.23, 24, 18]} />
          <meshStandardMaterial color="#111c38" roughness={0.72} />
        </mesh>
        <mesh position={[0.6, 0.63, 0]} castShadow>
          <sphereGeometry args={[0.23, 24, 18]} />
          <meshStandardMaterial color="#111c38" roughness={0.72} />
        </mesh>

        {/* Left arm */}
        <group ref={leftShoulder} position={[-0.6, 0.6, 0]} rotation={[-0.94, 0, -0.16]}>
          <mesh position={[0, -0.29, 0]} castShadow>
            <capsuleGeometry args={[0.155, 0.32, 8, 16]} />
            <meshStandardMaterial color="#101a34" roughness={0.76} />
          </mesh>
          <group ref={leftElbow} position={[0, -0.58, 0]} rotation={[-0.62, 0, 0]}>
            <mesh position={[0, -0.28, 0]} castShadow>
              <capsuleGeometry args={[0.13, 0.34, 8, 16]} />
              <meshStandardMaterial color="#0e1830" roughness={0.76} />
            </mesh>
            <mesh position={[0, -0.55, 0]} castShadow>
              <sphereGeometry args={[0.14, 20, 16]} />
              <meshStandardMaterial color="#c98c63" roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.64, 0.02]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.2, 0.12, 0.16]} />
              <meshStandardMaterial color="#c98c63" roughness={0.68} />
            </mesh>
          </group>
        </group>

        {/* Right arm */}
        <group ref={rightShoulder} position={[0.6, 0.6, 0]} rotation={[-0.94, 0, -0.16]}>
          <mesh position={[0, -0.29, 0]} castShadow>
            <capsuleGeometry args={[0.155, 0.32, 8, 16]} />
            <meshStandardMaterial color="#101a34" roughness={0.76} />
          </mesh>
          <group ref={rightElbow} position={[0, -0.58, 0]} rotation={[-0.62, 0, 0]}>
            <mesh position={[0, -0.28, 0]} castShadow>
              <capsuleGeometry args={[0.13, 0.34, 8, 16]} />
              <meshStandardMaterial color="#0e1830" roughness={0.76} />
            </mesh>
            <mesh position={[0, -0.55, 0]} castShadow>
              <sphereGeometry args={[0.14, 20, 16]} />
              <meshStandardMaterial color="#c98c63" roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.64, 0.02]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.2, 0.12, 0.16]} />
              <meshStandardMaterial color="#c98c63" roughness={0.68} />
            </mesh>
          </group>
        </group>

        {/* Neck */}
        <mesh position={[0, 0.92, 0.03]} castShadow>
          <cylinderGeometry args={[0.18, 0.21, 0.2, 20]} />
          <meshStandardMaterial color="#b97c55" roughness={0.7} />
        </mesh>

        {/* Head */}
        <group ref={head} position={[0, 1.34, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.47, 40, 32]} />
            <meshStandardMaterial color="#d9a077" roughness={0.6} metalness={0.02} />
          </mesh>
          <mesh position={[0, 0.02, -0.02]} scale={[0.96, 1.02, 0.94]}>
            <sphereGeometry args={[0.47, 40, 32]} />
            <meshStandardMaterial color="#d9a077" roughness={0.6} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.44, 0, 0]} scale={[0.5, 1, 0.7]} castShadow>
            <sphereGeometry args={[0.14, 16, 12]} />
            <meshStandardMaterial color="#c98c63" roughness={0.7} />
          </mesh>
          <mesh position={[0.44, 0, 0]} scale={[0.5, 1, 0.7]} castShadow>
            <sphereGeometry args={[0.14, 16, 12]} />
            <meshStandardMaterial color="#c98c63" roughness={0.7} />
          </mesh>

          {/* Hair cap */}
          <mesh position={[0, 0.09, -0.03]} rotation={[0.1, 0, 0]} castShadow>
            <sphereGeometry args={[0.49, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#241a17" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.05, -0.2]} scale={[1.02, 1.05, 0.9]} castShadow>
            <sphereGeometry args={[0.47, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
            <meshStandardMaterial color="#241a17" roughness={0.85} />
          </mesh>

          {/* Fringe */}
          {[
            [-0.28, 0.32, 0.28, 0.15],
            [-0.12, 0.38, 0.3, 0.17],
            [0.05, 0.4, 0.29, 0.18],
            [0.22, 0.35, 0.27, 0.15],
            [0.33, 0.24, 0.24, 0.13],
            [-0.35, 0.2, 0.24, 0.12],
          ].map(([x, y, z, r], index) => (
            <mesh key={index} position={[x, y, z]} scale={[1.2, 0.8, 0.9]} castShadow>
              <sphereGeometry args={[r, 18, 14]} />
              <meshStandardMaterial color="#241a17" roughness={0.9} />
            </mesh>
          ))}

          {/* Sideburns */}
          <mesh position={[-0.42, 0.06, 0.16]} scale={[0.6, 1.4, 0.5]}>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color="#1d1412" roughness={0.9} />
          </mesh>
          <mesh position={[0.42, 0.06, 0.16]} scale={[0.6, 1.4, 0.5]}>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color="#1d1412" roughness={0.9} />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.18, 0.13, 0.43]} rotation={[0, 0, -0.08]}>
            <boxGeometry args={[0.17, 0.026, 0.03]} />
            <meshStandardMaterial color="#2a1c17" roughness={0.9} />
          </mesh>
          <mesh position={[0.18, 0.13, 0.43]} rotation={[0, 0, 0.08]}>
            <boxGeometry args={[0.17, 0.026, 0.03]} />
            <meshStandardMaterial color="#2a1c17" roughness={0.9} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.17, 0.045, 0.42]} scale={[1, 0.86, 0.5]}>
            <sphereGeometry args={[0.075, 20, 16]} />
            <meshStandardMaterial color="#f5f7ff" roughness={0.25} />
          </mesh>
          <mesh position={[0.17, 0.045, 0.42]} scale={[1, 0.86, 0.5]}>
            <sphereGeometry args={[0.075, 20, 16]} />
            <meshStandardMaterial color="#f5f7ff" roughness={0.25} />
          </mesh>
          <mesh position={[-0.17, 0.045, 0.455]}>
            <sphereGeometry args={[0.036, 16, 12]} />
            <meshStandardMaterial color="#22150f" roughness={0.2} />
          </mesh>
          <mesh position={[0.17, 0.045, 0.455]}>
            <sphereGeometry args={[0.036, 16, 12]} />
            <meshStandardMaterial color="#22150f" roughness={0.2} />
          </mesh>
          <mesh position={[-0.16, 0.058, 0.48]}>
            <sphereGeometry args={[0.011, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.18, 0.058, 0.48]}>
            <sphereGeometry args={[0.011, 8, 8]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Glasses */}
          <mesh position={[-0.17, 0.045, 0.468]}>
            <torusGeometry args={[0.115, 0.009, 8, 32]} />
            <meshStandardMaterial color="#0b1020" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0.17, 0.045, 0.468]}>
            <torusGeometry args={[0.115, 0.009, 8, 32]} />
            <meshStandardMaterial color="#0b1020" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[-0.17, 0.045, 0.467]}>
            <circleGeometry args={[0.108, 24]} />
            <meshPhysicalMaterial
              color="#9dd7ff"
              transparent
              opacity={0.14}
              roughness={0.08}
              metalness={0}
              transmission={0.4}
            />
          </mesh>
          <mesh position={[0.17, 0.045, 0.467]}>
            <circleGeometry args={[0.108, 24]} />
            <meshPhysicalMaterial
              color="#9dd7ff"
              transparent
              opacity={0.14}
              roughness={0.08}
              metalness={0}
              transmission={0.4}
            />
          </mesh>
          <mesh position={[0, 0.045, 0.47]}>
            <boxGeometry args={[0.075, 0.014, 0.014]} />
            <meshStandardMaterial color="#0b1020" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.29, 0.05, 0.38]} rotation={[0, 0.35, 0]}>
            <boxGeometry args={[0.14, 0.014, 0.012]} />
            <meshStandardMaterial color="#0b1020" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0.29, 0.05, 0.38]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.14, 0.014, 0.012]} />
            <meshStandardMaterial color="#0b1020" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.04, 0.455]} rotation={[0.25, 0, 0]}>
            <coneGeometry args={[0.055, 0.13, 12]} />
            <meshStandardMaterial color="#c98c63" roughness={0.7} />
          </mesh>

          {/* Smile */}
          <mesh position={[0, -0.19, 0.425]} rotation={[0.1, 0, Math.PI]}>
            <torusGeometry args={[0.082, 0.011, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#7f3b34" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.135, 0.45]} rotation={[0.1, 0, 0]}>
            <boxGeometry args={[0.13, 0.02, 0.02]} />
            <meshStandardMaterial color="#b57457" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Desk */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[4.5, 0.12, 1.55]}
          radius={0.05}
          smoothness={4}
          position={[0, 0.1, 1.02]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#111a33" roughness={0.5} metalness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.165, 1.79]}>
          <boxGeometry args={[4.48, 0.012, 0.02]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.5} />
        </mesh>
        {[-2.06, 2.06].map((x) => (
          <mesh key={x} position={[x, -0.55, 1.05]} castShadow>
            <boxGeometry args={[0.11, 1.3, 0.11]} />
            <meshStandardMaterial color="#0b1224" roughness={0.45} metalness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, -1.18, 1.05]}>
          <boxGeometry args={[4.1, 0.06, 1.1]} />
          <meshStandardMaterial color="#080d1b" roughness={0.6} metalness={0.3} />
        </mesh>

        {/* Laptop */}
        <group position={[0, 0.17, 1.0]}>
          <RoundedBox
            args={[1.24, 0.06, 0.82]}
            radius={0.025}
            smoothness={3}
            position={[0, 0.02, 0]}
            castShadow
          >
            <meshStandardMaterial color="#151e36" roughness={0.35} metalness={0.7} />
          </RoundedBox>
          <mesh position={[0, 0.052, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.08, 0.62]} />
            <meshBasicMaterial map={textures.keyboard} toneMapped={false} />
          </mesh>
          <RoundedBox
            args={[1.24, 0.74, 0.035]}
            radius={0.025}
            smoothness={3}
            position={[0, 0.43, 0.41]}
            rotation={[-0.22, 0, 0]}
            castShadow
          >
            <meshStandardMaterial color="#111a30" roughness={0.32} metalness={0.72} />
          </RoundedBox>
          <mesh position={[0, 0.44, 0.432]} rotation={[-0.22, 0, 0]}>
            <planeGeometry args={[0.56, 0.28]} />
            <meshBasicMaterial map={textures.logo} transparent toneMapped={false} />
          </mesh>
          <pointLight
            ref={screenLight}
            position={[0, 0.45, -0.5]}
            color="#38bdf8"
            intensity={1.5}
            distance={2.8}
            decay={2}
          />
        </group>

        {/* Mouse */}
        <mesh position={[0.86, 0.19, 1.08]} scale={[0.75, 0.45, 1]} castShadow>
          <sphereGeometry args={[0.1, 18, 12]} />
          <meshStandardMaterial color="#16203a" roughness={0.4} metalness={0.5} />
        </mesh>

        {/* Mug */}
        <group position={[-1.25, 0.17, 1.02]}>
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.2, 20]} />
            <meshStandardMaterial color="#141d38" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.088, 0.088, 0.012, 20]} />
            <meshStandardMaterial
              color="#2b1a10"
              emissive="#f59e0b"
              emissiveIntensity={0.08}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0.11, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.06, 0.016, 8, 20]} />
            <meshStandardMaterial color="#141d38" roughness={0.5} metalness={0.3} />
          </mesh>
        </group>

        {/* Plant */}
        <group position={[-1.78, 0.17, 1.14]}>
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.08, 0.2, 16]} />
            <meshStandardMaterial color="#16203a" roughness={0.6} />
          </mesh>
          {[
            [0, 0.34, 0, 0.17],
            [-0.12, 0.27, 0.02, 0.11],
            [0.12, 0.3, -0.02, 0.12],
            [0.02, 0.26, 0.1, 0.1],
          ].map(([x, y, z, r], index) => (
            <mesh key={index} position={[x, y, z]} scale={[0.65, 1.2, 0.45]} castShadow>
              <sphereGeometry args={[r, 14, 10]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#2f9e63" : "#268a57"}
                roughness={0.75}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
