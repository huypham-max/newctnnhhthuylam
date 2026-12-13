import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ocean from "@assets/web/song-bien.webp";
import logo from "@assets/thuylam-mark.webp";
import Waves from "./Waves";

export default function HeroSection() {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const photoOffset = useTransform(scrollY, [0, 500], [0, 92]);

  return (
    <section className="ocean-hero" aria-labelledby="hero-title">
      <motion.img className="hero-photo" src={ocean} alt="" fetchPriority="high"
        style={{ y: reducedMotion ? 0 : photoOffset }} />
      <Waves className="hero-waves" />
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <p className="eyebrow hero-eyebrow hero-entry">THỦY SẢN PHƯỚC TỈNH</p>
        <h1 id="hero-title" className="hero-entry">Cá bò fillet<br /> <em>từ biển Việt.</em></h1>
        <p className="hero-description hero-entry">Thùy Lam thu mua, chế biến và cung ứng cá bò cho doanh nghiệp thủy sản, nhà hàng và đối tác xuất khẩu.</p>
        <div className="button-row hero-entry">
          <Link className="site-button button-seafoam" href="/lien-he" data-testid="button-contact">Yêu cầu báo giá</Link>
          <Link className="site-button button-outline-light" href="/dich-vu" data-testid="button-services">Khám phá dịch vụ</Link>
        </div>
        <div className="hero-seal hero-entry" aria-hidden="true"><img src={logo} alt="" width="124" height="124" /></div>
      </div>
      <button type="button" className="hero-scroll" aria-label="Cuộn đến thông tin Thùy Lam"
        onClick={() => document.getElementById("home-statistics")?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" })}>
        <span aria-hidden="true" />
      </button>
    </section>
  );
}
