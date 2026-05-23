'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Products', href: '#products' },
  { label: 'Features', href: '#features' },
  { label: 'Specs', href: '#specs' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={scrolled ? { background: 'rgba(8,8,8,0.9)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border)' } : { background: 'transparent' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-[0.15em] uppercase" style={{ color: 'var(--fg)' }}>
          Velt<span style={{ color: 'var(--cyan)' }}>ron</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm tracking-wide transition-colors"
              style={{ color: 'var(--fg-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--fg-muted)')}>
              {l.label}
            </a>
          ))}
          <a href="#order" className="text-sm px-5 py-2.5 rounded-full font-medium transition-all glow-btn"
            style={{ background: 'var(--cyan)', color: '#000' }}>
            Order Now
          </a>
        </nav>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} style={{ color: 'var(--fg)' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 py-6 flex flex-col gap-5"
          style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-base" style={{ color: 'var(--fg-muted)' }}
              onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#order" className="text-sm px-5 py-3 rounded-full text-center font-medium"
            style={{ background: 'var(--cyan)', color: '#000' }} onClick={() => setOpen(false)}>
            Order Now
          </a>
        </div>
      )}
    </header>
  );
}
