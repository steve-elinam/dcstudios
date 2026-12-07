export function getYoutubeEmbedUrl(youtubeId) {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`;
}

export const youtubeStreams = [
  {
    id: 'yt-stream-1',
    title: 'Sunday Cathedral Multi-Camera Live Broadcast',
    category: 'Church & Ministry Live Stream',
    youtubeId: 'jfKfPfyJRdk',
    description:
      'Four-camera HD switched live broadcast with direct digital console audio routing and custom lower-third graphics.',
  },
  {
    id: 'yt-stream-2',
    title: 'Royal Traditional & White Wedding Live Stream',
    category: 'Wedding & Celebration Broadcast',
    youtubeId: '5qap5aO4i9A',
    description:
      'Real-time multi-angle wedding broadcast connecting family and guests across Ghana and the diaspora in crisp HD.',
  },
];

export const instagramVideos = [
  {
    id: 'ig-reel-1',
    title: 'Corporate Brand Commercial & Event Promo',
    category: 'Video Advertisement',
    instagramUrl: 'https://www.instagram.com/p/DXe6CuqjcCY/',
    thumbnailUrl: '/images/dc-gallery/conference-production.jpg',
    duration: '0:45',
  },
  {
    id: 'ig-reel-2',
    title: 'Traditional Engagement & Wedding Cinema Recap',
    category: 'Event Highlights',
    instagramUrl: 'https://www.instagram.com/dcreative_studios/reel/DXZmWpjDVtq/',
    thumbnailUrl: '/images/dc-gallery/traditional-engagement.jpg',
    duration: '1:12',
  },
  {
    id: 'ig-reel-3',
    title: 'Behind the Scenes: DC Studios Multi-Cam Rig',
    category: 'Live Production Reel',
    instagramUrl: 'https://www.instagram.com/dcreative_studios/',
    thumbnailUrl: '/images/dc-gallery/on-set-cinematography.jpg',
    duration: '0:58',
  },
  {
    id: 'ig-reel-4',
    title: 'Field Broadcast & Live Production Highlights',
    category: 'Broadcast Coverage',
    instagramUrl: 'https://www.instagram.com/dcreative_studios/',
    thumbnailUrl: '/images/dc-gallery/visual-storytelling.jpg',
    duration: '1:05',
  },
];

export const LIVESTREAM_EQUIPMENT_HIGHLIGHTS = [
  {
    id: 'multi-cam',
    title: 'Multi-Cam HD/4K Switching',
    detail: 'Seamless live cuts across 4+ cinema & broadcast camera angles',
    iconName: 'MonitorPlay',
  },
  {
    id: 'broadcast-audio',
    title: 'Dedicated Broadcast Audio',
    detail: 'Direct digital console routing with clean vocal & music mix',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'redundant-uplink',
    title: 'Redundant Stream Uplink',
    detail: 'Bonded multi-network connectivity built for uninterrupted delivery',
    iconName: 'Wifi',
  },
  {
    id: 'live-graphics',
    title: 'Live Graphics & Overlays',
    detail: 'Custom lower-thirds, titles, picture-in-picture & countdowns',
    iconName: 'Layers',
  },
];
