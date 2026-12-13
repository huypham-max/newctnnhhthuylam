import Navigation from "@/components/Navigation";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductGallery from "@/components/ProductGallery";
import Footer, { QuoteBanner } from "@/components/Footer";

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <div className="sub-hero"><div className="shell">
          <h1>Dịch vụ thủy sản</h1>
          <p>Thu mua, chế biến và cung ứng cá bò từ Phước Tỉnh.</p>
        </div></div>
        <ServicesSection />
        <ProcessSection />
        <WhyChooseUs />
        <ProductGallery />
        <QuoteBanner />
      </main>
      <Footer />
    </>
  );
}
