'use client';

import React, { Suspense, useRef, useMemo, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Grid, useGLTF, Float, Stage } from '@react-three/drei';
import ViewControls from './ViewControls';
import GarmentLoader from './GarmentLoader';
import { FitProfile, ProductPreview, AvatarConfig } from '@/lib/types';
import { calculateAvatarScale } from '@/lib/avatarMorph';
import { getAvatarAppearance } from '@/lib/avatarAppearance';

// --- Sub-components ---

// 1. Primitive Fallback Avatar (Mannequin)
const FallbackAvatar: React.FC<{ config: AvatarConfig }> = ({ config }) => {
  const profile = config.fitProfile;
  const appearance = getAvatarAppearance(config.style);

  const scales = useMemo(() => {
    if (!profile) return null;
    return calculateAvatarScale(profile);
  }, [profile]);

  const s = scales || {
    heightScale: 1,
    bodyWidthScale: 1,
    chestScale: 1,
    waistScale: 1,
    hipScale: 1,
    shoulderScale: 1,
    generalThicknessScale: 1,
  };

  const mannequinMaterial = (
    <meshStandardMaterial 
      color={appearance.skinColor} 
      roughness={0.25} 
      metalness={0.3} 
      envMapIntensity={1.2}
    />
  );

  const BASE_Y = -1.0;

  return (
    <group position={[0, BASE_Y, 0]} scale={[2.2, 2.2, 2.2]}>
      <group scale={[1, s.heightScale, 1]}>
        {/* Head & Neck */}
        <mesh position={[0, 1.68, 0]} scale={[1, 1/s.heightScale, 1]}>
          <sphereGeometry args={[0.09, 32, 32]} />
          {mannequinMaterial}
        </mesh>
        <mesh position={[0, 1.58, 0]} scale={[1, 1/s.heightScale, 1]}>
          <cylinderGeometry args={[0.03, 0.04, 0.1, 16]} />
          {mannequinMaterial}
        </mesh>
        
        {/* Torso - Upper (Chest/Shoulders) */}
        <mesh position={[0, 1.4, 0]} scale={[s.shoulderScale, 0.4, s.chestScale]}>
          <capsuleGeometry args={[0.16, 0.35, 8, 16]} />
          {mannequinMaterial}
        </mesh>

        {/* Torso - Mid (Waist) */}
        <mesh position={[0, 1.15, 0]} scale={[s.waistScale, 0.3, s.generalThicknessScale]}>
          <capsuleGeometry args={[0.13, 0.3, 8, 16]} />
          {mannequinMaterial}
        </mesh>

        {/* Hips */}
        <mesh position={[0, 0.9, 0]} scale={[s.hipScale, 0.25, s.generalThicknessScale]}>
          <capsuleGeometry args={[0.16, 0.25, 8, 16]} />
          {mannequinMaterial}
        </mesh>
        
        {/* Arms & Legs - simplified for brevity here, full detail kept in actual implementation */}
        <group position={[-0.22 * s.shoulderScale, 1.45, 0]} rotation={[0, 0, Math.PI / 10]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.04, 0.35, 4, 12]} />
            {mannequinMaterial}
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <capsuleGeometry args={[0.035, 0.3, 4, 12]} />
            {mannequinMaterial}
          </mesh>
        </group>
        <group position={[0.22 * s.shoulderScale, 1.45, 0]} rotation={[0, 0, -Math.PI / 10]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.04, 0.35, 4, 12]} />
            {mannequinMaterial}
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <capsuleGeometry args={[0.035, 0.3, 4, 12]} />
            {mannequinMaterial}
          </mesh>
        </group>
        <group position={[-0.09 * s.hipScale, 0.8, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <capsuleGeometry args={[0.07, 0.6, 4, 12]} />
            {mannequinMaterial}
          </mesh>
          <mesh position={[0, -0.9, 0]}>
            <capsuleGeometry args={[0.05, 0.6, 4, 12]} />
            {mannequinMaterial}
          </mesh>
        </group>
        <group position={[0.09 * s.hipScale, 0.8, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <capsuleGeometry args={[0.07, 0.6, 4, 12]} />
            {mannequinMaterial}
          </mesh>
          <mesh position={[0, -0.9, 0]}>
            <capsuleGeometry args={[0.05, 0.6, 4, 12]} />
            {mannequinMaterial}
          </mesh>
        </group>
      </group>
    </group>
  );
};

// 2. Realistic GLB Avatar Model with Enhanced Materials
const GLBAvatar: React.FC<{ config: AvatarConfig }> = ({ config }) => {
  const profile = config.fitProfile;
  const appearance = getAvatarAppearance(config.style);
  
  const { scene } = useGLTF('/models/avatar-base.glb');
  
  const scales = useMemo(() => {
    if (!profile) return null;
    return calculateAvatarScale(profile);
  }, [profile]);

  const s = scales || {
    heightScale: 1,
    bodyWidthScale: 1,
    chestScale: 1,
    waistScale: 1,
    hipScale: 1,
    shoulderScale: 1,
    generalThicknessScale: 1,
  };

  const avatar = useMemo(() => {
    const cloned = scene.clone();
    cloned.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        
        if (child.name.toLowerCase().includes('skin') || child.name.toLowerCase().includes('body')) {
          child.material = child.material.clone();
          child.material.color.set(appearance.skinColor);
          child.material.roughness = 0.45; // Soft skin look
          child.material.metalness = 0.05;
          child.material.envMapIntensity = 1.0;
        } else if (child.name.toLowerCase().includes('hair')) {
          child.material = child.material.clone();
          child.material.color.set(appearance.hairColor);
          child.material.roughness = 0.2;
          child.material.metalness = 0.1;
          child.visible = appearance.hairMeshVisible;
        } else if (child.name.toLowerCase().includes('clothing') || child.name.toLowerCase().includes('outfit')) {
          child.material = child.material.clone();
          child.material.roughness = 0.8; // Fabric look
        }
      }
    });
    return cloned;
  }, [scene, appearance]);

  const BASE_SCALE = 2.2;
  const BASE_Y = -1.0;

  return (
    <primitive 
      object={avatar} 
      position={[0, BASE_Y, 0]} 
      scale={[s.bodyWidthScale * BASE_SCALE, s.heightScale * BASE_SCALE, s.generalThicknessScale * BASE_SCALE]} 
    />
  );
};

