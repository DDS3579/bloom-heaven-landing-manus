import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { smoothstep } from '@/animations/useScrollProgress';

export default function PetalField({ progress = 0 }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color('#f6b7c7'), []);
  const petals = useMemo(
    () =>
      Array.from({ length: 140 }, (_, index) => ({
        seed: index * 0.13,
        origin: new THREE.Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5),
        drift: new THREE.Vector3((Math.random() - 0.5) * 0.7, Math.random() * 0.5 + 0.1, (Math.random() - 0.5) * 0.9),
        scale: 0.04 + Math.random() * 0.08,
        rotation: new THREE.Vector3(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      })),
    []
  );

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const burst = smoothstep(progress, 0.86, 1);
    const intro = 1 - smoothstep(progress, 0.15, 0.3) * 0.5;

    petals.forEach((petal, index) => {
      const loop = t * (0.3 + petal.scale * 8) + petal.seed;
      const radius = 0.4 + burst * 2.8;
      dummy.position.set(
        petal.origin.x + Math.sin(loop) * 0.55 * intro + burst * petal.drift.x * radius,
        petal.origin.y + ((loop * 0.38) % 5) - 2.3 + burst * 1.2,
        petal.origin.z + Math.cos(loop * 1.2) * 0.4 + burst * petal.drift.z * radius
      );
      dummy.rotation.set(
        petal.rotation.x + loop * 0.9,
        petal.rotation.y + loop * 0.6,
        petal.rotation.z + loop * 0.8
      );
      dummy.scale.setScalar(petal.scale * (1 + burst * 1.5));
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
      mesh.current.setColorAt(index, color);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, petals.length]}>
      <planeGeometry args={[1, 0.45, 1, 1]} />
      <meshPhysicalMaterial color="#f6b7c7" roughness={0.3} metalness={0.05} side={THREE.DoubleSide} transparent opacity={0.78} />
    </instancedMesh>
  );
}
