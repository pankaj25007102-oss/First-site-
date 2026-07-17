import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';
import { FunkyMesh } from './FunkyMesh';
import { useMousePosition } from '../../hooks/useMousePosition';

export const SceneContainer: React.FC = () => {
  const mouse = useMousePosition();

  return (
    <div className="canvas-wrapper">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        className="canvas-interactive"
        style={{ pointerEvents: 'auto' }}
        shadows
      >
        <ambientLight intensity={0.4} />
        
        {/* Colorful lighting that complements the premium vibe */}
        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <directionalLight position={[-5, 5, 2]} intensity={0.8} color="#00ffff" />
        <directionalLight position={[5, -5, 2]} intensity={1.2} color="#ff00ff" />
        
        <Center>
          <FunkyMesh mouse={mouse} />
        </Center>
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};
