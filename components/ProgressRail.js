import { SCENES } from '@/animations/useScrollProgress';

export default function ProgressRail({ progress }) {
  return (
    <div className="pointer-events-none absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 lg:flex lg:flex-col lg:items-end lg:gap-5">
      {SCENES.map((scene, index) => {
        const start = index / SCENES.length;
        const end = (index + 1) / SCENES.length;
        const active = progress >= start && progress < end;
        return (
          <div key={scene.id} className="flex items-center gap-3">
            <span className={`text-[10px] uppercase tracking-[0.24em] transition ${active ? 'text-white' : 'text-white/30'}`}>
              0{index + 1}
            </span>
            <div className="h-px w-14 overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full transition-all duration-500 ${active ? 'w-full bg-bloom-gold' : 'w-3 bg-white/20'}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
