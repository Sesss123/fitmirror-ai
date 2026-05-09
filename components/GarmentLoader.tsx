'use client';

import { useGLTF } from '@react-three/drei';
import { AvatarScales } from '@/lib/avatarMorph';
import { useEffect, useState } from 'react';
import * as THREE from 'three';

interface Props {
  template: string;
  color: string;
  scales: AvatarScales;
}

export default function GarmentLoader({ template, color, scales }: Props) {
  // In a real app, this would load the actual GLB from /public/models/garments/
  // const { scene } = useGLTF(`/models/garments/${template}`);
  
  // For the MVP with placeholders, we'll simulate the garment with a simplified mesh
  // that follows the avatar scales.
  
  return (
    <group scale={[scales.overall.x * 1.05, scales.overall.y, scales.overall.z * 1.05]}>
      {/* Simulation of a t-shirt / top garment */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.35, 0.4, 0.8, 16]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.7} 
          metalness={0.1} 
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Sleeves simulation */}
      <mesh position={[0.4, 0.6, 0]} rotation={[0, 0, -Math.PI / 4]} scale={[scales.shoulders.x, 1, 1]}>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 12]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[-0.4, 0.6, 0]} rotation={[0, 0, Math.PI / 4]} scale={[scales.shoulders.x, 1, 1]}>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 12]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  );
}

// Preload templates (optional)
// useGLTF.preload('/models/garments/tshirt-regular.glb');
