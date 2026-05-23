'use client';
import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

const models = [
  {
    name: 'Veltron One',
    tagline: 'Essential',
    price: '฿7,990',
    color: '#1a1a2e',
    accent: '#00d4ff',
    ring: 'rgba(0,212,255,0.15)',
    features: ['1.7" AMOLED display', '7-day battery life', 'Heart rate + SpO₂', 'Bluetooth 5.3', 'IP67 water resistant', '20 sport modes'],
    cta: 'Buy Veltron One',
    highlight: false,
  },
  {
    name: 'Veltron Pro',
    tagline: 'Best Seller',
    price: '฿12,990',
    color: '#0d1a20',
    accent: '#00d4ff',
    ring: 'rgba(0,212,255,0.3)',
    features: ['1.9" AMOLED + Always-On', '14-day battery life', 'ECG + Full health suite', 'Built-in GPS', '5ATM + IP68 (50m)', 'NFC + Wi-Fi 6'],
    cta: 'Buy Veltron Pro',
    highlight: true,
  },
  {
    name: 'Veltron Ultra',
    tagline: 'Performance',
    price: '฿18,990',
    color: '#1a1408',
    accent: '#ffd700',
    ring: 'rgba(255,215,0,0.15)',
    features: ['2.1" Sapphire AMOLED', '21-day battery life', 'Dual-frequency GPS', 'Titanium case', 'Advanced dive mode (100m)', 'Blood glucose (coming soon)'],
    cta: 'Buy Veltron Ultra',
    highlight: false,
  },
];

export default function Products() {
  return (
    <section id="products" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--cyan)' }}>
            Product Line
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Choose your<br />
            <span style={{ color: 'var(--cyan)' }}>Veltron.</span>
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Three models. One mission — to give you the most capable wearable at every price point.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {models.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.1}>
              <div className="relative rounded-2xl p-8 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: m.color,
                  border: `1px solid ${m.ring}`,
                  boxShadow: m.highlight ? `0 0 40px ${m.ring}` : 'none',
                }}>
                {m.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold"
                    style={{ background: 'var(--cyan)', color: '#000' }}>
                    {m.tagline}
                  </div>
                )}

                <div className="mb-6">
                  <p className="text-xs font-mono tracking-widest uppercase mb-4"
                    style={{ color: m.highlight ? m.accent : 'var(--fg-muted)' }}>
                    {m.highlight ? '' : m.tagline}
                  </p>
                  <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--fg)' }}>{m.name}</h3>
                  <div className="text-3xl font-bold mt-3" style={{ color: m.accent }}>{m.price}</div>
                </div>

                {/* Minimal watch illustration */}
                <div className="flex justify-center my-6">
                  <div className="w-16 h-20 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.3)', border: `1px solid ${m.ring}`, boxShadow: `0 0 20px ${m.ring}` }}>
                    <div className="text-lg font-bold" style={{ color: m.accent }}>V</div>
                  </div>
                </div>

                <ul className="flex flex-col gap-2.5 flex-1 mb-8">
                  {m.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: m.accent }} />
                      <span style={{ color: 'rgba(240,240,240,0.7)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a href="#order"
                  className="text-center py-3.5 rounded-full text-sm font-semibold transition-all"
                  style={
                    m.highlight
                      ? { background: m.accent, color: '#000', boxShadow: `0 0 20px ${m.ring}` }
                      : { border: `1px solid ${m.ring}`, color: m.accent }
                  }
                  onMouseEnter={e => { if (!m.highlight) (e.currentTarget as HTMLElement).style.background = m.ring; }}
                  onMouseLeave={e => { if (!m.highlight) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  {m.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
