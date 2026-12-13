import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { Fish, PackageCheck, Snowflake } from "lucide-react";
import { Link } from "wouter";
import fresh from "@assets/web/ca-bo-nguyen-lieu.webp";
import processing from "@assets/web/dong-goi.webp";
import finished from "@assets/web/ca-bo-thanh-pham.webp";

export const services = [
  {
    title: "Thu mua cá bò tươi",
    description: "Thu mua trực tiếp từ ngư dân tại Phước Tỉnh và các vùng biển miền Nam, ưu tiên nguyên liệu ngay khi cập bến.",
    image: fresh,
    alt: "Cá bò nguyên liệu",
    icon: Fish,
  },
  {
    title: "Chế biến thủy sản",
    description: "Sơ chế, làm sạch, cấp đông và đóng gói trong quy trình khép kín để giữ độ tươi của sản phẩm.",
    image: processing,
    alt: "Khu vực xử lý và đóng gói thủy sản",
    icon: PackageCheck,
  },
  {
    title: "Cung ứng cá bò fillet",
    description: "Cung cấp cá bò fillet cho doanh nghiệp hải sản, nhà hàng và đối tác xuất khẩu, giao bằng xe lạnh chuyên dụng.",
    image: finished,
    alt: "Cá bò thành phẩm được đưa lên xe",
    icon: Snowflake,
  },
];

export default function ServicesSection({ overview = false }: { overview?: boolean }) {
  return (
    <section className="section-pad services-section" aria-labelledby="services-title">
      <div className="shell">
        <motion.div {...reveal()} className="section-heading section-heading-split scroll-reveal">
          <div>
            {overview && <p className="eyebrow">DỊCH VỤ CỦA THÙY LAM</p>}
            <h2 id="services-title">Từ nguồn cá đến thành phẩm</h2>
          </div>
          {overview && <Link className="site-button button-outline" href="/dich-vu">Xem tất cả dịch vụ</Link>}
        </motion.div>
        <div className="service-grid">
          {services.map((item, index) => (
            <motion.article {...reveal(index * 0.12)} className="service-card scroll-reveal" key={item.title}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div className="service-copy">
                <span className="service-icon"><item.icon size={22} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
