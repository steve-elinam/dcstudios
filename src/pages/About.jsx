import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ceoProfile, crewHighlights, teamMembers } from '../data/team';
import { STUDIO_WHATSAPP_NUMBER } from '../utils/whatsappBooking';
import MediaImage from '../components/MediaImage';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Broadcast precision',
    detail:
      'Redundant multi-camera switching, clean digital audio routing, and stable uplinks built for uninterrupted delivery.',
  },
  {
    number: '02',
    title: 'Cinematic craft',
    detail:
      'Intentional lighting, full-frame optics, and disciplined colour grading across every film and photograph.',
  },
  {
    number: '03',
    title: 'Nationwide mobility',
    detail:
      'Headquartered in Techiman with self-contained production kits ready to travel across every region of Ghana.',
  },
];

const DIRECT_WHATSAPP_INQUIRY_URL = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello DCREATIVE STUDIOS! I would like to inquire about booking your team.'
)}`;

/**
 * About page (`/about`) presenting studio heritage, CEO David Akariboga, 7-slot team grid, and WhatsApp CTA.
 */
export default function About() {
  const [ceoImgSrc, setCeoImgSrc] = useState(ceoProfile.image);
  const [ceoImgFailed, setCeoImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCeoImgError = () => {
    if (ceoImgSrc === ceoProfile.image && ceoProfile.fallbackImage) {
      setCeoImgSrc(ceoProfile.fallbackImage);
    } else {
      setCeoImgFailed(true);
    }
  };

  return (
    <div className="bg-obsidian">
      {/* 1. Brand Story Intro */}
      <section className="py-10 md:py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="eyebrow">About DCreative Studios</p>
            <h1 className="h1-display mt-5">
              Visual storytelling, produced with broadcast discipline.
            </h1>
            <p className="lead mt-6">
              Based in Techiman, Bono East Region, Ghana and trusted for
              nationwide coverage, DCreative Studios pairs multi-camera live
              streaming engineering with editorial photography, 4K film, and
              brand design.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: 'easeOut',
            }}
            className="mx-auto aspect-[5/7] w-full max-w-md overflow-hidden rounded-md bg-card lg:col-span-5 lg:mx-0 lg:justify-self-end"
          >
            <MediaImage
              src="/images/dc-gallery/visual-storytelling.jpg"
              alt="DCreative Studios field camera crew capturing visual stories"
              loading="eager"
              fallbackLabel="Production crew on location"
              imgClassName="h-full w-full object-cover object-top"
            />
          </motion.div>
        </div>

        {/* 2. Approach */}
        <div className="container-page mt-20">
          <div className="grid gap-8 md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <div key={pillar.number} className="border-t border-line pt-6">
                <span className="font-sans text-[13px] font-medium tabular-nums text-gold">
                  {pillar.number}
                </span>
                <h2 className="h3-card mt-3">{pillar.title}</h2>
                <p className="mt-2.5 text-[15px] text-muted">{pillar.detail}</p>
              </div>
            ))}
          </div>

          <blockquote className="mt-12 max-w-3xl font-serif text-lg italic text-ivory/90 sm:text-xl md:text-2xl">
            &ldquo;Every frame should feel intentional — and every broadcast
            should simply work.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* 3. CEO Spotlight */}
      <section aria-labelledby="ceo-heading" className="section-y bg-surface">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-md border border-gold/40"
              />
              <div className="relative overflow-hidden rounded-md bg-card">
                {!ceoImgFailed ? (
                  <img
                    src={ceoImgSrc}
                    alt="Studio Founder and Creative Director portrait"
                    onError={handleCeoImgError}
                    className="aspect-[5/7] w-full object-cover object-top contrast-[1.05] saturate-[0.92]"
                  />
                ) : (
                  <div
                    data-testid="ceo-portrait-fallback"
                    className="flex aspect-[5/7] w-full flex-col items-center justify-center bg-card p-8 text-center"
                  >
                    <span className="font-display text-4xl font-bold text-ivory/70">
                      DA
                    </span>
                    <span className="mt-2 text-[13px] text-muted">
                      Studio leadership
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/70 to-transparent"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: 'easeOut',
            }}
            className="lg:col-span-7"
          >
            <p className="eyebrow">Leadership</p>
            <h2 id="ceo-heading" className="h2-section mt-5">
              {ceoProfile.name}
            </h2>
            <p className="mt-2 font-display text-lg font-medium text-gold-muted">
              {ceoProfile.role}
            </p>

            <p className="mt-6 text-ivory/90">{ceoProfile.bio}</p>
            <p className="mt-4 text-muted">{ceoProfile.philosophy}</p>

            <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
              {ceoProfile.specialties.map((specialty) => (
                <li
                  key={specialty}
                  className="flex items-center gap-3 text-sm text-ivory/90"
                >
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-3 shrink-0 bg-gold"
                  />
                  <span>{specialty}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 4. Meet The Team Grid */}
      <section aria-labelledby="team-heading" className="section-y bg-obsidian">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Production crew</p>
            <h2 id="team-heading" className="h2-section mt-5">
              Meet The Team
            </h2>
            <p className="lead mt-4">
              Broadcast engineers, cinematographers, photographers, and creative
              producers delivering every assignment seamlessly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {teamMembers.map((member, index) => (
              <motion.article
                key={member.id}
                data-testid="team-member-card"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : (index % 5) * 0.06,
                  ease: 'easeOut',
                }}
              >
                <div className="media-zoom aspect-[5/7] overflow-hidden rounded-md border border-line bg-card">
                  <MediaImage
                    src={member.image}
                    alt={member.name}
                    fallbackLabel={member.name}
                    imgClassName="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-3.5">
                  <span className="text-xs font-medium text-gold-muted">
                    Core crew
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-ivory sm:text-[17px]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {member.role}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Crew Ladder Showcase (Studio Team & Extended DC Crew) */}
      <section
        aria-labelledby="crew-ladder-heading"
        className="section-y border-t border-line bg-surface"
      >
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">On the ground</p>
            <h2 id="crew-ladder-heading" className="h2-section mt-5">
              The DCreative Studios Crew
            </h2>
          </div>

          <div className="mt-12 space-y-16 lg:space-y-20">
            {crewHighlights.map((highlight, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={highlight.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    ease: 'easeOut',
                  }}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`overflow-hidden rounded-md border border-line bg-card ${
                      isEven
                        ? 'lg:col-span-6'
                        : 'lg:order-2 lg:col-span-7'
                    }`}
                  >
                    <MediaImage
                      src={highlight.image}
                      alt={highlight.imageAlt}
                      fallbackLabel={highlight.title}
                      className={highlight.aspectClass}
                      imgClassName={`${highlight.aspectClass} h-full w-full object-cover object-center`}
                    />
                  </div>

                  <div
                    className={
                      isEven
                        ? 'lg:col-span-6'
                        : 'lg:order-1 lg:col-span-5'
                    }
                  >
                    <p className="eyebrow">{highlight.eyebrow}</p>
                    <h3 className="h2-section mt-4">{highlight.title}</h3>
                    <p className="mt-4 text-muted">{highlight.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom WhatsApp Booking CTA Strip */}
      <section
        aria-labelledby="about-booking-cta-heading"
        className="border-y border-line bg-obsidian py-14"
      >
        <div className="container-page flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2
              id="about-booking-cta-heading"
              className="font-display text-xl font-semibold text-ivory sm:text-2xl"
            >
              Ready to book DCreative Studios?
            </h2>
            <p className="mt-2 text-muted">
              Speak directly with our production desk on WhatsApp or submit a
              quick booking enquiry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={DIRECT_WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Chat on WhatsApp</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link to="/#booking" className="btn-secondary">
              <span>Use Quick Booking Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
