import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import MediaImage from './MediaImage';

/**
 * Editorial studio introduction band placed between Portfolio and Booking on Home.
 */
export default function StudioIntro() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="studio-intro-heading"
      className="section-y border-t border-line bg-obsidian"
    >
      <div className="container-page grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          className="mx-auto w-full max-w-sm overflow-hidden rounded-md bg-card lg:col-span-5 lg:mx-0"
        >
          <MediaImage
            src="/images/about/on-location.jpg"
            alt="DCreative Studios crew setting up production equipment on location"
            fallbackLabel="DCreative Studios on location"
            className="aspect-[5/7]"
            imgClassName="aspect-[5/7] h-full w-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: 'easeOut',
          }}
          className="lg:col-span-7"
        >
          <p className="eyebrow">The studio</p>
          <h2 id="studio-intro-heading" className="h2-section mt-5">
            Built in Techiman. Trusted across Ghana.
          </h2>
          <p className="mt-5 text-muted">
            Founded by David Akariboga, DCreative Studios brings broadcast
            discipline and editorial restraint to live events, weddings,
            memorials, and commercial productions.
          </p>
          <p className="mt-4 text-muted">
            Whether switching a multi-camera church broadcast or directing an
            on-location film crew, every assignment is planned for clarity and
            dependable delivery.
          </p>

          <blockquote className="mt-6 font-serif text-lg italic text-ivory/90 sm:text-xl">
            &ldquo;Every frame intentional. Every broadcast dependable.&rdquo;
          </blockquote>

          <div className="mt-8">
            <Link to="/about" className="btn-secondary">
              Meet the studio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
