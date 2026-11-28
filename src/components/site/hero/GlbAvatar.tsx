"use client";

import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GlbAvatar({
  url,
  scale = 1,
  rotation = 0,
  positionY = 0,
}: {
  url: string;
  scale?: number;
  rotation?: number;
  positionY?: number;
}) {
  const gltf = useGLTF(url);
  const group = useRef<THREE.Group>(null);
  const { actions, names } = useAnimations(gltf.animations, group);

  const model = useMemo(() => {
    const scene = gltf.scene;
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const targetHeight = 2.75;
    const factor = size.y > 0 ? targetHeight / size.y : 1;

    return {
      factor,
      offsetX: -center.x * factor,
      offsetY: -box.min.y * factor - 1.3,
      offsetZ: -center.z * factor,
    };
  }, [gltf.scene]);

  useEffect(() => {
    if (!names.length) return;
    const action = actions[names[0]];
    action?.reset().fadeIn(0.4).play();
    return () => {
      action?.fadeOut(0.3);
    };
  }, [actions, names]);

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.0015;
    }
  });

  return (
    <group
      ref={group}
      position={[model.offsetX, model.offsetY + positionY, model.offsetZ]}
      scale={model.factor * scale}
      rotation={[0, THREE.MathUtils.degToRad(rotation), 0]}
    >
      <primitive object={gltf.scene} />
    </group>
  );
}
