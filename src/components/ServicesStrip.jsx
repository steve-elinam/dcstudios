import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import MediaImage from './MediaImage';

function handleScrollToBooking() {
  const target = document.getElementById('booking');
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Editorial 2x2 photographic services showcase.
 */
export default function ServicesStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-y bg-obsidian"
    >
      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading" className="h2-section mt-5">
              Production services for the moments that matter
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="lead">
              Four focused production disciplines built around broadcast
              reliability, clear optics, and consistent visual direction.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: 'easeOut',
              }}
              className="group"
            >
              <div className="media-zoom aspect-[5/7] overflow-hidden rounded-md bg-card">
                <MediaImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackLabel={service.title}
                  imgClassName={`h-full w-full ${
                    service.imageFitClass || 'object-cover object-[center_20%]'
                  }`}
                />
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-sans text-sm font-medium tabular-nums text-gold">
                  {service.number}
                </span>
                {service.isFlagship && (
                  <span
                    data-testid="flagship-service-badge"
                    className="text-xs font-medium text-gold-muted"
                  >
                    Flagship service
                  </span>
                )}
              </div>

              <h3 className="h3-card mt-3">{service.title}</h3>

              <p className="mt-3 text-muted">{service.description}</p>

              <p className="mt-3 text-sm text-muted/80">
                {service.highlights.join(' · ')}
              </p>

              <div className="mt-5">
                <Link
                  to="/#booking"
                  onClick={handleScrollToBooking}
                  aria-label={`Enquire about ${service.title}`}
                  className="link-underline"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
