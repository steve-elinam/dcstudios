# Design System, Motion & Asset Direction

## 1. Color Palette (Modern Cinematic Luxury)
- **Primary Background:** `#090A0B` (Matte Obsidian)
- **Secondary Surface:** `#111315`
- **Section / Card Surface:** `#17191B`
- **Primary Gold Accent:** `#E5B84B` (Luminous Rich Gold — used selectively for primary buttons, eyebrow rules, index numbers, active underlines, and subtle labels)
- **Secondary Muted Gold:** `#D1A642`
- **Hover Gold:** `#F2CA68`
- **Primary Text:** `#F2F0EB` (Warm Ivory)
- **Secondary Text:** `#A4A4A1`
- **Subtle Borders:** `rgba(255, 255, 255, 0.10)`

## 2. Typography
- **Display / Headings:** `'Manrope'` (weights `500–800`, tight `-0.02em` to `-0.035em` tracking, sentence-case clarity)
- **Body / UI:** `'DM Sans'` (clean, readable UI and navigation text)
- **Editorial Accent (Selective):** `'Playfair Display'` italic for pull-quote lines only

## 3. Local Assets (`/public/images/`)
Note: The Footer no longer renders a decorative camera visual.

### Active Assets
- `/public/images/logo.png` — White & gold interlocking "DC" monogram
- `/public/images/hero/hero-production.jpg` — Camera operator filming a live event
- `/public/images/services/live-streaming.jpg` — Broadcast camera operator with headset
- `/public/images/services/cinematography.jpg` — Cinematographer on gimbal at golden hour
- `/public/images/services/photography.jpg` — Event photographer at an evening reception
- `/public/images/services/branding.jpg` — Brand designer studio desk with stationery mockups
- `/public/images/livestream-desk.jpg` — DC Studios multi-cam live streaming control desk
- `/public/images/livestream/church-broadcast.jpg` — Multi-camera church sanctuary broadcast setup
- `/public/images/portfolio/livestream-production.jpg` — Live event auditorium camera riser production
- `/public/images/portfolio/wedding-ceremony.jpg` — White wedding ceremony at sunlit church altar
- `/public/images/portfolio/traditional-engagement.jpg` — Ghanaian traditional kente engagement ceremony
- `/public/images/portfolio/memorial-service.jpg` — Dignified memorial service coverage in sanctuary
- `/public/images/portfolio/conference-stage.jpg` — Corporate conference keynote stage production
- `/public/images/portfolio/on-set-cinematography.jpg` — Cinematographer operating cinema camera on dolly track
- `/public/images/portfolio/studio-portrait.jpg` — Editorial low-key studio portrait
- `/public/images/portfolio/outdoor-portrait.jpg` — Golden-hour outdoor portrait
- `/public/images/dc-gallery/` — Cleanly named, web-optimized (≤ 1500px, < 450KB) real DCreative Studios photographs ready for Cloudinary upload and local fallback/backup
- `/public/images/about/studio-team.jpg` — Core studio crew in uniform
- `/public/images/about/dc-crew-members.jpg` — Full extended event & broadcast crew
- `/public/images/about/on-location.jpg` — Crew setting up camera and tripod on location
- `/public/images/ceo-david.jpg` (and fallback `/public/images/ceo-david.png`) — Portrait of David Akariboga

## 4. Motion Rules
- **Hero Scale:** Subtle `useScroll` + `useTransform` scale (`1` → `1.08`) on the hero photograph.
- **Section Reveal:** Restrained upward fade (`opacity: 0, y: 16` → `opacity: 1, y: 0`) once on viewport entry.
- **Reduced Motion Safe:** Respect `prefers-reduced-motion` across CSS transitions, smooth scroll, and Framer Motion hooks.
