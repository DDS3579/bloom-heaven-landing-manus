import { useMemo, useRef } from 'react';
import { Float, Sparkles } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { mix, smoothstep } from '@/animations/useScrollProgress';
import ProceduralFlower from '@/scenes/flowers/ProceduralFlower';
import BouquetCluster from '@/scenes/flowers/BouquetCluster';
import GardenAccents from '@/scenes/environment/GardenAccents';
import PetalField from '@/scenes/particles/PetalField';

const bouquetGalleryPositions = [
  [-2.7, 0.25, -0.5],
  [0, 0.1, 0.5],
  [2.7, -0.1, -0.5]
];

export default function FlowerWorld({ progress, hoveredBouquet }) {
  const root = useRef();
  const heroRose = useRef();
  const formation = useRef();
  const gallery = useRef();
  const garden = useRef();
  const builder = useRef();
  const testimonials = useRef();
  const finale = useRef();
  const smoothed = useRef(0);
  const { camera, viewport } = useThree();
  const vector = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    smoothed.current = THREE.MathUtils.lerp(smoothed.current, progress, 0.075);
    const p = smoothed.current;
    const sceneSpan = 1 / 7;
    const s1 = smoothstep(p, 0, sceneSpan);
    const s2 = smoothstep(p, sceneSpan, sceneSpan * 2);
    const s3 = smoothstep(p, sceneSpan * 2, sceneSpan * 3);
    const s4 = smoothstep(p, sceneSpan * 3, sceneSpan * 4);
    const s5 = smoothstep(p, sceneSpan * 4, sceneSpan * 5);
    const s6 = smoothstep(p, sceneSpan * 5, sceneSpan * 6);
    const s7 = smoothstep(p, sceneSpan * 6, 1);

    const time = state.clock.elapsedTime;
    const isMobile = viewport.width < 7;
    const depth = isMobile ? 7.4 : 8.5;

    let camX = 0;
    let camY = mix(0.4, 0.8, s1);
    let camZ = mix(depth, 4.3, s1);
    let lookX = 0;
    let lookY = 0.5;
    let lookZ = 0;

    if (p >= sceneSpan) {
      const local = s2;
      camX = mix(0, -0.8, local);
      camY = mix(0.8, 0.9, local);
      camZ = mix(4.3, 5.4, local);
      lookX = mix(0, 0.15, local);
      lookY = mix(0.55, 0.55, local);
      lookZ = mix(0, -0.1, local);
    }

    if (p >= sceneSpan * 2) {
      const local = s3;
      camX = mix(-0.8, 0, local);
      camY = mix(0.9, 0.3, local);
      camZ = mix(5.4, 7.2, local);
      lookX = 0;
      lookY = 0.3;
      lookZ = 0;
    }

    if (p >= sceneSpan * 3) {
      const local = s4;
      camX = mix(0, 0.7, local);
      camY = mix(0.3, 0.65, local);
      camZ = mix(7.2, 6.6, local);
      lookX = mix(0, 0.2, local);
      lookY = mix(0.3, -0.2, local);
      lookZ = mix(0, -1.1, local);
    }

    if (p >= sceneSpan * 4) {
      const local = s5;
      camX = mix(0.7, -0.55, local);
      camY = mix(0.65, 0.55, local);
      camZ = mix(6.6, 5.1, local);
      lookX = mix(0.2, 0, local);
      lookY = mix(-0.2, 0.35, local);
      lookZ = mix(-1.1, 0, local);
    }

    if (p >= sceneSpan * 5) {
      const local = s6;
      camX = mix(-0.55, 0.4, local);
      camY = mix(0.55, 0.3, local);
      camZ = mix(5.1, 5.8, local);
      lookX = mix(0, 0.1, local);
      lookY = mix(0.35, 0.4, local);
      lookZ = 0;
    }

    if (p >= sceneSpan * 6) {
      const local = s7;
      camX = mix(0.4, 0, local);
      camY = mix(0.3, 0.4, local);
      camZ = mix(5.8, 7.8, local);
      lookX = 0;
      lookY = mix(0.4, 0.2, local);
      lookZ = 0;
    }

    camera.position.lerp(vector.set(camX + Math.sin(time * 0.18) * 0.08, camY + Math.sin(time * 0.34) * 0.05, camZ), 0.08);
    camera.lookAt(lookX, lookY, lookZ);

    if (root.current) {
      root.current.rotation.y = Math.sin(time * 0.18) * 0.05;
    }
    if (heroRose.current) {
      heroRose.current.position.set(0, mix(-0.6, 0.15, s1), mix(-0.3, 0, s1));
      heroRose.current.rotation.y = time * 0.12;
      heroRose.current.scale.setScalar(0.9 + s1 * 0.65 - s2 * 0.22);
      heroRose.current.visible = p < sceneSpan * 2.15;
    }
    if (formation.current) {
      formation.current.visible = p > sceneSpan * 0.6 && p < sceneSpan * 3.05;
      formation.current.rotation.y = time * 0.25 + s2 * 0.4;
      formation.current.position.set(0, mix(-0.2, 0.2, s2), 0);
    }
    if (gallery.current) {
      gallery.current.visible = p > sceneSpan * 1.8 && p < sceneSpan * 4.05;
      gallery.current.rotation.y = time * 0.15 + s3 * 0.35;
      gallery.current.position.y = mix(-0.3, 0, s3);
    }
    if (garden.current) {
      garden.current.visible = p > sceneSpan * 2.8 && p < sceneSpan * 5.15;
      garden.current.position.z = mix(1.2, 0, s4);
      garden.current.rotation.y = s4 * 0.4;
    }
    if (builder.current) {
      builder.current.visible = p > sceneSpan * 3.9 && p < sceneSpan * 6.1;
      builder.current.rotation.y = time * 0.12 + s5 * 0.25;
      builder.current.position.set(0.25, -0.1, 0);
    }
    if (testimonials.current) {
      testimonials.current.visible = p > sceneSpan * 4.9 && p < 0.96;
      testimonials.current.rotation.y = time * 0.35 + s6 * 0.9;
      testimonials.current.position.y = 0.15;
    }
    if (finale.current) {
      finale.current.visible = p > sceneSpan * 5.85;
      finale.current.scale.setScalar(1 + s7 * 0.6);
      finale.current.rotation.y = time * 0.45;
    }
  });

  const formationFlowers = useMemo(
    () => [
      { variant: 'rose', pos: [0, 0.8, 0.1], rot: [0.2, 0.1, 0], scale: 1.2 },
      { variant: 'tulip', pos: [-1.4, -0.1, 0.6], rot: [0.1, 0.4, 0], scale: 1 },
      { variant: 'lily', pos: [1.5, 0.2, -0.4], rot: [0.35, -0.9, 0], scale: 1 },
      { variant: 'peony', pos: [-0.8, 0.15, -0.95], rot: [0.15, -0.25, 0], scale: 1.05 },
      { variant: 'rose', pos: [0.9, -0.3, 1.0], rot: [0.18, 0.9, 0], scale: 0.92 }
    ],
    []
  );

  return (
    <group ref={root}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 6, 4]} intensity={1.25} color="#fff2f7" />
      <pointLight position={[0, 2.8, 2.4]} intensity={24} distance={12} color="#ff92ba" />
      <pointLight position={[-5, -2, -4]} intensity={7} distance={16} color="#f1c78a" />
      <Sparkles count={75} size={4.2} scale={[14, 10, 10]} speed={0.26} color="#f8dbe6" />
      <PetalField progress={progress} />

      <group ref={heroRose}>
        <Float speed={1.2} floatIntensity={0.3} rotationIntensity={0.08}>
          <ProceduralFlower variant="rose" bloom={smoothstep(progress, 0.02, 0.12)} scale={1.45} sway={1.25} position={[0, 0, 0]} />
        </Float>
      </group>

      <group ref={formation}>
        {formationFlowers.map((flower, index) => {
          const localProgress = smoothstep(progress, 0.14, 0.27);
          const swirlRadius = (1 - localProgress) * (2.4 + index * 0.3);
          const swirlAngle = progress * Math.PI * 9 + index * 1.25;
          return (
            <ProceduralFlower
              key={`${flower.variant}-${index}`}
              variant={flower.variant}
              position={[
                flower.pos[0] * localProgress + Math.cos(swirlAngle) * swirlRadius,
                flower.pos[1] * localProgress + Math.sin(swirlAngle * 0.8) * 0.6,
                flower.pos[2] * localProgress + Math.sin(swirlAngle) * swirlRadius * 0.55
              ]}
              rotation={flower.rot}
              bloom={0.35 + localProgress * 0.65}
              scale={flower.scale}
              sway={1 + index * 0.08}
            />
          );
        })}
        <BouquetCluster progress={smoothstep(progress, 0.18, 0.33)} scale={1.05} position={[0, -0.2, 0]} />
      </group>

      <group ref={gallery}>
        {bouquetGalleryPositions.map((pos, index) => (
          <BouquetCluster
            key={`gallery-${index}`}
            progress={1}
            scale={index === 1 ? 0.95 : 0.82}
            position={pos}
            rotation={[0, index === 1 ? 0 : index === 0 ? 0.45 : -0.45, 0]}
            hovered={hoveredBouquet === index}
          />
        ))}
      </group>

      <group ref={garden} position={[0, -0.4, -0.8]}>
        <mesh position={[0, -2.45, -1.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[6.6, 48]} />
          <meshStandardMaterial color="#112217" roughness={0.95} metalness={0.02} />
        </mesh>
        <mesh position={[0, -2.2, -2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.8, 3.6, 48]} />
          <meshStandardMaterial color="#1e4d2f" emissive="#21492c" emissiveIntensity={0.16} roughness={0.94} />
        </mesh>
        <GardenAccents visible={smoothstep(progress, 0.42, 0.55)} />
        {['birthdays', 'anniversaries', 'weddings', 'romance', 'sympathy'].map((label, index) => {
          const angle = (index / 5) * Math.PI * 2 + 0.4;
          return (
            <group key={label} position={[Math.cos(angle) * 2.6, -0.65 + Math.sin(index) * 0.15, Math.sin(angle) * 1.8]}>
              <mesh>
                <sphereGeometry args={[0.12, 18, 18]} />
                <meshStandardMaterial color="#f3c37d" emissive="#f3c37d" emissiveIntensity={0.5} />
              </mesh>
              <mesh position={[0, -0.18, 0]}>
                <torusGeometry args={[0.18, 0.012, 12, 48]} />
                <meshStandardMaterial color="#fff2fb" emissive="#fff2fb" emissiveIntensity={0.2} />
              </mesh>
            </group>
          );
        })}
      </group>

      <group ref={builder}>
        <mesh position={[0, -1.55, -0.2]} rotation={[0.1, 0, 0]}>
          <coneGeometry args={[1.25, 2.25, 5, 1, true]} />
          <meshPhysicalMaterial color="#f7d9e3" roughness={0.22} metalness={0.06} transparent opacity={0.35 + smoothstep(progress, 0.59, 0.68) * 0.35} side={2} />
        </mesh>
        <mesh position={[0, -0.7, 0]} rotation={[0, 0, 0.12]} scale={[1, 1, 1]}>
          <torusGeometry args={[0.46, 0.05, 12, 48]} />
          <meshStandardMaterial color="#f1c78a" emissive="#e8c07d" emissiveIntensity={0.18 + smoothstep(progress, 0.66, 0.72) * 0.3} />
        </mesh>
        {Array.from({ length: 5 }, (_, index) => {
          const stemStage = smoothstep(progress, 0.58, 0.65);
          return (
            <mesh key={`stem-${index}`} position={[index * 0.18 - 0.36, -0.55 + stemStage * 0.55, index % 2 === 0 ? -0.1 : 0.1]} rotation={[0.08, index * 0.2, index % 2 ? 0.08 : -0.08]}>
              <cylinderGeometry args={[0.04, 0.055, 2.7 * stemStage, 12]} />
              <meshStandardMaterial color="#345a3d" roughness={0.8} />
            </mesh>
          );
        })}
        <ProceduralFlower variant="rose" bloom={smoothstep(progress, 0.63, 0.73)} position={[0.2, 1.05, 0.2]} rotation={[0.18, 0.2, 0]} scale={1.05} opacity={smoothstep(progress, 0.63, 0.73)} />
        <ProceduralFlower variant="tulip" bloom={smoothstep(progress, 0.66, 0.77)} position={[-0.72, 0.92, -0.05]} rotation={[0.12, -0.5, 0]} scale={0.92} opacity={smoothstep(progress, 0.66, 0.77)} />
        <ProceduralFlower variant="peony" bloom={smoothstep(progress, 0.68, 0.8)} position={[0.72, 0.84, -0.3]} rotation={[0.16, 0.8, 0]} scale={0.98} opacity={smoothstep(progress, 0.68, 0.8)} />
        <ProceduralFlower variant="lily" bloom={smoothstep(progress, 0.7, 0.82)} position={[-0.1, 0.72, -0.8]} rotation={[0.3, -1.1, 0]} scale={0.9} opacity={smoothstep(progress, 0.7, 0.82)} />
      </group>

      <group ref={testimonials}>
        <BouquetCluster progress={1} scale={0.95} position={[0, -0.15, 0]} />
        {Array.from({ length: 3 }, (_, index) => {
          const angle = (index / 3) * Math.PI * 2;
          return (
            <group key={`review-${index}`} position={[Math.cos(angle) * 2.1, 0.7 + Math.sin(index) * 0.2, Math.sin(angle) * 1.45]}>
              <mesh>
                <boxGeometry args={[1.45, 0.9, 0.08]} />
                <meshPhysicalMaterial color="#ffffff" transparent opacity={0.12} roughness={0.15} metalness={0.08} />
              </mesh>
              <mesh position={[0, 0, -0.03]}>
                <planeGeometry args={[1.08, 0.04]} />
                <meshBasicMaterial color="#f1c78a" transparent opacity={0.6} />
              </mesh>
            </group>
          );
        })}
      </group>

      <group ref={finale}>
        <BouquetCluster progress={1 - smoothstep(progress, 0.88, 0.98)} scale={0.94} position={[0, -0.05, 0]} />
        <mesh position={[0, 0.15, -0.2]}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color="#f36e97" transparent opacity={0.05 + smoothstep(progress, 0.88, 1) * 0.08} wireframe />
        </mesh>
      </group>
    </group>
  );
}
