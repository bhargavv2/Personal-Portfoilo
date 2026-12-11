import { PROFILE } from '../data/profile';

export function TechMarquee() {
  const items = [...PROFILE.marqueeTech, ...PROFILE.marqueeTech];

  return (
    <section
      aria-label="Core Technologies"
      className="py-10 border-y border-white/5 bg-black/50 backdrop-blur-sm overflow-hidden"
    >
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-12">
            <span className="text-xl md:text-2xl font-mono text-zinc-500 font-medium hover:text-zinc-200 transition-colors">
              {tech}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
