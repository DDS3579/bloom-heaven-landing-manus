import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CONFIG = {
  rose: {
    rings: [8, 10, 12],
    color: '#c73d6b',
    secondary: '#8c173c',
    width: 0.38,
    length: 0.9,
    cup: 1.15,
    stem: 2.8,
    center: '#f6d49d'
  },
  tulip: {
    rings: [3, 3, 4],
    color: '#f26b8e',
    secondary: '#e7b0bf',
    width: 0.5,
    length: 1.1,
    cup: 0.7,
    stem: 3.6,
    center: '#f7d9e3'
  },
  lily: {
    rings: [3, 3],
    color: '#fff2fb',
    secondary: '#f2d1e0',
    width: 0.62,
    length: 1.4,
    cup: 0.35,
    stem: 3.2,
    center: '#f2b355'
  },
  peony: {
    rings: [10, 12, 14, 16],
    color: '#f8b9c9',
    secondary: '#ffdbe6',
    width: 0.44,
    length: 0.95,
    cup: 1.35,
    stem: 2.9,
    center: '#f6d49d'
  }
};

function createPetalGeometry(width, length) {
  const geometry = new THREE.PlaneGeometry(width, length, 8, 18);
  const position = geometry.attributes.position;

  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    const x = position.getX(i);
    const lift = Math.sin((y / length + 0.5) * Math.PI) * 0.12;
    const curl = Math.pow(Math.abs(x) / width, 1.4) * 0.06;
    position.setZ(i, lift + curl);
  }

  geometry.computeVertexNormals();
  return geometry;
}

export default function ProceduralFlower({
  variant = 'rose',
  bloom = 1,
  scale = 1,
  stemHeight,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  sway = 1,
  opacity = 1
}) {
  const group = useRef();
  const config = CONFIG[variant];
  const petalGeometry = useMemo(() => createPetalGeometry(config.width, config.length), [config.width, config.length]);
  const leafGeometry = useMemo(() => createPetalGeometry(0.24, 0.5), []);
  const petals = useMemo(() => {
    let runningIndex = 0;
    return config.rings.flatMap((count, ringIndex) => {
      const radius = 0.08 + ringIndex * 0.13;
      const y = ringIndex * 0.11;
      return Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2 + ringIndex * 0.27;
        const closedAngle = config.cup + ringIndex * 0.14;
        const openAngle = 0.25 + ringIndex * 0.04;
        const palette = index % 2 === 0 ? config.color : config.secondary;
        runningIndex += 1;
        return {
          key: `${ringIndex}-${index}-${runningIndex}`,
          angle,
          radius,
          y,
          openAngle: THREE.MathUtils.lerp(closedAngle, openAngle, bloom),
          twist: (index % 2 === 0 ? -1 : 1) * (0.14 + ringIndex * 0.03),
          color: palette,
          scaleX: 1 - ringIndex * 0.04,
          scaleY: 0.95 + ringIndex * 0.05
        };
      });
    });
  }, [bloom, config]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = Math.sin(t * 0.7 + position[0]) * 0.03 * sway;
    group.current.rotation.x = rotation[0] + Math.cos(t * 0.45 + position[2]) * 0.01 * sway;
    group.current.position.y = position[1] + Math.sin(t * 0.9 + position[0] + position[2]) * 0.06 * sway;
  });

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, -(stemHeight || config.stem) / 2, 0]} castShadow={false} receiveShadow={false}>
        <cylinderGeometry args={[0.04, 0.055, stemHeight || config.stem, 12]} />
        <meshStandardMaterial color="#345a3d" roughness={0.78} metalness={0.05} transparent opacity={opacity} />
      </mesh>

      {[-0.35, 0.45].map((offset, index) => (
        <mesh
          key={offset}
          geometry={leafGeometry}
          position={[offset * 0.24, -(stemHeight || config.stem) * 0.24 - index * 0.2, 0]}
          rotation={[index === 0 ? 1.1 : -1.1, offset * 2.4, offset > 0 ? -0.65 : 0.65]}
          scale={[1.1, 1.35, 1]}
        >
          <meshStandardMaterial color={index === 0 ? '#4f7b52' : '#406245'} roughness={0.85} transparent opacity={opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}

      <group position={[0, 0, 0]}>
        {petals.map((petal) => (
          <mesh
            key={petal.key}
            geometry={petalGeometry}
            position={[Math.cos(petal.angle) * petal.radius, petal.y, Math.sin(petal.angle) * petal.radius]}
            rotation={[petal.openAngle, petal.angle, petal.twist]}
            scale={[petal.scaleX, petal.scaleY, 1]}
          >
            <meshPhysicalMaterial
              color={petal.color}
              roughness={0.48}
              metalness={0.03}
              thickness={0.8}
              transmission={0.02}
              transparent
              opacity={opacity}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={config.center} emissive={config.center} emissiveIntensity={0.18} roughness={0.5} transparent opacity={opacity} />
        </mesh>
      </group>
    </group>
  );
}
