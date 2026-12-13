import { Link } from "wouter";
import { Brand } from "./Navigation";
import { address, company, email, phone, phoneHref, zalo } from "@/lib/business";

export function QuoteBanner() {
  return (
    <section className="quote-banner">
      <div className="shell quote-inner">
        <div><h2>Bạn cần nguồn cá bò fillet?</h2><p>Trao đổi với Thùy Lam về số lượng, quy cách và lịch giao hàng.</p></div>
        <Link className="site-button button-seafoam" href="/lien-he">Yêu cầu báo giá</Link>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>{company}</p></div>
          <div>
            <h2>Khám phá</h2>
            <Link href="/">Trang chủ</Link>
            <Link href="/san-pham">Sản phẩm</Link>
            <Link href="/dich-vu">Dịch vụ</Link>
            <Link href="/lien-he">Liên hệ</Link>
          </div>
          <div>
            <h2>Liên hệ</h2>
            <a href={phoneHref}>{phone}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={zalo} target="_blank" rel="noopener noreferrer">Chat qua Zalo</a>
            <p>{address}</p>
          </div>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} Thùy Lam</p>
      </div>
    </footer>
  );
}
