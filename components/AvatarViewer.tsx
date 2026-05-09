'use client';

import { Suspense, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { FitProfile } from '@/lib/types';
import { calculateAvatarScales } from '@/lib/avatarMorph';
import ViewControls from './ViewControls';
import GarmentLoader from './GarmentLoader';

interface Props {
  profile: FitProfile;
  garmentTemplate: string;
  color: string;
}

function AvatarModel({ profile, garmentTemplate, color }: Props) {
  const scales = calculateAvatarScales(profile);
  
  return (
    <group>
      {/* Base Avatar Mesh (Placeholder if GLB not loaded) */}
      <mesh scale={[scales.overall.x, scales.overall.y, scales.overall.z]} position={[0, 0, 0]}>
        <capsuleGeometry args={[0.3, 1.2, 4, 16]} />
        <meshStandardMaterial color="#333" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Garment Loader */}
      <Suspense fallback={null}>
        <GarmentLoader 
          template={garmentTemplate} 
          color={color} 
          scales={scales} 
        />
      </Suspense>
    </group>
  );
}

export default function AvatarViewer(props: Props) {
  const controlsRef = useRef<any>(null);

  const handleCameraChange = (view: 'front' | 'back' | 'side') => {
    if (!controlsRef.current) return;
    
    const positions = {
      front: [0, 0, 4],
      back: [0, 0, -4],
      side: [4, 0, 0]
    };
    
    // Simple position update (could be animated with gsap)
    // controlsRef.current.object.position.set(...positions[view]);
  };

  const handleReset = () => {
    if (controlsRef.current) controlsRef.current.reset();
  };

  return (
    <div className="w-full h-full bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 4]} fov={40} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} contactShadow={false}>
            <AvatarModel {...props} />
          </Stage>
          <ContactShadows 
            position={[0, -0.9, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={1} 
          />
        </Suspense>

        <OrbitControls 
          ref={controlsRef}
          enablePan={false} 
          minDistance={2} 
          maxDistance={8} 
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>

      <ViewControls onCameraChange={handleCameraChange} onReset={handleReset} />
    </div>
  );
}
