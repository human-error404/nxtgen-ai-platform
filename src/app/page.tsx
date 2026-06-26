import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/ui/Loader";
import HeroSection from "@/components/hero/HeroSection";
import StatsBar from "@/components/stats/StatsBar";
import TestimonialStrip from "@/components/stats/TestimonialStrip";
import VideoSection from "@/components/video/VideoSection";
import FeaturesSection from "@/components/features/FeaturesSection";
import PricingSection from "@/components/pricing/PricingSection";
import FAQSection from "@/components/faq/FAQSection";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <TestimonialStrip />
        <VideoSection />
        <FeaturesSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
