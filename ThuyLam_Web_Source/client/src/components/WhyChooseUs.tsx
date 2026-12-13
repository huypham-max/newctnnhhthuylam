import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { Shield, Clock, TrendingUp, Handshake, Award, Globe } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Chất lượng đảm bảo",
    description: "Kiểm tra chất lượng nghiêm ngặt từng khâu, từ nguyên liệu đến thành phẩm.",
  },
  {
    icon: Clock,
    title: "Giao hàng nhanh chóng",
    description: "Xe lạnh chuyên dụng giúp giữ nhiệt độ phù hợp trong quá trình giao hàng.",
  },
  {
    icon: TrendingUp,
    title: "Giá cả cạnh tranh",
    description: "Thu mua trực tiếp từ ngư dân với quy trình thanh toán minh bạch.",
  },
  {
    icon: Handshake,
    title: "Đối tác tin cậy",
    description: "Hơn 15 năm kinh nghiệm, đồng hành cùng hơn 50 khách hàng lớn nhỏ.",
  },
  {
    icon: Award,
    title: "Đạt chuẩn chất lượng",
    description: "Sản phẩm chất lượng cho từng đơn hàng.",
  },
  {
    icon: Globe,
    title: "Nguồn gốc rõ ràng",
    description: "Nguyên liệu thu mua từ ngư dân tại Phước Tỉnh và các vùng biển miền Nam.",
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad" aria-labelledby="strengths-title">
      <div className="shell">
        <motion.div {...reveal()} className="section-heading scroll-reveal"><h2 id="strengths-title">Vì sao chọn Thùy Lam?</h2></motion.div>
        <ul className="strengths-grid">
          {reasons.map((reason, index) => (
            <motion.li {...reveal(index * 0.09)} key={reason.title}><reason.icon size={23} aria-hidden="true" />
              <div><h3>{reason.title}</h3><p>{reason.description}</p></div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
