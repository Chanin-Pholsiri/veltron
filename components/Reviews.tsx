import { Star } from 'lucide-react';
import FadeIn from './FadeIn';

const reviews = [
  {
    name: 'Kanya P.',
    role: 'Triathlete',
    text: "The GPS accuracy is insane. I've used Garmin, Polar, Apple Watch — Veltron Pro blows them all out of the water. Battery life is a game changer for endurance sports.",
    stars: 5,
    initials: 'KP',
    color: '#0d1a20',
  },
  {
    name: 'Marcus W.',
    role: 'Cardiologist',
    text: "As a doctor, I was skeptical about consumer health wearables. Veltron's ECG readings are surprisingly accurate. I've caught two irregularities in patients who showed me their Veltron data.",
    stars: 5,
    initials: 'MW',
    color: '#1a0d20',
  },
  {
    name: 'Aisha T.',
    role: 'Product Designer',
    text: "Finally a smartwatch that looks like it belongs on your wrist, not a computer screen. The always-on display is gorgeous. The health insights actually changed how I sleep.",
    stars: 5,
    initials: 'AT',
    color: '#0d1a14',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--cyan)' }}>
            Real Users
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            People love<br />
            <span style={{ color: 'var(--cyan)' }}>Veltron.</span>
          </h2>
          <div className="flex items-center gap-4 mb-16">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#00d4ff" style={{ color: 'var(--cyan)' }} />
              ))}
            </div>
            <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>
              4.9/5 from 12,400+ verified reviews
            </span>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <div className="card-hover rounded-2xl p-7 flex flex-col h-full transition-all duration-300"
                style={{ background: r.color, border: '1px solid var(--border)' }}>
                <div className="flex mb-4">
                  {[...Array(r.stars)].map((_, j) => (
                    <Star key={j} size={14} fill="#00d4ff" style={{ color: 'var(--cyan)' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'rgba(240,240,240,0.75)' }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>{r.name}</div>
                    <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>{r.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
