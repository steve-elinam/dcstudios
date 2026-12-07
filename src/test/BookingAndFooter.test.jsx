import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import {
  STUDIO_INSTAGRAM_URL,
  STUDIO_PRIMARY_PHONE_DISPLAY,
  STUDIO_SECONDARY_PHONE_DISPLAY,
  STUDIO_WHATSAPP_NUMBER,
  buildBookingMessage,
  buildWhatsAppBookingUrl,
  validateBookingForm,
} from '../utils/whatsappBooking';
import WhatsAppBookingSection from '../components/WhatsAppBookingSection';
import Footer from '../components/Footer';

describe('WhatsApp booking utility', () => {
  it('validates required booking fields and allows optional notes', () => {
    const emptyValidation = validateBookingForm({
      clientName: '   ',
      serviceType: '',
      eventDate: '',
      location: '',
      notes: '',
    });

    expect(emptyValidation.isValid).toBe(false);
    expect(emptyValidation.errors).toHaveProperty('clientName');
    expect(emptyValidation.errors).toHaveProperty('serviceType');
    expect(emptyValidation.errors).toHaveProperty('eventDate');
    expect(emptyValidation.errors).toHaveProperty('location');

    const validValidation = validateBookingForm({
      clientName: 'Abena Mensah',
      serviceType: 'Live Streaming',
      eventDate: '2026-12-20',
      location: 'Techiman',
      notes: '',
    });

    expect(validValidation.isValid).toBe(true);
    expect(validValidation.errors).toEqual({});
  });

  it('builds and URI-encodes the WhatsApp booking deep link targeting 233549098108', () => {
    const payload = {
      clientName: 'Grace & Kofi',
      serviceType: 'Wedding Coverage',
      eventDate: '2026-12-28',
      location: 'Kumasi, Ashanti Region',
      notes: 'Traditional & white wedding coverage (2 cameras)',
    };

    const message = buildBookingMessage(payload);
    expect(message).toBe(
      'Hello DCREATIVE STUDIOS! My name is Grace & Kofi. I would like to book *Wedding Coverage* on *2026-12-28* (Location: Kumasi, Ashanti Region). Traditional & white wedding coverage (2 cameras)'
    );

    const url = buildWhatsAppBookingUrl(payload);
    expect(url).toBe(
      `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    );
    expect(url.startsWith('https://wa.me/233549098108?text=')).toBe(true);
    expect(url).toContain('%26');

    const messageWithoutNotes = buildBookingMessage({
      ...payload,
      notes: '   ',
    });
    expect(messageWithoutNotes).toBe(
      'Hello DCREATIVE STUDIOS! My name is Grace & Kofi. I would like to book *Wedding Coverage* on *2026-12-28* (Location: Kumasi, Ashanti Region).'
    );
  });
});

describe('WhatsAppBookingSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('blocks submission and shows validation alerts when required fields are empty', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<WhatsAppBookingSection />);

    await user.click(
      screen.getByRole('button', { name: /Send Booking via WhatsApp/i })
    );

    expect(openSpy).not.toHaveBeenCalled();
    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBe(3);
    expect(
      screen.getByText(/Please enter your client or organization name/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Please select your event date/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your event location/i)).toBeInTheDocument();
  });

  it('submits valid booking data and opens the encoded WhatsApp deep link in a new tab', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<WhatsAppBookingSection />);

    await user.type(screen.getByLabelText(/Client Name/i), 'Rev. Samuel Owusu');
    await user.selectOptions(
      screen.getByLabelText(/Service Type/i),
      'Live Streaming'
    );
    fireEvent.change(screen.getByLabelText(/Event Date/i), {
      target: { value: '2026-12-24' },
    });
    await user.type(screen.getByLabelText(/Event Location/i), 'Techiman Central');
    await user.type(
      screen.getByLabelText(/Additional Notes/i),
      '3-camera Christmas eve service'
    );

    await user.click(
      screen.getByRole('button', { name: /Send Booking via WhatsApp/i })
    );

    const expectedUrl = buildWhatsAppBookingUrl({
      clientName: 'Rev. Samuel Owusu',
      serviceType: 'Live Streaming',
      eventDate: '2026-12-24',
      location: 'Techiman Central',
      notes: '3-camera Christmas eve service',
    });

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy).toHaveBeenCalledWith(
      expectedUrl,
      '_blank',
      'noopener,noreferrer'
    );
    expect(screen.getByTestId('booking-confirmation')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Open WhatsApp Directly/i })
    ).toHaveAttribute('href', expectedUrl);
  });
});

describe('Footer', () => {
  it('renders booking CTA, phone numbers, Techiman location, and Instagram link', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('link', { name: 'Start a booking' })
    ).toHaveAttribute('href', '/#booking');

    expect(
      screen.getByText(/Techiman, Bono East Region, Ghana/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: STUDIO_PRIMARY_PHONE_DISPLAY })
    ).toHaveAttribute('href', `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`);
    expect(
      screen.getByRole('link', { name: STUDIO_SECONDARY_PHONE_DISPLAY })
    ).toHaveAttribute('href', 'tel:+233207785085');

    const igLink = screen.getByRole('link', { name: /@dcreative_studios/i });
    expect(igLink).toHaveAttribute('href', STUDIO_INSTAGRAM_URL);
    expect(igLink).toHaveAttribute('target', '_blank');
    expect(igLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
