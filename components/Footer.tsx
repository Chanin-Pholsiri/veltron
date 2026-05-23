export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 py-10" style={{ background: '#040404', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="text-lg font-bold tracking-[0.15em] uppercase" style={{ color: 'var(--fg)' }}>
          Velt<span style={{ color: 'var(--cyan)' }}>ron</span>
        </a>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.18)' }}>
          © {year} Veltron Technologies. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {['Instagram', 'TikTok', 'YouTube'].map(s => (
            <a key={s} href="#" className="text-xs transition-opacity hover:opacity-60"
              style={{ color: 'rgba(255,255,255,0.25)' }}>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
