import Navigation from "@/components/Navigation";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

import type { fillet } from "@shared/products";

export default function ContactPage({ product }: { product?: typeof fillet }) {
  return (
    <>
      <Navigation />
      <main>
        <div className="sub-hero"><div className="shell">
          <h1>Liên hệ Thùy Lam</h1>
          <p>Yêu cầu báo giá cá bò fillet hoặc trao đổi về hợp tác thu mua và phân phối.</p>
        </div></div>
        <ContactSection product={product} />
      </main>
      <Footer />
    </>
  );
}
