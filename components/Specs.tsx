import FadeIn from './FadeIn';

const specs = [
  { label: 'Display', value: '1.9" AMOLED, 2000 nits, Always-On' },
  { label: 'Resolution', value: '396 × 484 px, 326 PPI' },
  { label: 'Processor', value: 'Veltron V3 Chip (4nm)' },
  { label: 'Battery', value: '550 mAh — up to 14 days' },
  { label: 'Charging', value: 'MagCharge 3.0 — 0→100% in 45 min' },
  { label: 'Water Resistance', value: '5ATM + IP68 (50m)' },
  { label: 'Sensors', value: 'ECG, PPG, SpO₂, Temp, Gyro, Accel, Baro' },
  { label: 'Connectivity', value: 'BT 5.3, Wi-Fi 6, NFC' },
  { label: 'Compatibility', value: 'iOS 16+ / Android 11+' },
  { label: 'Case Material', value: 'Aerospace-grade titanium / aluminum' },
  { label: 'Strap', value: 'Fluoroelastomer — 20mm quick-release' },
  { label: 'Weight', value: '32g (without band)' },
];

export default function Specs() {
  return (
    <section id="specs" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--cyan)' }}>
            Technical Details
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-16" style={{ color: 'var(--fg)' }}>
            Full Specs
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-0">
          {specs.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.04}>
              <div className="flex items-start justify-between py-4 gap-8"
                style={{ borderBottom: '1px solid var(--border)' }}>
                <span className="text-sm flex-shrink-0 w-36" style={{ color: 'var(--fg-muted)' }}>{s.label}</span>
                <span className="text-sm text-right" style={{ color: 'var(--fg)' }}>{s.value}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
