import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { ceoProfile, crewHighlights, teamMembers } from '../data/team';

describe('Team data module', () => {
  it('defines CEO profile, 5 real core team members without placeholders, and 2 crew highlights', () => {
    expect(ceoProfile.name).toBe('David Akariboga');
    expect(ceoProfile.role).toBe('Founder & Creative Director');
    expect(ceoProfile.image).toBe('/images/ceo-david.jpg');

    expect(teamMembers).toHaveLength(5);
    expect(teamMembers.every((m) => !m.isPlaceholder)).toBe(true);
    expect(teamMembers.every((m) => Boolean(m.image))).toBe(true);
    expect(teamMembers.map((m) => m.name)).toEqual([
      'General',
      'Daniel',
      'Bright',
      'Joan',
      'Hayford',
    ]);
    expect(teamMembers[1].role).toBe('Lead Videographer & Livestream Operator');
    expect(teamMembers[2].role).toBe('Senior Photographer & Videographer');
    expect(teamMembers[4].role).toBe('Junior Photographer & Videographer');

    expect(crewHighlights).toHaveLength(2);
    expect(crewHighlights.map((c) => c.image)).toEqual([
      '/images/dc-gallery/studio-team.jpg',
      '/images/dc-gallery/dc-crew-members.jpg',
    ]);
  });
});

describe('About page (/about)', () => {
  it('renders Brand Story header, CEO Spotlight, 5 real team members, crew ladder, and WhatsApp booking CTA strip', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Visual storytelling, produced with broadcast discipline/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(
        'DCreative Studios field camera crew capturing visual stories'
      )
    ).toHaveAttribute('src', '/images/dc-gallery/visual-storytelling.jpg');
    expect(
      screen.getAllByText(/Techiman, Bono East Region, Ghana/i).length
    ).toBeGreaterThanOrEqual(1);

    expect(
      screen.getByRole('heading', { level: 2, name: 'David Akariboga' })
    ).toBeInTheDocument();
    expect(screen.getByText('Founder & Creative Director')).toBeInTheDocument();

    const ceoImg = screen.getByAltText(
      'Studio Founder and Creative Director portrait'
    );
    expect(ceoImg).toHaveAttribute('src', '/images/ceo-david.jpg');

    const teamCards = screen.getAllByTestId('team-member-card');
    expect(teamCards).toHaveLength(5);

    expect(
      within(teamCards[0]).getByRole('heading', { name: 'General' })
    ).toBeInTheDocument();
    expect(
      within(teamCards[0]).getByAltText('General')
    ).toHaveAttribute('src', '/images/dc-gallery/general-team-member.jpg');

    expect(
      within(teamCards[1]).getByRole('heading', { name: 'Daniel' })
    ).toBeInTheDocument();
    expect(
      within(teamCards[1]).getByAltText('Daniel')
    ).toHaveAttribute('src', '/images/dc-gallery/daniel-team-member.jpg');

    expect(
      within(teamCards[2]).getByRole('heading', { name: 'Bright' })
    ).toBeInTheDocument();
    expect(
      within(teamCards[2]).getByAltText('Bright')
    ).toHaveAttribute('src', '/images/dc-gallery/bright-team-member.jpg');

    expect(
      within(teamCards[3]).getByRole('heading', { name: 'Joan' })
    ).toBeInTheDocument();
    expect(
      within(teamCards[3]).getByAltText('Joan')
    ).toHaveAttribute('src', '/images/dc-gallery/joan-team-member.jpg');

    expect(
      within(teamCards[4]).getByRole('heading', { name: 'Hayford' })
    ).toBeInTheDocument();
    expect(
      within(teamCards[4]).getByAltText('Hayford')
    ).toHaveAttribute('src', '/images/dc-gallery/hayford-team-member.jpg');

    expect(screen.queryAllByTestId('team-placeholder-badge')).toHaveLength(0);

    expect(
      screen.getByAltText(
        'DCreative Studios core production team in studio uniform'
      )
    ).toHaveAttribute('src', '/images/dc-gallery/studio-team.jpg');
    expect(
      screen.getByAltText('DCreative Studios full event broadcast and media crew')
    ).toHaveAttribute('src', '/images/dc-gallery/dc-crew-members.jpg');

    const whatsappCta = screen.getByRole('link', { name: /Chat on WhatsApp/i });
    expect(whatsappCta).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/233549098108?text=')
    );
    expect(whatsappCta).toHaveAttribute('target', '_blank');
    expect(whatsappCta).toHaveAttribute('rel', 'noopener noreferrer');

    expect(
      screen.getByRole('link', { name: /Use Quick Booking Form/i })
    ).toHaveAttribute('href', '/#booking');
  });

  it('falls back cleanly if CEO portrait images fail to load', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRoutes />
      </MemoryRouter>
    );

    const ceoImg = screen.getByAltText(
      'Studio Founder and Creative Director portrait'
    );
    fireEvent.error(ceoImg);
    expect(ceoImg).toHaveAttribute('src', '/images/ceo-david.png');

    fireEvent.error(ceoImg);
    expect(screen.getByTestId('ceo-portrait-fallback')).toBeInTheDocument();
  });
});
