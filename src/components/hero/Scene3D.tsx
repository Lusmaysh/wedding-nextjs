import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { WeddingModel } from './WeddingModel';
import { useRef } from 'react';
import * as THREE from 'three';

function ParallaxGroup({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (group.current) {
      const scrollY = window.scrollY;
      // Move the group up slightly as user scrolls down to create parallax
      // The factor 0.0015 determines the speed relative to scroll
      group.current.position.y = scrollY * 0.0015;
    }
  });

  return <group ref={group}>{children}</group>;
}

export function Scene3D({ className = "bg-stone-100" }: { className?: string }) {
  return (
    <div className={`fixed inset-0 -z-10 w-full h-full pointer-events-none ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        {/* Dramatic, romantic lighting */}
        <ambientLight intensity={0.2} /> {/* Lower ambient for more contrast */}
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1.5} 
          castShadow 
        />
        <pointLight 
          position={[-10, -10, -10]} 
          color="#ffb6c1" // Romantic pink tint
          intensity={0.8} 
        />
        <pointLight 
          position={[5, 5, -5]} 
          color="#ffd700" // Subtle gold rim light
          intensity={0.5} 
        />
        
        <ParallaxGroup>
          <WeddingModel />
        </ParallaxGroup>
        
        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
