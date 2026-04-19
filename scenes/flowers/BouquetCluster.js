import { useMemo } from 'react';
import { Float } from '@react-three/drei';
import ProceduralFlower from '@/scenes/flowers/ProceduralFlower';

const DEFAULT_FLOWERS = [
  { variant: 'rose', position: [0, 0.8, 0.2], rotation: [0.18, 0.2, 0], scale: 1.1 },
  { variant: 'peony', position: [-0.9, 0.45, 0.3], rotation: [0.15, -0.6, 0], scale: 1 },
  { variant: 'tulip', position: [0.95, 0.55, -0.1], rotation: [0.1, 0.9, 0], scale: 1 },
  { variant: 'lily', position: [-0.15, 0.35, -0.8], rotation: [0.28, -1.1, 0], scale: 0.95 },
  { variant: 'rose', position: [0.55, 0.2, 0.7], rotation: [0.2, 1.1, 0], scale: 0.92 },
  { variant: 'peony', position: [-0.55, 0.15, -0.65], rotation: [0.18, -0.2, 0], scale: 0.88 }
];

export default function BouquetCluster({ progress = 1, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0], hovered = false }) {
  const flowers = useMemo(() => DEFAULT_FLOWERS, []);

  return (
    <Float speed={hovered ? 1.9 : 1.15} floatIntensity={hovered ? 0.45 : 0.22} rotationIntensity={hovered ? 0.2 : 0.08}>
      <group position={position} rotation={rotation} scale={scale * (hovered ? 1.05 : 1)}>
        <mesh position={[0, -1.35, 0]} rotation={[0.15, 0, 0]}>
          <coneGeometry args={[1.1, 1.9, 5, 1, true]} />
          <meshPhysicalMaterial color="#3a222e" transparent opacity={0.66} roughness={0.24} metalness={0.08} side={2} />
        </mesh>
        <mesh position={[0, -0.5, 0]} rotation={[0, 0, Math.PI / 18]}>
          <torusGeometry args={[0.38, 0.035, 12, 48]} />
          <meshStandardMaterial color="#f1c78a" emissive="#e8c07d" emissiveIntensity={0.15} roughness={0.4} />
        </mesh>
        {flowers.map((flower, index) => (
          <ProceduralFlower
            key={`${flower.variant}-${index}`}
            variant={flower.variant}
            position={[flower.position[0] * progress * 1.4, flower.position[1] * progress, flower.position[2] * progress * 1.2]}
            rotation={flower.rotation}
            scale={flower.scale}
            sway={0.8 + index * 0.12}
            bloom={Math.min(1, progress * 1.1)}
            opacity={0.6 + progress * 0.4}
          />
        ))}
      </group>
    </Float>
  );
}
