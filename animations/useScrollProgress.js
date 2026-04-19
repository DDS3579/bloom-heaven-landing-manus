import { useEffect, useMemo, useState } from 'react';

export const SCENES = [
  {
    id: 'birth',
    eyebrow: 'Scene 01 · Birth of a Flower',
    title: 'Every Flower Tells a Story.',
    body: 'A single rose awakens inside darkness as petals drift through the void and the camera slowly breathes toward the bloom.',
    cta: 'Explore Bouquets'
  },
  {
    id: 'formation',
    eyebrow: 'Scene 02 · Bouquet Formation',
    title: 'A bouquet assembles like choreography.',
    body: 'Roses, lilies, peonies and tulips rise from orbit and interlock into a sculpted arrangement of motion, stem and perfume.',
    cta: 'Watch the Bloom'
  },
  {
    id: 'gallery',
    eyebrow: 'Scene 03 · Product Gallery',
    title: 'Curated bouquets suspended in air.',
    body: 'Luxury bouquet concepts float like collectible objects while cards reveal pricing, composition and a quick-add gesture.',
    cta: 'Browse Collection'
  },
  {
    id: 'garden',
    eyebrow: 'Scene 04 · Occasion Garden',
    title: 'Emotion mapped as a dream garden.',
    body: 'Occasion nodes bloom across a luminous landscape so visitors feel like they are wandering through meaning, memory and celebration.',
    cta: 'Choose an Occasion'
  },
  {
    id: 'builder',
    eyebrow: 'Scene 05 · Bouquet Builder',
    title: 'Design the gesture step by step.',
    body: 'Scrolling assembles stems, hero flowers, wrapping and ribbon into a custom composition ready to be given with intention.',
    cta: 'Design Your Bouquet'
  },
  {
    id: 'testimonials',
    eyebrow: 'Scene 06 · Testimonials',
    title: 'Love letters orbit the bouquet.',
    body: 'Floating review cards circle the arrangement as the camera glides between trust, craftsmanship and delight.',
    cta: 'Read the Reviews'
  },
  {
    id: 'finale',
    eyebrow: 'Scene 07 · Grand Finale',
    title: 'Send Beauty. Send Emotion. Send Flowers.',
    body: 'The bouquet dissolves into a velvet storm of petals and leaves behind a final invitation to gift something unforgettable.',
    cta: 'Order Your Bouquet'
  }
];

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function mix(a, b, t) {
  return a + (b - a) * t;
}

export function range(progress, start, end) {
  return clamp((progress - start) / (end - start || 1));
}

export function smoothstep(progress, start, end) {
  const t = range(progress, start, end);
  return t * t * (3 - 2 * t);
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let trigger;
    let mounted = true;

    const setup = async () => {
      const gsapModule = await import('gsap');
      const scrollTriggerModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;
      gsap.registerPlugin(ScrollTrigger);

      trigger = ScrollTrigger.create({
        trigger: '#scroll-shell',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (mounted) setProgress(self.progress);
        }
      });

      ScrollTrigger.refresh();
    };

    setup();

    return () => {
      mounted = false;
      if (trigger) trigger.kill();
    };
  }, []);

  const activeScene = useMemo(() => {
    const index = Math.min(SCENES.length - 1, Math.floor(progress * SCENES.length));
    return SCENES[index];
  }, [progress]);

  return { progress, activeScene, scenes: SCENES };
}
