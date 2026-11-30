"use client";

import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

export default function PostEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.5}
        luminanceThreshold={0.32}
        luminanceSmoothing={0.22}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.16} darkness={0.52} />
    </EffectComposer>
  );
}
