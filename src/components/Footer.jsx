import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  STUDIO_INSTAGRAM_URL,
  STUDIO_PRIMARY_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_TEL,
  STUDIO_WHATSAPP_NUMBER,
} from '../utils/whatsappBooking';

const FOOTER_LINKS = [
  { label: 'Studio Home', to: '/' },
  { label: 'About the Studio', to: '/about' },
  { label: 'Our Services', to: '/#services' },
  { label: 'Live Broadcasts', to: '/#livestream' },
  { label: 'Portfolio Gallery', to: '/portfolio' },
  { label: 'WhatsApp Booking', to: '/#booking' },
];

/**
 * Global editorial footer without decorative camera renders.
 */
export default function Footer() {
  const [logoImgError, setLogoImgError] = useState(false);

  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="container-page flex flex-col justify-between gap-8 border-b border-line py-16 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-semibold leading-tight tracking-[-0.02em] text-ivory">
            Have an event coming up?
          </h2>
          <p className="mt-2 text-muted">
            Reserve a live broadcast crew, film unit, or photography session
            across Ghana.
          </p>
        </div>

        <div>
          <Link to="/#booking" className="btn-primary">
            Start a booking
          </Link>
        </div>
      </div>

      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link
            to="/"
            aria-label="DCREATIVE STUDIOS Footer Home"
            className="inline-flex items-center gap-3"
          >
            {!logoImgError ? (
              <img
                src="/images/logo.png"
                alt="DCREATIVE STUDIOS footer emblem"
                onError={() => setLogoImgError(true)}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/60 bg-card font-display text-xs font-bold text-gold">
                DC
              </span>
            )}
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-ivory">
                DCreative
              </span>
              <span className="text-[12px] text-muted">Studios</span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Multi-camera live streaming, 4K cinema production, editorial
            photography, and brand design delivered with dependable craft.
          </p>

          <div className="mt-5 text-sm text-ivory/90">
            <p className="font-medium">Techiman, Bono East Region, Ghana</p>
            <p className="mt-0.5 text-muted">Available for nationwide travel</p>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-sans text-[13px] font-medium text-muted">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[15px] text-ivory/85 transition-colors hover:text-gold-hover"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-sans text-[13px] font-medium text-muted">
            Contact
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-ivory/85 transition-colors hover:text-gold-hover"
              >
                {STUDIO_PRIMARY_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`tel:${STUDIO_SECONDARY_PHONE_TEL}`}
                className="text-[15px] text-ivory/85 transition-colors hover:text-gold-hover"
              >
                {STUDIO_SECONDARY_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={STUDIO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-ivory/85 transition-colors hover:text-gold-hover"
              >
                @dcreative_studios
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-6 text-[13px] text-muted sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} DCREATIVE STUDIOS</p>
          <p>Techiman · Ghana</p>
        </div>
      </div>
    </footer>
  );
}
