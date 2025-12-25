"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface WireframeGlobeProps {
  isRotating: boolean;
}

export default function WireframeGlobe({ isRotating }: WireframeGlobeProps) {
  const mainMeshRef = useRef<THREE.Mesh>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);
  const outerMeshRef = useRef<THREE.Mesh>(null);
  const extraMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (isRotating) {
      if (mainMeshRef.current) {
        mainMeshRef.current.rotation.y += delta * 0.2; // ゆっくりと回転
      }
      if (innerMeshRef.current) {
        innerMeshRef.current.rotation.y += delta * 0.15; // 少し遅く回転
      }
      if (outerMeshRef.current) {
        outerMeshRef.current.rotation.y += delta * 0.25; // 少し速く回転
      }
      if (extraMeshRef.current) {
        extraMeshRef.current.rotation.y += delta * 0.22; // 中間速度で回転
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#9d00ff" />
      <pointLight position={[0, 10, 0]} intensity={1} color="#00ffff" />
      <pointLight position={[0, -10, 0]} intensity={1} color="#9d00ff" />
      
      {/* 外側のグローリング（パープル） */}
      <mesh ref={outerMeshRef}>
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshStandardMaterial
          wireframe
          color="#9d00ff"
          emissive="#9d00ff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* メイン地球儀（ネオンブルー） */}
      <mesh ref={mainMeshRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial
          wireframe
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* 内側のグローリング（パープル） */}
      <mesh ref={innerMeshRef}>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshStandardMaterial
          wireframe
          color="#9d00ff"
          emissive="#9d00ff"
          emissiveIntensity={0.6}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* 追加のグローリングレイヤー */}
      <mesh ref={extraMeshRef}>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshStandardMaterial
          wireframe
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.2}
        />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        autoRotateSpeed={0}
      />
    </>
  );
}

