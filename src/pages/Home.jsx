import HeroSection from '../components/HeroSection';
import ServicesStrip from '../components/ServicesStrip';
import LiveStreamShowcase from '../components/LiveStreamShowcase';
import PortfolioGallery from '../components/PortfolioGallery';
import StudioIntro from '../components/StudioIntro';
import WhatsAppBookingSection from '../components/WhatsAppBookingSection';

/**
 * Home route (`/`) rendering all editorial production sections in rhythm.
 */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesStrip />
      <LiveStreamShowcase />
      <PortfolioGallery />
      <StudioIntro />
      <WhatsAppBookingSection />
    </div>
  );
}
