import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { scrollToSection } from '../lib/scroll';
import { trackLead } from '../lib/analytics';
import heroBg from '../assets/images/michael-odelberth-6xyLifyRV70-unsplash.webp';

const facts = [
  'Bangalore, India',
  'Private & corporate events',
  'Fully trained staff',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="grain relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Full-bleed photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroBg}
          alt=""
          width={1279}
          height={1600}
          // Lowercase DOM attribute: React 18.3 warns on the camelCase
          // `fetchPriority` prop even though it forwards it. This LCP hint
          // tells the browser to fetch the hero photo before other images.
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover animate-kenburns"
          style={{ objectPosition: '65% center' }}
        />
      </div>

      {/* Editorial gradient: heavy on the left where the type sits, clear on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/90 via-charcoal-950/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/30" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-16 sm:pb-20 pt-32">
        <div className="max-w-2xl">
          {/* Kicker */}
          <div className="hero-enter hero-enter-1 flex items-center gap-3 mb-7">
            <span className="w-8 h-px bg-lemon-500" />
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-lemon-400 font-medium">
              Private Bar Hire · Est. 2014
            </span>
          </div>

          {/* Headline with a hand-drawn underline under one word */}
          <h1 className="hero-enter hero-enter-2 font-serif text-white font-semibold tracking-tight leading-[0.95] text-[2.75rem] sm:text-6xl lg:text-7xl">
            Professional bartenders
            <br />
            for your{' '}
            <span className="relative inline-block">
              Bangalore
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8 C 45 3, 90 3, 130 6 S 185 9, 197 5"
                  stroke="#f6de26"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            event
          </h1>

          {/* Subline — written like a person, not a brochure */}
          <p className="hero-enter hero-enter-3 mt-7 text-charcoal-300 text-base sm:text-lg leading-relaxed max-w-lg">
            The Bartenders Company provides professional bartenders, mobile bar setups and custom cocktail menus for weddings, corporate events and private parties across Bangalore.
          </p>

          {/* Actions */}
          <div className="hero-enter hero-enter-4 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              onClick={() => {
                trackLead({ action: 'book_now_click', label: 'Check availability', location: 'hero' });
                scrollToSection('#contact');
              }}
              className="group inline-flex items-center gap-2 bg-lemon-500 hover:bg-lemon-400 text-charcoal-950 font-semibold text-sm tracking-wide px-7 py-3.5 rounded-sm transition-colors duration-200"
            >
              Check availability
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollToSection('#gallery')}
              className="group inline-flex items-center gap-2 text-sm font-medium text-charcoal-200 hover:text-white transition-colors"
            >
              See a few nights we've done
              <ArrowRight className="w-4 h-4 text-lemon-400 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Honest credibility strip — not vanity stat counters */}
          <ul className="hero-enter hero-enter-5 mt-14 flex flex-wrap items-center gap-y-2 text-xs sm:text-sm text-charcoal-400">
            {facts.map((f) => (
              <li key={f} className="mr-6">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="inline-block w-1 h-1 rounded-full bg-lemon-500/70" />
                  <span>{f}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
