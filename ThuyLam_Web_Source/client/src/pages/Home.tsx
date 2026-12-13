import FilletProduct from "@/components/FilletProduct";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Statistics from "@/components/Statistics";
import ServicesSection from "@/components/ServicesSection";
import ProductGallery from "@/components/ProductGallery";
import Testimonials from "@/components/Testimonials";
import Footer, { QuoteBanner } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <Statistics />
        <FilletProduct />
        <ServicesSection overview />
        <AboutSection />
        <ProductGallery />
        <Testimonials />
        <QuoteBanner />
      </main>
      <Footer />
    </>
  );
}
