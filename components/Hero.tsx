'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Zap, ShieldCheck } from 'lucide-react';

const chips = [
  { icon: Cpu, label: 'AI Health Engine' },
  { icon: Zap, label: '14-Day Battery' },
  { icon: ShieldCheck, label: 'Military-Grade' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden dot-grid"
      style={{ background: 'var(--bg)' }}>

      {/* Ambient glow blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto w-full pt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: text */}
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono mb-8"
              style={{ border: '1px solid rgba(0,212,255,0.25)', color: 'var(--cyan)', background: 'rgba(0,212,255,0.05)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              New — Veltron X Series 2025
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.88] tracking-tight mb-6"
              style={{ color: 'var(--fg)' }}>
              The future<br />
              <span className="glow-text" style={{ color: 'var(--cyan)' }}>on your wrist.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg leading-relaxed max-w-md mb-10"
              style={{ color: 'var(--fg-muted)' }}>
              Veltron redefines what a wearable can do — real-time health monitoring,
              AI-powered insights, and a design that turns heads.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#order"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-all glow-btn"
                style={{ background: 'var(--cyan)', color: '#000' }}>
                Order Now
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#products"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold transition-colors"
                style={{ border: '1px solid var(--border)', color: 'var(--fg)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
                Explore Models
              </a>
            </motion.div>

            {/* Feature chips */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-3">
              {chips.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--fg-muted)' }}>
                  <Icon size={13} style={{ color: 'var(--cyan)' }} />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: product visual */}
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center lg:justify-end">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 65%)', transform: 'scale(1.4)' }} />

              {/* Watch body */}
              <div className="relative w-64 h-72 rounded-[40px] flex flex-col items-center justify-center"
                style={{ background: 'linear-gradient(145deg, #1a1a1a, #0a0a0a)', border: '1.5px solid rgba(0,212,255,0.2)', boxShadow: '0 0 60px rgba(0,212,255,0.12), inset 0 1px 0 rgba(255,255,255,0.06)' }}>

                {/* Screen */}
                <div className="w-44 h-52 rounded-[28px] flex flex-col items-center justify-center gap-3"
                  style={{ background: 'linear-gradient(160deg, #0d1a20, #050e12)', border: '1px solid rgba(0,212,255,0.15)' }}>
                  <div className="text-xs font-mono" style={{ color: 'var(--fg-muted)' }}>10:24</div>
                  <div className="text-4xl font-bold" style={{ color: 'var(--fg)' }}>72</div>
                  <div className="text-xs" style={{ color: 'var(--cyan)' }}>bpm ♥</div>
                  <div className="w-24 h-px" style={{ background: 'var(--border)' }} />
                  <div className="flex gap-4 text-xs" style={{ color: 'var(--fg-muted)' }}>
                    <span>98% O₂</span>
                    <span>36.6°</span>
                  </div>

                  {/* Pulse line */}
                  <svg viewBox="0 0 80 20" className="w-20 h-5">
                    <polyline points="0,10 10,10 16,4 22,16 28,2 34,18 40,10 50,10 56,5 62,15 68,8 80,10"
                      fill="none" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Crown button */}
                <div className="absolute -right-2 top-1/3 w-2.5 h-10 rounded-full"
                  style={{ background: 'linear-gradient(180deg, #222, #111)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-20 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6"
          style={{ borderTop: '1px solid var(--border)' }}>
          {[
            { num: '14 days', label: 'Battery Life' },
            { num: '50m', label: 'Water Resistant' },
            { num: '24/7', label: 'Health Tracking' },
            { num: '< 0.1s', label: 'Response Time' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.95 + i * 0.07 }}>
              <div className="text-2xl font-bold" style={{ color: 'var(--cyan)' }}>{s.num}</div>
              <div className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
