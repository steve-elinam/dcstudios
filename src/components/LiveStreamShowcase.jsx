import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Instagram, Play } from 'lucide-react';
import {
  LIVESTREAM_EQUIPMENT_HIGHLIGHTS,
  getYoutubeEmbedUrl,
  instagramVideos,
  youtubeStreams,
} from '../data/videos';
import MediaImage from './MediaImage';

const BROADCAST_EVENT_TYPES = [
  'Churches',
  'Funerals',
  'Weddings',
  'Conferences',
  'Corporate events',
];

function handleScrollToBooking() {
  const target = document.getElementById('booking');
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function DeskFallback() {
  return (
    <div
      data-testid="livestream-desk-fallback"
      className="flex h-full w-full items-center justify-center bg-card p-8 text-center"
    >
      <p className="text-sm text-muted">
        DC STUDIOS · Multi-camera control desk
      </p>
    </div>
  );
}

function InstagramReelCard({ video, index, shouldReduceMotion }) {
  return (
    <motion.a
      href={video.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${video.title} on Instagram`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: 'easeOut',
      }}
      className="group relative block overflow-hidden rounded-md border border-line bg-card transition-colors duration-200 hover:border-gold/50"
    >
      {video.thumbnailUrl ? (
        <div className="media-zoom relative aspect-[5/7] overflow-hidden bg-obsidian">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[center_20%] brightness-[0.72] transition-[filter,transform] duration-500 group-hover:brightness-[0.82]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/25 to-obsidian/65"
          />

          <div className="absolute inset-0 flex flex-col justify-between p-2.5 sm:p-5">
            <div className="flex items-center justify-between gap-1.5 text-[9px] leading-tight text-ivory/85 sm:gap-2 sm:text-xs">
              <span className="truncate">{video.category}</span>
              <span className="shrink-0 tabular-nums">{video.duration}</span>
            </div>

            <div className="flex justify-center">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/80 bg-obsidian/55 text-gold backdrop-blur-xs transition-colors duration-200 group-hover:bg-gold group-hover:text-obsidian sm:h-12 sm:w-12"
              >
                <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
              </span>
            </div>

            <div>
              <h4 className="font-display text-[11px] font-semibold leading-tight text-ivory transition-colors group-hover:text-gold-hover sm:text-base sm:leading-snug">
                {video.title}
              </h4>
              <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-ivory/80 transition-colors group-hover:text-ivory sm:mt-2 sm:text-xs">
                <span>Watch on Instagram</span>
                <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex aspect-[5/7] flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span>{video.category}</span>
            <span className="tabular-nums">{video.duration}</span>
          </div>

          <div className="flex justify-center">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-obsidian"
            >
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold leading-snug text-ivory transition-colors group-hover:text-gold-hover">
              {video.title}
            </h4>
            <p className="mt-3 inline-flex items-center gap-1 text-[13px] text-muted transition-colors group-hover:text-ivory">
              <span>Watch on Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
          </div>
        </div>
      )}
    </motion.a>
  );
}

/**
 * Dedicated multi-camera live streaming showcase, YouTube embeds, and Instagram reels.
 */
export default function LiveStreamShowcase() {
  const [deskImgError, setDeskImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="livestream"
      aria-labelledby="livestream-heading"
      className="section-y bg-surface"
    >
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="eyebrow">Live streaming</p>
            <h2 id="livestream-heading" className="h2-section mt-5">
              Multi-camera broadcasts, delivered without compromise
            </h2>
            <p className="lead mt-5">
              Every live production runs through our dedicated control desk with
              redundant encoding, real-time switching, and direct console audio.
            </p>

            <div className="mt-8 border-b border-line">
              {LIVESTREAM_EQUIPMENT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 border-t border-line py-5"
                >
                  <span className="mt-0.5 font-sans text-[13px] font-medium tabular-nums text-gold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-ivory">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[15px] text-muted">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/#booking"
                onClick={handleScrollToBooking}
                className="btn-primary"
              >
                <span>Plan your live broadcast</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-card">
              {!deskImgError ? (
                <img
                  src="/images/livestream-desk.jpg"
                  alt="DC STUDIOS multi-camera live streaming control desk"
                  onError={() => setDeskImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <DeskFallback />
              )}

              <div
                data-testid="live-broadcast-badge"
                className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-sm bg-obsidian/80 px-3 py-1.5 text-xs font-medium text-ivory"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>
                <span>Live broadcast ready</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-5">
              <div className="aspect-[4/3] overflow-hidden rounded-md bg-card sm:col-span-3">
                <MediaImage
                  src="/images/livestream/church-broadcast.jpg"
                  alt="Broadcast cameras covering a church service"
                  fallbackLabel="Multi-camera church broadcast"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between rounded-md border border-line bg-card p-6 sm:col-span-2">
                <p className="font-display text-sm font-semibold text-ivory">
                  We broadcast
                </p>
                <ul className="mt-4 border-b border-line">
                  {BROADCAST_EVENT_TYPES.map((eventType) => (
                    <li
                      key={eventType}
                      className="border-t border-line py-2.5 text-sm text-muted"
                    >
                      {eventType}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-ivory sm:text-xl">
                Recent broadcasts
              </h3>
              <p className="mt-1 text-sm text-muted">
                Selected multi-camera live stream samples from church services
                and celebrations.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {youtubeStreams.map((stream, index) => (
              <motion.article
                key={stream.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
              >
                <div className="aspect-video overflow-hidden rounded-md border border-line bg-obsidian">
                  <iframe
                    src={getYoutubeEmbedUrl(stream.youtubeId)}
                    title={stream.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-[13px] font-medium text-gold-muted">
                    {stream.category}
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-ivory">
                    {stream.title}
                  </h4>
                  <p className="mt-1.5 text-[15px] text-muted">
                    {stream.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-lg font-semibold text-ivory sm:text-xl">
              Reels &amp; short films
            </h3>

            <a
              href="https://www.instagram.com/dcreative_studios/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>@dcreative_studios</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6">
            {instagramVideos.map((video, index) => (
              <InstagramReelCard
                key={video.id}
                video={video}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
