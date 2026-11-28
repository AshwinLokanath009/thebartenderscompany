import { useEffect, useRef, useState } from 'react';
import { Users, Martini, MapPin, Award } from 'lucide-react';
import { FadeIn } from './FadeIn';

/**
 * Credibility stats band — icon, count-up number, label.
 * Events/bartenders/cities are the real figures (confirmed in cd4cdbf); they
 * aren't placeholders. "Years of Experience" is derived from the 2014 founding
 * (update the value if the founding year or current year framing changes).
 */
const stats = [
  { icon: Award,   value: 12,  suffix: '+', label: 'Years of Experience' },
  { icon: Users,   value: 150, suffix: '+', label: 'Events Served' },
  { icon: Martini, value: 25,  suffix: '+', label: 'Expert Bartenders' },
  { icon: MapPin,  value: 3,   suffix: '',  label: 'Cities Served' },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}

function StatItem({ icon: Icon, value, suffix, label }: (typeof stats)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setInView(true);
      observer.disconnect();
    }, { rootMargin: '80px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const count = useCountUp(value, inView);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative w-20 h-20 mb-6 flex items-center justify-center rounded-full bg-charcoal-950">
        <Icon className="relative w-8 h-8 text-lemon-500" strokeWidth={1.5} />
      </div>
      <div className="font-serif font-bold text-5xl sm:text-6xl text-charcoal-950 tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-sm tracking-wide font-medium text-charcoal-950/70">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-padding bg-lemon-500 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-charcoal-950/60 mb-4">
            By the Numbers
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal-950">
            Why The Bartenders Company
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
