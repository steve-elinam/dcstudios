import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Send } from 'lucide-react';
import {
  BOOKING_SERVICES,
  STUDIO_PRIMARY_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_TEL,
  STUDIO_WHATSAPP_NUMBER,
  buildWhatsAppBookingUrl,
  validateBookingForm,
} from '../utils/whatsappBooking';

const INITIAL_FORM_STATE = {
  clientName: '',
  serviceType: BOOKING_SERVICES[0],
  eventDate: '',
  location: '',
  notes: '',
};

/**
 * Instant WhatsApp Booking Mini-Form with client-side validation and deep-link dispatch.
 */
export default function WhatsAppBookingSection() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateBookingForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedUrl('');
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppBookingUrl(formData);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const fieldBaseClass =
    'mt-2 h-12 w-full rounded-[4px] border bg-surface px-4 text-[15px] text-ivory placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none';

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="section-y bg-surface"
    >
      <div className="container-page grid items-start gap-12 lg:grid-cols-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <p className="eyebrow">Bookings</p>
          <h2 id="booking-heading" className="h2-section mt-5">
            Tell us about your event
          </h2>
          <p className="lead mt-5">
            Share your date, location, and coverage requirements to send a
            formatted booking enquiry directly to our production desk on
            WhatsApp.
          </p>

          <div className="mt-10 border-b border-line">
            <div className="border-t border-line py-5">
              <p className="text-[13px] text-muted">WhatsApp &amp; calls</p>
              <a
                href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-display text-base font-semibold text-ivory transition-colors hover:text-gold-hover"
              >
                {STUDIO_PRIMARY_PHONE_DISPLAY}
              </a>
            </div>

            <div className="border-t border-line py-5">
              <p className="text-[13px] text-muted">Studio line</p>
              <a
                href={`tel:${STUDIO_SECONDARY_PHONE_TEL}`}
                className="mt-1 inline-block font-display text-base font-semibold text-ivory transition-colors hover:text-gold-hover"
              >
                {STUDIO_SECONDARY_PHONE_DISPLAY}
              </a>
            </div>

            <div className="border-t border-line py-5">
              <p className="text-[13px] text-muted">Based in</p>
              <p className="mt-1 font-display text-base font-semibold text-ivory">
                Techiman, Bono East · Nationwide coverage
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: 'easeOut',
          }}
          className="lg:col-span-7"
        >
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-md border border-line bg-card p-6 sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-client-name"
                  className="block text-sm font-medium text-ivory"
                >
                  Client Name
                </label>
                <input
                  id="booking-client-name"
                  name="clientName"
                  type="text"
                  required
                  value={formData.clientName}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(errors.clientName)}
                  placeholder="e.g., Kwame Boateng"
                  className={`${fieldBaseClass} ${
                    errors.clientName ? 'border-red-400/70' : 'border-line'
                  }`}
                />
                {errors.clientName && (
                  <p role="alert" className="mt-1.5 text-[13px] text-red-300">
                    {errors.clientName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-service-type"
                  className="block text-sm font-medium text-ivory"
                >
                  Service Type
                </label>
                <select
                  id="booking-service-type"
                  name="serviceType"
                  required
                  value={formData.serviceType}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(errors.serviceType)}
                  className={`${fieldBaseClass} ${
                    errors.serviceType ? 'border-red-400/70' : 'border-line'
                  }`}
                >
                  {BOOKING_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.serviceType && (
                  <p role="alert" className="mt-1.5 text-[13px] text-red-300">
                    {errors.serviceType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-event-date"
                  className="block text-sm font-medium text-ivory"
                >
                  Event Date
                </label>
                <div className="relative mt-2">
                  <input
                    id="booking-event-date"
                    name="eventDate"
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(errors.eventDate)}
                    className={`h-12 w-full rounded-[4px] border bg-surface px-4 pr-10 text-[15px] text-ivory placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none ${
                      errors.eventDate ? 'border-red-400/70' : 'border-line'
                    }`}
                  />
                  <Calendar
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-gold"
                    aria-hidden="true"
                  />
                </div>
                {errors.eventDate && (
                  <p role="alert" className="mt-1.5 text-[13px] text-red-300">
                    {errors.eventDate}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-location"
                  className="block text-sm font-medium text-ivory"
                >
                  Event Location
                </label>
                <input
                  id="booking-location"
                  name="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(errors.location)}
                  placeholder="e.g., Techiman, Kumasi, Accra"
                  className={`${fieldBaseClass} ${
                    errors.location ? 'border-red-400/70' : 'border-line'
                  }`}
                />
                {errors.location && (
                  <p role="alert" className="mt-1.5 text-[13px] text-red-300">
                    {errors.location}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-medium text-ivory"
                >
                  Additional Notes
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleFieldChange}
                  placeholder="Optional: multi-cam count, start time, venue details..."
                  className="mt-2 w-full rounded-[4px] border border-line bg-surface px-4 py-3 text-[15px] text-ivory placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <button
                type="submit"
                className="btn-primary w-full justify-center"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Booking via WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  data-testid="booking-confirmation"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-line bg-surface px-4 py-3 text-sm text-ivory"
                >
                  <span className="text-muted">
                    WhatsApp booking message prepared.
                  </span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-gold hover:text-gold-hover"
                  >
                    Open WhatsApp Directly
                  </a>
                </div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
