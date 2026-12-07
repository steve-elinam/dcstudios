export const STUDIO_WHATSAPP_NUMBER = '233549098108';
export const STUDIO_PRIMARY_PHONE_DISPLAY = '+233 54 909 8108';
export const STUDIO_SECONDARY_PHONE_DISPLAY = '+233 20 778 5085';
export const STUDIO_SECONDARY_PHONE_TEL = '+233207785085';
export const STUDIO_INSTAGRAM_URL = 'https://www.instagram.com/dcreative_studios/';

export const BOOKING_SERVICES = [
  'Live Streaming',
  'Wedding Coverage',
  'Funeral Coverage',
  'Corporate Event Coverage',
  'Photography',
  'Video Production',
  'Graphics & Branding',
  'Other Creative Services',
];

export function validateBookingForm(values) {
  const errors = {};

  if (!values?.clientName?.trim()) {
    errors.clientName = 'Please enter your client or organization name.';
  }

  if (!values?.serviceType?.trim()) {
    errors.serviceType = 'Please select a service type.';
  }

  if (!values?.eventDate?.trim()) {
    errors.eventDate = 'Please select your event date.';
  }

  if (!values?.location?.trim()) {
    errors.location = 'Please enter your event location.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBookingMessage({
  clientName,
  serviceType,
  eventDate,
  location,
  notes = '',
}) {
  const name = clientName.trim();
  const service = serviceType.trim();
  const date = eventDate.trim();
  const loc = location.trim();
  const trimmedNotes = notes.trim();

  const baseMessage = `Hello DCREATIVE STUDIOS! My name is ${name}. I would like to book *${service}* on *${date}* (Location: ${loc}).`;
  return trimmedNotes ? `${baseMessage} ${trimmedNotes}` : baseMessage;
}

export function buildWhatsAppBookingUrl(values) {
  const message = buildBookingMessage(values);
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
