export default function LuxuryButton({ children, secondary = false, className = '' }) {
  return (
    <button
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm uppercase tracking-[0.22em] transition duration-300 ${
        secondary
          ? 'border border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10'
          : 'bg-gradient-to-r from-bloom-gold via-[#f6d49d] to-bloom-blush text-bloom-ink shadow-bloom hover:scale-[1.02]'
      } ${className}`}
      type="button"
    >
      <span>{children}</span>
      <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
    </button>
  );
}
