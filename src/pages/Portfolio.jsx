import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PortfolioGallery from '../components/PortfolioGallery';
import { STUDIO_WHATSAPP_NUMBER } from '../utils/whatsappBooking';

const DIRECT_WHATSAPP_INQUIRY_URL = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello DCREATIVE STUDIOS! I would like to inquire about booking your team.'
)}`;

/**
 * Dedicated Portfolio Gallery page (`/portfolio`) hosting all studio photography and Cloudinary collections.
 */
export default function Portfolio() {
  return (
    <div className="bg-obsidian">
      <PortfolioGallery variant="full" />

      <section
        aria-labelledby="portfolio-booking-cta-heading"
        className="border-y border-line bg-surface py-14"
      >
        <div className="container-page flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2
              id="portfolio-booking-cta-heading"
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
