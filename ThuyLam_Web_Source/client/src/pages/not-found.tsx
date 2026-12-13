import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="section-pad shell section-heading">
        <h1>Không tìm thấy trang</h1>
        <p>Đường dẫn này có thể đã thay đổi.</p>
        <Link href="/" className="site-button">Về trang chủ</Link>
      </main>
      <Footer />
    </>
  );
}
