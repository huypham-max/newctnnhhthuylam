import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { Anchor, Scissors, CookingPot, Package, TruckIcon } from "lucide-react";

const steps = [
  {
    icon: Anchor,
    title: "Thu mua nguyên liệu",
    description: "Chọn lọc cá bò tươi sống từ nguồn gốc uy tín, thu mua trực tiếp ngay sau khi cập bến.",
    testId: "step-purchase"
  },
  {
    icon: Scissors,
    title: "Sơ chế",
    description: "Làm sạch, loại bỏ nội tạng và sơ chế nguyên liệu theo tiêu chuẩn vệ sinh, giữ nguyên độ tươi ngon.",
    testId: "step-preparation"
  },
  {
    icon: CookingPot,
    title: "Chế biến",
    description: "Sử dụng công nghệ chế biến hiện đại, quy trình khép kín đảm bảo chất lượng sản phẩm.",
    testId: "step-processing"
  },
  {
    icon: Package,
    title: "Đóng gói",
    description: "Đóng gói sản phẩm cẩn thận theo tiêu chuẩn xuất khẩu, đảm bảo bao bì nguyên vẹn.",
    testId: "step-packaging"
  },
  {
    icon: TruckIcon,
    title: "Giao hàng",
    description: "Vận chuyển nhanh chóng với xe lạnh chuyên dụng, sản phẩm đến tay khách hàng đúng hạn.",
    testId: "step-delivery"
  }
];

export default function ProcessSection() {
  return (
    <section id="process" className="section-pad process-section" aria-labelledby="process-title">
      <div className="shell">
        <motion.div {...reveal()} className="section-heading scroll-reveal"><h2 id="process-title">Quy trình từ thu mua đến giao hàng</h2></motion.div>
        <ol className="process-grid">
          {steps.map((step, index) => (
            <motion.li {...reveal(index * 0.09)} key={step.title} data-testid={step.testId}>
              <span className="service-icon"><step.icon size={23} aria-hidden="true" /></span>
              <h3>{step.title}</h3><p>{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
