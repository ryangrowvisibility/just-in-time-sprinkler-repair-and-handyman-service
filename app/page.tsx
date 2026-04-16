import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import ClientTypesSection from "@/components/ClientTypesSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ProcessSection />
        <ServicesSection />
        <ClientTypesSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
