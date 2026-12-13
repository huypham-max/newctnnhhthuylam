import { motion } from "framer-motion";
import { Link } from "wouter";
import { reveal } from "@/lib/reveal";
import { fillet } from "@shared/products";
import productImage from "@assets/web/ca-bo-thanh-pham.webp";

const details = [
  { label: "Chế biến", value: "Cá bò đã sơ chế, cấp đông và đóng gói." },
  { label: "Bảo quản", value: "Giữ đông trong quá trình bảo quản và vận chuyển." },
  { label: "Quy cách và số lượng tối thiểu", value: "Thùy Lam xác nhận theo nhu cầu đơn hàng." },
];

export default function FilletProduct({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className="section-pad fillet-section" aria-labelledby="fillet-title">
      <div className="shell fillet-grid">
        <motion.figure {...reveal()} className="fillet-photo scroll-reveal">
          <img src={productImage} alt="Các túi cá bò thành phẩm được chuyển lên xe" loading={standalone ? "eager" : "lazy"} />
          <figcaption>Cá bò thành phẩm của Thùy Lam</figcaption>
        </motion.figure>
        <motion.div {...reveal(0.12)} className="section-heading fillet-heading scroll-reveal">
          <p className="eyebrow">SẢN PHẨM THÙY LAM</p>
          <Heading id="fillet-title">{fillet.name}</Heading>
          <p>Cung ứng cho nhà hàng, doanh nghiệp thủy sản và đối tác xuất khẩu.</p>
          <dl className="fillet-details">
            {details.map(item => (
              <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
            ))}
          </dl>
          <Link href={fillet.quotePath} className="site-button">Nhận báo giá cá bò fillet</Link>
        </motion.div>
      </div>
    </section>
  );
}
