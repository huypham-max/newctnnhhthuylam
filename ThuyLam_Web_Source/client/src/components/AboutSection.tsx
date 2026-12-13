import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { Check } from "lucide-react";
import aboutImage from "@assets/web/so-che.webp";
import { company } from "@/lib/business";

const strengths = [
  "Thu mua trực tiếp từ ngư dân",
  "Chế biến theo quy trình khép kín",
  "Vận chuyển bằng xe lạnh chuyên dụng",
];

export default function AboutSection() {
  return (
    <section id="about" className="section-pad about-section" aria-labelledby="about-title">
      <div className="shell about-grid">
        <motion.div {...reveal(0, { x: -24 })} className="about-photo scroll-reveal">
          <img src={aboutImage} alt="Cá bò được phân loại và bảo quản trong khay đá" loading="lazy" />
        </motion.div>
        <motion.div {...reveal(0.08)} className="section-heading scroll-reveal">
          <p className="eyebrow">VỀ THÙY LAM</p>
          <h2 id="about-title">Giữ độ tươi qua từng công đoạn</h2>
          <p data-testid="text-about-description">{company} chuyên thu mua, chế biến và phân phối cá bò từ Phước Tỉnh. Chúng tôi hợp tác với ngư dân địa phương và kiểm soát chất lượng từ lúc tiếp nhận nguyên liệu đến khi giao hàng.</p>
          <ul className="about-points">
            {strengths.map((item, index) => <motion.li {...reveal(index * 0.08)} key={item}><Check size={18} aria-hidden="true" />{item}</motion.li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
