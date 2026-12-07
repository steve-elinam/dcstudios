# Project Overview: DCREATIVE STUDIOS Portfolio

## 1. Brand Identity
- **Brand Name:** DCREATIVE STUDIOS (`@dcreative_studios`)
- **Location:** Techiman, Bono East Region, Ghana (available for nationwide travel)
- **Founder & Creative Director:** David Akariboga
- **Core Services:**
  1. **Live Streaming (Flagship Service):** Multi-camera live broadcasts for churches, funerals, weddings, conferences, and corporate events.
  2. **Videography & Event Coverage:** Event highlights, promotional video advertisements, and cinematic recaps.
  3. **Photography:** Birthdays, studio/outdoor portraits, traditional & white weddings, and corporate/social events.
  4. **Graphics Design & Logo Branding:** Event flyers, brand identities, and visual assets.

## 2. Contact & WhatsApp Booking Config
- **Primary WhatsApp Number:** `233549098108` (`+233 54 909 8108`)
- **Secondary Phone Line:** `+233 20 778 5085`
- **Instagram Handle:** `@dcreative_studios` (`https://www.instagram.com/dcreative_studios/`)
- **Booking Mechanism:** Zero-backend WhatsApp deep-link generator (`https://wa.me/233549098108?text=...`) powered by a quick booking mini-form (Client Name, Service Type, Event Date, Optional Notes).

## 3. Site Architecture (Multi-Page via React Router)
- **Route `/` (Home Page):**
  1. Sticky Glassmorphic Navbar (`logo.png`, Nav Links, Gold "Book Now" CTA)
  2. Hero Section (Headline, Value Proposition, Rotating/Scroll-Linked Cinema Camera Rig, Dual CTAs)
  3. Services Strip (4 Dark-and-Gold Cards with Live Streaming highlighted)
  4. Live Streaming & Production Showcase (Custom DC Studios Live Streaming Desk Graphic + YouTube Embedded Live Streams + Custom Dark-and-Gold Instagram Video Preview Cards)
  5. Sample Portfolio Preview (12 curated highlights + "View Full Portfolio" link to `/portfolio`)
  6. Interactive WhatsApp Mini-Form Booking Section
  7. Animated Footer (Rotating/Hover Camera Rig Graphic, Contact Details, Social Links)
- **Route `/portfolio` (Portfolio Gallery Page):**
  1. Full Dynamic Photo Portfolio Gallery (Cloudinary Tag-Based Tabs: `All Works`, `Live Streaming`, `Weddings`, `Funerals`, `Corporate Events`, `Cinematography`, `Photography` + Fullscreen Lightbox)
  2. Booking CTA Banner & Footer
- **Route `/about` (About Page):**
  1. Brand Story & Professionalism Statement (Techiman, Bono East roots & nationwide coverage)
  2. CEO Spotlight: David Akariboga (Founder & Creative Director) with gold-accented portrait frame
  3. Meet The Team Grid (5 core members: General, Daniel, Bright, Joan, Hayford) + Crew Ladder Showcase (`studio-team.jpg` & `dc-crew-members.jpg`)
  4. Booking CTA Banner & Footer