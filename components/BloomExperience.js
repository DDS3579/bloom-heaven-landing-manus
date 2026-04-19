import { useState } from 'react';
import { useScrollProgress } from '@/animations/useScrollProgress';
import BrandMark from '@/components/BrandMark';
import ProgressRail from '@/components/ProgressRail';
import SceneOverlay from '@/components/SceneOverlay';
import BloomCanvas from '@/scenes/BloomCanvas';

export default function BloomExperience() {
  const { progress, activeScene } = useScrollProgress();
  const [hoveredBouquet, setHoveredBouquet] = useState(null);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-luxury-radial text-bloom-mist">
      <div className="fixed inset-0">
        <BloomCanvas progress={progress} hoveredBouquet={hoveredBouquet} />
      </div>
      <BrandMark />
      <ProgressRail progress={progress} />
      <SceneOverlay
        progress={progress}
        activeScene={activeScene}
        hoveredBouquet={hoveredBouquet}
        onHoverBouquet={setHoveredBouquet}
      />
      <div id="scroll-shell" className="scroll-shell">
        <div className="scroll-sentinel" />
      </div>
    </main>
  );
}
