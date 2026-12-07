import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Clapperboard, MapPin, Radio } from 'lucide-react';

function handleSectionScroll(sectionId) {
  return () => {
    const target = document.getElementById(sectionId);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
}

const CREDENTIALS = [
  {
    icon: Radio,
    title: 'Multi-Camera Broadcasts',
    detail: 'Switched live production with redundant feeds and broadcast audio',
  },
  {
    icon: Clapperboard,
    title: '4K Cinema Production',
    detail: 'Full-frame cinema optics and colour-graded event films',
  },
  {
    icon: MapPin,
    title: 'Ghana-Wide Coverage',
    detail: 'Based in Techiman, Bono East and dispatching across all regions',
  },
];

/**
 * Asymmetric editorial hero section with documentary production photography and credentials strip.
 */
export default function HeroSection() {
  const heroRef = useRef(null);
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const revealInitial = shouldReduceMotion ? false : { opacity: 0, y: 16 };
  const revealAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{ position: 'relative' }}
      className="bg-obsidian"
    >
      <div className="container-page grid items-center gap-10 pt-10 pb-14 lg:grid-cols-12 lg:pt-16 lg:pb-20">
        <motion.div
          initial={revealInitial}
          animate={revealAnimate}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2.5 text-sm text-muted">
            <span
              className="h-1.5 w-1.5 rounded-full bg-gold"
              aria-hidden="true"
            />
            <span>Techiman, Bono East · Coverage across Ghana</span>
          </div>

          <h1 className="h1-display mt-6">
            DCREATIVE
            <br />
            STUDIOS
          </h1>

          <p className="mt-5 font-display text-base font-normal text-ivory/85 sm:text-lg">
            Cinematic Live Streaming &amp; Visual Storytelling
          </p>

          <p className="lead mt-5">
            Multi-camera broadcasts for churches, funerals, weddings and
            conferences, alongside 4K video production, editorial photography,
            and brand identity design.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/#booking"
              onClick={handleSectionScroll('booking')}
              className="btn-primary"
            >
              <span>Book a Shoot / Stream</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/#portfolio"
              onClick={handleSectionScroll('portfolio')}
              className="btn-secondary"
            >
              <span>Explore Portfolio</span>
            </Link>
          </div>
        </motion.div>

        <div className="lg:col-span-6 lg:relative lg:h-[min(68vh,600px)]">
          <motion.div
            data-testid="hero-media-motion"
            style={shouldReduceMotion ? undefined : { scale }}
            className="relative aspect-[4/3] overflow-hidden rounded-md bg-card sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:w-[calc(100%+3rem)]"
          >
            {!imageError ? (
              <img
                src="/images/hero/hero-production.jpg"
                alt="Camera operator filming a live event for DCreative Studios"
                fetchPriority="high"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-[58%_25%]"
              />
            ) : (
              <div
                data-testid="hero-media-fallback"
                className="flex h-full w-full items-center justify-center bg-card p-8 text-center"
              >
                <p className="text-sm text-muted">Live production · Techiman</p>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-obsidian/40 to-transparent lg:block"
            />

            <span className="absolute bottom-4 left-4 rounded-[4px] bg-obsidian/70 px-3 py-1.5 text-xs text-ivory/90">
              Live production · Techiman
            </span>
          </motion.div>
        </div>
      </div>

      <div className="border-y border-line bg-surface">
        <div className="container-page grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 py-6 sm:px-8 first:sm:pl-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-semibold text-ivory">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
