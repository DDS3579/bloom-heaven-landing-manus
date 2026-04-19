import { AnimatePresence, motion } from 'framer-motion';
import { SCENES } from '@/animations/useScrollProgress';
import LuxuryButton from '@/components/LuxuryButton';

const galleryCards = [
  { key: 'midnight', name: 'Midnight Sonata', price: '$168', flowers: 'Rose, peony, velvet ribbon' },
  { key: 'golden', name: 'Golden Reverie', price: '$194', flowers: 'Tulip, lily, silk wrap' },
  { key: 'eternal', name: 'Eternal Vow', price: '$236', flowers: 'Rose, peony, sculpted stem wrap' }
];

const occasionNodes = ['Birthdays', 'Anniversaries', 'Weddings', 'Romance', 'Sympathy'];

const testimonialCards = [
  '“It felt like gifting a short film.” — Sofia L.',
  '“The bouquet builder made luxury feel intimate.” — Daniel R.',
  '“Every scroll beat felt handcrafted.” — Priya M.'
];

export default function SceneOverlay({ progress, activeScene, hoveredBouquet, onHoverBouquet }) {
  const activeIndex = SCENES.findIndex((scene) => scene.id === activeScene.id);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 noise">
      <div className="story-gradient absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between px-5 pb-6 pt-24 md:px-8 md:pb-8 md:pt-28">
        <div className="grid gap-12 xl:grid-cols-[1.1fr,0.9fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="pointer-events-auto bloom-copy"
            >
              <p className="mb-5 text-[11px] uppercase tracking-luxe text-bloom-gold">{activeScene.eyebrow}</p>
              <h1 className="mb-5 text-4xl font-light leading-[0.95] tracking-tight md:text-6xl xl:text-7xl">{activeScene.title}</h1>
              <p className="max-w-xl text-sm leading-7 text-white/75 md:text-base">{activeScene.body}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <LuxuryButton>{activeScene.cta}</LuxuryButton>
                <LuxuryButton secondary>Luxury Craftsmanship</LuxuryButton>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none hidden items-start justify-end xl:flex">
            <div className="glass-panel max-w-md rounded-[2rem] p-6">
              <p className="mb-2 text-[11px] uppercase tracking-luxe text-bloom-gold">Experience direction</p>
              <h3 className="text-2xl font-light">Scroll-driven 3D storytelling</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                A fixed cinematic stage turns the entire page into a single immersive timeline where camera movement, bouquet choreography and interface reveals answer to scroll.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr,1fr]">
          <SceneSpecificPanel
            activeIndex={activeIndex}
            hoveredBouquet={hoveredBouquet}
            onHoverBouquet={onHoverBouquet}
          />

          <div className="pointer-events-none flex items-end justify-start md:justify-end">
            <div className="glass-panel rounded-[1.6rem] px-5 py-4">
              <p className="mb-2 text-[11px] uppercase tracking-luxe text-white/40">Timeline</p>
              <div className="flex items-center gap-3">
                {SCENES.map((scene, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div key={scene.id} className="flex items-center gap-3">
                      <span className={`text-xs uppercase tracking-[0.2em] ${isActive ? 'text-white' : 'text-white/35'}`}>
                        0{index + 1}
                      </span>
                      {index !== SCENES.length - 1 ? <span className="text-white/15">•</span> : null}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 h-px w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-gradient-to-r from-bloom-gold via-bloom-rose to-bloom-blush" style={{ width: `${Math.max(6, progress * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SceneSpecificPanel({ activeIndex, hoveredBouquet, onHoverBouquet }) {
  if (activeIndex === 2) {
    return (
      <div className="pointer-events-auto grid gap-4 lg:max-w-2xl lg:grid-cols-3">
        {galleryCards.map((card, index) => {
          const active = hoveredBouquet === index;
          return (
            <motion.button
              key={card.key}
              type="button"
              className={`glass-panel rounded-[1.6rem] p-5 text-left transition ${active ? 'border-bloom-gold/50 bg-white/10' : ''}`}
              onMouseEnter={() => onHoverBouquet(index)}
              onMouseLeave={() => onHoverBouquet(null)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <p className="text-[11px] uppercase tracking-luxe text-bloom-gold">Bouquet 0{index + 1}</p>
              <h3 className="mt-4 text-xl font-light">{card.name}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{card.flowers}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg">{card.price}</span>
                <span className="rounded-full border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.18em]">Quick Add</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    );
  }

  if (activeIndex === 3) {
    return (
      <div className="pointer-events-auto flex flex-wrap gap-3 lg:max-w-2xl">
        {occasionNodes.map((node, index) => (
          <motion.button
            key={node}
            type="button"
            className="glass-panel rounded-full px-5 py-3 text-sm uppercase tracking-[0.18em] text-white/85"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            {node}
          </motion.button>
        ))}
      </div>
    );
  }

  if (activeIndex === 5) {
    return (
      <div className="pointer-events-auto grid gap-4 lg:max-w-2xl lg:grid-cols-3">
        {testimonialCards.map((quote, index) => (
          <motion.div
            key={quote}
            className="glass-panel rounded-[1.5rem] p-5 text-sm leading-7 text-white/80"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            {quote}
          </motion.div>
        ))}
      </div>
    );
  }

  if (activeIndex === 4) {
    return (
      <div className="pointer-events-auto glass-panel rounded-[1.8rem] p-5 lg:max-w-xl">
        <p className="text-[11px] uppercase tracking-luxe text-bloom-gold">Builder sequence</p>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {['Stems', 'Flowers', 'Wrap', 'Ribbon'].map((step, index) => (
            <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm uppercase tracking-[0.18em] text-white/75">
              <span className="mb-3 block text-bloom-gold">0{index + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <div />;
}
