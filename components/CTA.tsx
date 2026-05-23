'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const perks = [
  { icon: Truck, label: 'Free Shipping', sub: 'On all orders over ฿3,000' },
  { icon: RotateCcw, label: '30-Day Returns', sub: 'No questions asked' },
  { icon: ShieldCheck, label: '2-Year Warranty', sub: 'Full hardware coverage' },
];

export default function CTA() {
  return (
    <section id="order" className="py-32 px-6 relative overflow-hidden dot-grid"
      style={{ background: 'var(--bg-soft)' }}>
      {/* Glow blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--cyan)' }}>
            Limited Release
          </p>
          <h2 className="text-5xl sm:text-7xl font-bold leading-[0.9] tracking-tight mb-6" style={{ color: 'var(--fg)' }}>
            Ready to wear<br />
            <span className="glow-text" style={{ color: 'var(--cyan)' }}>the future?</span>
          </h2>
          <p className="text-lg mb-10 max-w-lg mx-auto" style={{ color: 'var(--fg-muted)' }}>
            Order now and get free express shipping + an exclusive launch-edition strap.
            Ships within 3–5 business days.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#products"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all glow-btn"
              style={{ background: 'var(--cyan)', color: '#000' }}>
              Shop All Models
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-colors"
              style={{ border: '1px solid var(--border)', color: 'var(--fg)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.35)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
              Learn More
            </a>
          </div>

          {/* Perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {perks.map((p, i) => (
              <motion.div key={p.label}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--cyan-dim)' }}>
                  <p.icon size={16} style={{ color: 'var(--cyan)' }} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>{p.label}</div>
                  <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>{p.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
