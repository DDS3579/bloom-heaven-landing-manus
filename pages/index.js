import Head from 'next/head';
import dynamic from 'next/dynamic';

const BloomExperience = dynamic(() => import('@/components/BloomExperience'), {
  ssr: false,
  loading: () => (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-luxury-radial text-bloom-mist">
      <div className="absolute inset-0 opacity-60 blur-3xl" style={{ background: 'radial-gradient(circle at center, rgba(243,91,140,0.24), transparent 40%)' }} />
      <div className="relative z-10 text-center">
        <p className="mb-4 text-xs uppercase tracking-luxe text-bloom-gold">Bloom Haven</p>
        <h1 className="text-4xl font-light md:text-6xl">Growing the cinematic bouquet experience…</h1>
      </div>
    </main>
  )
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Bloom Haven — Luxury Scroll-Driven Flower World</title>
        <meta
          name="description"
          content="Bloom Haven is a cinematic scroll-driven 3D storytelling experience for a luxury bouquet brand built with Next.js, React Three Fiber, GSAP ScrollTrigger, Framer Motion and TailwindCSS."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <BloomExperience />
    </>
  );
}
