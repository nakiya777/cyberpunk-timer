"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const WireframeGlobe = dynamic(
  () => import("@/components/WireframeGlobe"),
  { ssr: false }
);

interface GlobeSceneProps {
  isVisible: boolean;
  isRotating: boolean;
}

export default function GlobeScene({ isVisible, isRotating }: GlobeSceneProps) {
  if (!isVisible) return null;

  return (
    <div 
      className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-1000 opacity-100"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <WireframeGlobe isRotating={isRotating} />
        </Suspense>
      </Canvas>
    </div>
  );
}

