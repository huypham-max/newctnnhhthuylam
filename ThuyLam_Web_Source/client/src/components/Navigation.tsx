import { useState } from "react";
import { Link, useLocation } from "wouter";
import { MapPin, Menu, Phone, X } from "lucide-react";
import logo from "@assets/thuylam-mark.webp";
import { phone, phoneHref } from "@/lib/business";

const links = [
  { path: "/", label: "Trang chủ", id: "home" },
  { path: "/dich-vu", label: "Dịch vụ", id: "services" },
  { path: "/lien-he", label: "Liên hệ", id: "contact" },
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Thùy Lam – Trang chủ">
      <img src={logo} alt="" width="54" height="54" />
      <span><strong>THÙY LAM</strong><small>CHẾ BIẾN THỦY SẢN</small></span>
    </Link>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    }}>
      <div className="utility-bar">
        <div className="shell utility-inner">
          <span><MapPin size={15} aria-hidden="true" /> Phước Tỉnh · Việt Nam</span>
          <a href={phoneHref}><Phone size={14} aria-hidden="true" /> {phone}</a>
        </div>
      </div>
      <nav className="shell nav-inner" aria-label="Điều hướng chính">
        <Brand />
        <button id="mobile-menu-toggle" className="menu-toggle" type="button" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="primary-menu" aria-label={open ? "Đóng menu" : "Mở menu"}
          data-testid="button-menu-toggle">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="primary-menu" className={open ? "nav-links is-open" : "nav-links"}>
          {links.map(link => (
            <Link key={link.path} href={link.path} onClick={() => setOpen(false)}
              aria-current={location === link.path ? "page" : undefined} data-testid={`link-${link.id}`}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/lien-he" className="site-button nav-quote">Yêu cầu báo giá</Link>
      </nav>
    </header>
  );
}
