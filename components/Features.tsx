import { Heart, Brain, Droplets, Sun, Navigation, Bell, Moon, Wifi } from 'lucide-react';
import FadeIn from './FadeIn';

const features = [
  { icon: Heart, title: 'Advanced Heart Monitor', desc: 'Continuous ECG-grade heart rate tracking with irregular rhythm detection and real-time alerts.' },
  { icon: Brain, title: 'AI Health Insights', desc: 'On-device AI analyzes your patterns and delivers personalized health recommendations daily.' },
  { icon: Droplets, title: 'Blood Oxygen & Hydration', desc: 'SpO₂ sensor monitors blood oxygen levels 24/7. Hydration reminders keep you at peak performance.' },
  { icon: Sun, title: 'Skin Temperature', desc: 'Detect early signs of fever or illness with continuous skin temperature monitoring throughout the day.' },
  { icon: Navigation, title: 'Built-in GPS', desc: 'Standalone GPS tracks every run, ride, and hike — no phone required. Accurate to within 2 meters.' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Reply to messages, control music, and manage calls right from your wrist with haptic feedback.' },
  { icon: Moon, title: 'Sleep Architecture', desc: 'Track REM, deep, and light sleep cycles. Wake up refreshed with our smart alarm window feature.' },
  { icon: Wifi, title: 'Always Connected', desc: 'Bluetooth 5.3 and Wi-Fi 6 ensure instant sync with your phone, apps, and smart home devices.' },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--cyan)' }}>
            What&apos;s Inside
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg)' }}>
            Engineered<br />
            <span style={{ color: 'var(--cyan)' }}>for life.</span>
          </h2>
          <p className="text-lg mb-16 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
            Every sensor, every algorithm, every detail — obsessively crafted to keep you at your best.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.06}>
              <div className="card-hover rounded-2xl p-6 h-full transition-all duration-300"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'var(--cyan-dim)' }}>
                  <f.icon size={18} style={{ color: 'var(--cyan)' }} />
                </div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--fg)' }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-muted)' }}>{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
