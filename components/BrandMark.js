export default function BrandMark() {
  return (
    <div className="pointer-events-none absolute left-5 top-5 z-30 flex items-center gap-4 md:left-8 md:top-8">
      <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-lg shadow-bloom backdrop-blur-md">✿</div>
      <div>
        <p className="text-[10px] uppercase tracking-luxe text-bloom-gold">Luxury Flower Atelier</p>
        <h2 className="text-lg font-light md:text-xl">Bloom Haven</h2>
      </div>
    </div>
  );
}
