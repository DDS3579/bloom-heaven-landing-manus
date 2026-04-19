import { Clone, useGLTF } from '@react-three/drei';
import { EXTERNAL_MODELS } from '@/models/assetManifest';

const placements = [
  { key: 'grass', model: EXTERNAL_MODELS.grass, position: [-3.2, -2.05, -2.2], rotation: [0, 0.4, 0], scale: 3.2 },
  { key: 'bush', model: EXTERNAL_MODELS.bush, position: [3.4, -1.95, -2.4], rotation: [0, -0.8, 0], scale: 2.3 },
  { key: 'rock', model: EXTERNAL_MODELS.rock, position: [-4.2, -2.25, -3], rotation: [0, 0.8, 0], scale: 2.2 },
  { key: 'lily', model: EXTERNAL_MODELS.lily, position: [1.6, -1.1, -1.8], rotation: [0, -0.3, 0], scale: 5.4 },
  { key: 'flower-red', model: EXTERNAL_MODELS.flowerRed, position: [-1.9, -1.45, -1.1], rotation: [0, 0.8, 0], scale: 4.8 },
  { key: 'flower-yellow', model: EXTERNAL_MODELS.flowerYellow, position: [0.2, -1.55, -2.5], rotation: [0, -1.3, 0], scale: 4.8 },
  { key: 'flower-purple', model: EXTERNAL_MODELS.flowerPurple, position: [2.6, -1.4, -1.3], rotation: [0, 0.3, 0], scale: 4.8 }
];

function GardenAsset({ url, ...props }) {
  const { scene } = useGLTF(url);
  return <Clone object={scene} {...props} />;
}

export default function GardenAccents({ visible = 1 }) {
  return (
    <group visible={visible > 0.02} scale={0.9 + visible * 0.15}>
      {placements.map((item) => (
        <group key={item.key} position={item.position} rotation={item.rotation} scale={item.scale * visible}>
          <GardenAsset url={item.model} />
        </group>
      ))}
    </group>
  );
}

Object.values(EXTERNAL_MODELS).forEach((path) => useGLTF.preload(path));
