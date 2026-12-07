import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LiveStreamShowcase from '../components/LiveStreamShowcase';
import {
  LIVESTREAM_EQUIPMENT_HIGHLIGHTS,
  getYoutubeEmbedUrl,
  instagramVideos,
  youtubeStreams,
} from '../data/videos';

describe('Video showcase data config', () => {
  it('provides valid YouTube embed URLs and Instagram video entries', () => {
    expect(youtubeStreams.length).toBeGreaterThanOrEqual(2);
    for (const stream of youtubeStreams) {
      expect(getYoutubeEmbedUrl(stream.youtubeId)).toBe(
        `https://www.youtube-nocookie.com/embed/${stream.youtubeId}?rel=0`
      );
    }

    expect(instagramVideos.length).toBeGreaterThanOrEqual(2);
    expect(instagramVideos[0].instagramUrl).toBe(
      'https://www.instagram.com/p/DXe6CuqjcCY/'
    );
    expect(instagramVideos[1].instagramUrl).toBe(
      'https://www.instagram.com/dcreative_studios/reel/DXZmWpjDVtq/'
    );
    for (const video of instagramVideos) {
      expect(video.instagramUrl).toMatch(/^https:\/\/www\.instagram\.com\//);
    }
  });
});

describe('LiveStreamShowcase', () => {
  it('renders custom DC Studios desk visual, broadcast badge, and equipment highlights', () => {
    render(
      <MemoryRouter>
        <LiveStreamShowcase />
      </MemoryRouter>
    );

    const deskImage = screen.getByAltText(
      'DC STUDIOS multi-camera live streaming control desk'
    );
    expect(deskImage).toBeInTheDocument();
    expect(deskImage).toHaveAttribute('src', '/images/livestream-desk.jpg');

    expect(screen.getByTestId('live-broadcast-badge')).toHaveTextContent(
      'Live broadcast ready'
    );

    for (const item of LIVESTREAM_EQUIPMENT_HIGHLIGHTS) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    }

    expect(
      screen.getByRole('link', { name: /Plan your live broadcast/i })
    ).toHaveAttribute('href', '/#booking');
  });

  it('switches cleanly to desk fallback if /images/livestream-desk.jpg fails to load', () => {
    render(
      <MemoryRouter>
        <LiveStreamShowcase />
      </MemoryRouter>
    );

    const deskImage = screen.getByAltText(
      'DC STUDIOS multi-camera live streaming control desk'
    );
    fireEvent.error(deskImage);

    expect(
      screen.queryByAltText('DC STUDIOS multi-camera live streaming control desk')
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('livestream-desk-fallback')).toBeInTheDocument();
  });

  it('renders responsive YouTube nocookie iframe embeds for all live streams', () => {
    render(
      <MemoryRouter>
        <LiveStreamShowcase />
      </MemoryRouter>
    );

    for (const stream of youtubeStreams) {
      const iframe = screen.getByTitle(stream.title);
      expect(iframe.tagName).toBe('IFRAME');
      expect(iframe).toHaveAttribute(
        'src',
        `https://www.youtube-nocookie.com/embed/${stream.youtubeId}?rel=0`
      );
    }
  });

  it('renders Instagram reel preview cards opening external URLs in a new tab', () => {
    render(
      <MemoryRouter>
        <LiveStreamShowcase />
      </MemoryRouter>
    );

    for (const video of instagramVideos) {
      const cardLink = screen.getByRole('link', {
        name: `Watch ${video.title} on Instagram`,
      });
      expect(cardLink).toHaveAttribute('href', video.instagramUrl);
      expect(cardLink).toHaveAttribute('target', '_blank');
      expect(cardLink).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const profileLink = screen.getByRole('link', { name: /@dcreative_studios/i });
    expect(profileLink).toHaveAttribute(
      'href',
      'https://www.instagram.com/dcreative_studios/'
    );
    expect(profileLink).toHaveAttribute('target', '_blank');
    expect(profileLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
