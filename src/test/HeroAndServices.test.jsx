import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';

describe('HeroSection & ServicesStrip', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('renders hero brand headline, production photograph inside motion wrapper, and dual CTAs', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /DCREATIVE\s*STUDIOS/i })
    ).toBeInTheDocument();

    const motionWrapper = screen.getByTestId('hero-media-motion');
    expect(motionWrapper).toBeInTheDocument();

    const productionImage = screen.getByAltText(
      'Camera operator filming a live event for DCreative Studios'
    );
    expect(productionImage).toHaveAttribute('src', '/images/hero/hero-production.jpg');

    const bookCta = screen.getByRole('link', { name: /Book a Shoot \/ Stream/i });
    const portfolioCta = screen.getByRole('link', { name: /Explore Portfolio/i });

    expect(bookCta).toHaveAttribute('href', '/#booking');
    expect(portfolioCta).toHaveAttribute('href', '/#portfolio');
  });

  it('scrolls smoothly to booking and portfolio sections when Hero CTAs are clicked', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('link', { name: /Book a Shoot \/ Stream/i }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();

    Element.prototype.scrollIntoView.mockClear();

    await user.click(screen.getByRole('link', { name: /Explore Portfolio/i }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it('renders fallback visual if /images/hero/hero-production.jpg fails to load', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    const productionImage = screen.getByAltText(
      'Camera operator filming a live event for DCreative Studios'
    );
    fireEvent.error(productionImage);

    expect(
      screen.queryByAltText('Camera operator filming a live event for DCreative Studios')
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('hero-media-fallback')).toBeInTheDocument();
  });

  it('renders all 4 service blocks with Live Streaming & Broadcasting highlighted as Flagship service', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 3, name: 'Live Streaming & Broadcasting' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Cinematography & Video Production' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Photography & Event Coverage' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Branding & Graphic Design' })
    ).toBeInTheDocument();

    expect(screen.getByTestId('flagship-service-badge')).toHaveTextContent(
      'Flagship service'
    );
    expect(screen.getAllByRole('link', { name: /^Enquire about/i })).toHaveLength(4);
  });
});
