import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import Navbar from '../components/Navbar';

function renderWithRouter(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('Navbar', () => {
  it('renders logo image, navigation links, and Book Now CTA', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const logo = screen.getByAltText('DCREATIVE STUDIOS');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', '/images/logo.png');

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/#services');
    expect(screen.getByRole('link', { name: 'Live Stream' })).toHaveAttribute('href', '/#livestream');
    expect(screen.getByRole('link', { name: 'Portfolio' })).toHaveAttribute('href', '/portfolio');
    expect(screen.getByRole('link', { name: /Book Now/i })).toHaveAttribute('href', '/#booking');
  });

  it('switches to fallback wordmark if /images/logo.png fails to load', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const logo = screen.getByAltText('DCREATIVE STUDIOS');
    fireEvent.error(logo);

    expect(screen.queryByAltText('DCREATIVE STUDIOS')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('navbar-fallback-wordmark');
    expect(fallback).toBeInTheDocument();
    expect(fallback).toHaveTextContent('DC');
    expect(fallback).toHaveTextContent('DCREATIVE');
    expect(fallback).toHaveTextContent('STUDIOS');
  });

  it('toggles mobile navigation menu open and closed', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const toggleButton = screen.getByRole('button', {
      name: /Toggle navigation menu/i,
    });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Mobile Navigation' })).not.toBeInTheDocument();

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile Navigation' })).toBeInTheDocument();

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Application Routing', () => {
  it('renders Home route shell at /', () => {
    renderWithRouter(['/']);

    expect(
      screen.getByRole('heading', { level: 1, name: /DCREATIVE STUDIOS/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Cinematic Live Streaming & Visual Storytelling/i)
    ).toBeInTheDocument();
  });

  it('renders About route shell directly at /about', () => {
    renderWithRouter(['/about']);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Visual storytelling, produced with broadcast discipline/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/David Akariboga/i)).toBeInTheDocument();
  });

  it('renders Portfolio Gallery route directly at /portfolio', () => {
    renderWithRouter(['/portfolio']);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Portfolio Gallery/i,
      })
    ).toBeInTheDocument();
  });

  it('navigates between /, /about, and /portfolio using Navbar links', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/']);

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Visual storytelling, produced with broadcast discipline/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Portfolio' }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Portfolio Gallery/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Home' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /DCREATIVE STUDIOS/i })
    ).toBeInTheDocument();
  });
});