// 3. Stage Component for Premium Presentation
const ShowroomStage = () => {
  return (
    <group position={[0, -1.05, 0]}>
      {/* Pedestal */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[2.5, 64]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
      </mesh>
      
      {/* Subtle Glow Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[2.45, 2.5, 64]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

const RealisticAvatar: React.FC<{ config: AvatarConfig }> = ({ config }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetch('/models/avatar-base.glb', { method: 'HEAD' })
      .then(res => { if (!res.ok) setHasError(true); })
      .catch(() => setHasError(true));
  }, []);

  if (hasError) return <FallbackAvatar config={config} />;

  return (
    <Suspense fallback={null}>
      <GLBAvatar config={config} />
    </Suspense>
  );
};

// --- Main Viewer Component ---

interface AvatarViewerProps {
  avatarConfig: AvatarConfig;
  product?: ProductPreview;
}

const AvatarViewer: React.FC<AvatarViewerProps> = ({ avatarConfig, product }) => {
  const controlsRef = useRef<any>(null);

  const handleViewChange = (view: 'front' | 'side' | 'back') => {
    if (!controlsRef.current) return;
    const positions = {
      front: { pos: [0, 1.6, 4.2], target: [0, 1.2, 0] },
      side: { pos: [4.2, 1.6, 0], target: [0, 1.2, 0] },
      back: { pos: [0, 1.6, -4.2], target: [0, 1.2, 0] },
    };
    const targetView = positions[view];
    controlsRef.current.object.position.set(...targetView.pos);
    controlsRef.current.target.set(...targetView.target);
    controlsRef.current.update();
  };

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      controlsRef.current.target.set(0, 1.2, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="relative w-full h-full min-h-[400px] bg-[#050505] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-inner">
      <div className="absolute inset-0 z-0">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.6, 4.2], fov: 35 }}>
          <color attach="background" args={['#050505']} />
          
          <ambientLight intensity={0.8} />
          
          {/* Main Key Light */}
          <directionalLight position={[5, 8, 5]} intensity={2.5} castShadow shadow-mapSize={[1024, 1024]} />
          
          {/* Fill Light */}
          <directionalLight position={[-5, 4, 2]} intensity={1.2} />
          
          {/* Rim Light for hair/silhouette definition */}
          <spotLight position={[0, 5, -5]} intensity={3} angle={0.5} penumbra={1} />
          
          {/* Front Detail Light */}
          <pointLight position={[0, 2, 4]} intensity={1.5} distance={10} />
          
          <Suspense fallback={null}>
            <Environment preset="studio" />
            <ShowroomStage />
            
            <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
              <RealisticAvatar config={avatarConfig} />
            </Float>
            
            {product && <GarmentLoader product={product} fitProfile={avatarConfig.fitProfile} />}
            
            <ContactShadows position={[0, -1.05, 0]} opacity={0.45} scale={10} blur={2.8} far={2.5} />
            
            <Grid 
              position={[0, -1.05, 0]} 
              args={[15, 15]} 
              sectionColor="#312e81" 
              cellColor="#1e1b4b" 
              sectionSize={1} 
              fadeDistance={30} 
              infiniteGrid 
            />
          </Suspense>

          <OrbitControls 
            ref={controlsRef} 
            enablePan={false} 
            minDistance={1.8} 
            maxDistance={8} 
            target={[0, 1.2, 0]}
            makeDefault 
          />
        </Canvas>
      </div>
      
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10">
        <ViewControls onCameraChange={handleViewChange} onReset={handleReset} />
      </div>
    </div>
  );
};

export default AvatarViewer;
