"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Ground from "./Ground";
import Lighting from "./Lighting";

export default function Scene() {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 4, 10],
        fov: 60,
      }}
    >
      <fog attach="fog" args={["#87CEEB", 10, 40]} />

      <Lighting />

      <Ground />

      <OrbitControls />
    </Canvas>
  );
}