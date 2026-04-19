import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import FlowerWorld from '@/scenes/FlowerWorld';

export default function BloomCanvas({ progress, hoveredBouquet }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 38, near: 0.1, far: 100 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      performance={{ min: 0.6 }}
      shadows={false}
    >
      <Suspense fallback={null}>
        <AdaptiveDpr pixelated />
        <color attach="background" args={['#09030a']} />
        <fog attach="fog" args={['#09030a', 8, 26]} />
        <FlowerWorld progress={progress} hoveredBouquet={hoveredBouquet} />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
