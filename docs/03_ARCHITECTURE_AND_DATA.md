# Technical Architecture & Data Specifications

## 1. Tech Stack (100% Static / Vercel-Ready)
- **Framework:** React (Vite) + TypeScript or clean JSX
- **Styling:** Tailwind CSS
- **Routing:** `react-router-dom` (`/`, `/about`, and `/portfolio`)
- **Animations:** `framer-motion`
- **Icons:** `lucide-react`
- **Deployment Target:** Vercel (Zero backend server, zero database)

## 2. Dynamic Photo Gallery (Cloudinary Resource List API)
- **Config File:** `src/config/cloudinary.js`
  - Export `CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "demo_placeholder"`
  - Export `GALLERY_CATEGORIES`:
    - `{ id: "all", label: "All Works", tag: null }`
    - `{ id: "portraits", label: "Portraits & Birthdays", tag: "portraits" }`
    - `{ id: "weddings", label: "Weddings", tag: "weddings" }`
    - `{ id: "events", label: "Events", tag: "events" }`
- **Fetching Logic (`src/hooks/useCloudinaryGallery.js`):**
  - Fetches `https://res.cloudinary.com/${cloudName}/image/list/${tag}.json` for `portraits`, `weddings`, and `events`.
  - Builds optimized delivery URLs: `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_800/v${version}/${public_id}.${format}` for grid thumbnails, and `w_1600` for the Lightbox.
  - **Fallback Behavior:** If `CLOUDINARY_CLOUD_NAME === "demo_placeholder"` or the fetch fails/returns empty, gracefully render curated sample placeholder items tagged by category so the UI never breaks before the live Cloud Name is added.

## 3. Fixed Video Showcase Config (`src/data/videos.js`)
- **YouTube Live Streams (`youtubeStreams`):** Array of objects `{ id, title, category, youtubeId, description }` rendered via responsive dark-framed `youtube-nocookie.com/embed/...` iframes.
- **Instagram Reels / Video Ads (`instagramVideos`):** Array of objects `{ id, title, category, instagramUrl, thumbnailUrl, duration }` rendered as custom dark-and-gold preview cards with a gold play button overlay that opens `instagramUrl` in a new tab (`target="_blank" rel="noopener noreferrer"`).

## 4. Team Data (`src/data/team.js`)
- **CEO Object:** `{ name: "David Akariboga", role: "Founder & Creative Director", image: "/images/ceo-david.jpg", bio: "..." }`
- **Team Array (5 core entries):**
  1. `{ id: 1, name: "General", role: "Technical Director & Broadcast Engineer", image: "/images/dc-gallery/general-team-member.jpg", isPlaceholder: false }`
  2. `{ id: 2, name: "Daniel", role: "Lead Videographer & Livestream Operator", image: "/images/dc-gallery/daniel-team-member.jpg", isPlaceholder: false }`
  3. `{ id: 3, name: "Bright", role: "Senior Photographer & Videographer", image: "/images/dc-gallery/bright-team-member.jpg", isPlaceholder: false }`
  4. `{ id: 4, name: "Joan", role: "Broadcast Camera Operator & Client Coordinator", image: "/images/dc-gallery/joan-team-member.jpg", isPlaceholder: false }`
  5. `{ id: 5, name: "Hayford", role: "Junior Photographer & Videographer", image: "/images/dc-gallery/hayford-team-member.jpg", isPlaceholder: false }`
- **Crew Highlights (2 alternating ladder entries):** `studio-team.jpg` and `dc-crew-members.jpg`.

## 5. WhatsApp Booking Mini-Form Logic
- Fields: `clientName` (text, required), `serviceType` (select: Live Streaming, Event Coverage & Video Ad, Wedding Photography, Portrait / Birthday Shoot, Graphics & Logo Branding), `eventDate` (date input), `location` (text, e.g., Techiman / Kumasi / Accra), `notes` (optional text).
- On submit, construct formatted message:
  `Hello DCREATIVE STUDIOS! My name is ${clientName}. I would like to book *${serviceType}* on *${eventDate}* (Location: ${location}). ${notes}`
- Encode with `encodeURIComponent()` and open `https://wa.me/233549098108?text=${encodedMessage}` in a new tab.