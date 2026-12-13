import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import image1 from "@assets/web/ca-bo-nguyen-lieu.webp";
import image2 from "@assets/web/so-che.webp";
import image3 from "@assets/web/dong-goi.webp";
import image4 from "@assets/web/ca-bo-thanh-pham.webp";
import image5 from "@assets/web/van-chuyen.webp";

const galleryItems = [
  {
    image: image1,
    title: "Cá bò nguyên liệu",
    description: "Nguồn cá bò tươi được cấp đông ngay sau khi đánh bắt",
  },
  {
    image: image2,
    title: "Sơ chế cá bò",
    description: "Cá được phân loại và bảo quản bằng đá lạnh để giữ độ tươi",
  },
  {
    image: image3,
    title: "Đóng thùng thành phẩm",
    description: "Quy trình đóng thùng cẩn thận, đảm bảo chất lượng",
  },
  {
    image: image4,
    title: "Cá bò thành phẩm",
    description: "Cá bò đã được làm sạch, cấp đông và đóng gói chất lượng",
  },
  {
    image: image5,
    title: "Vận chuyển đông lạnh",
    description: "Xe lạnh chuyên dụng đảm bảo sản phẩm luôn được bảo quản tốt",
  },
];

export default function ProductGallery() {
  return (
    <section className="section-pad gallery-section" aria-labelledby="gallery-title">
      <div className="shell">
        <motion.div {...reveal()} className="section-heading scroll-reveal">
          <p className="eyebrow">HÌNH ẢNH HOẠT ĐỘNG</p>
          <h2 id="gallery-title">Bên trong quy trình của Thùy Lam</h2>
        </motion.div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <Dialog key={item.title}>
              <DialogTrigger asChild>
                <motion.button {...reveal(index * 0.08)} type="button" className="gallery-tile scroll-reveal">
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="gallery-caption">
                    <span><strong>{item.title}</strong><small aria-hidden="true">{item.description}</small></span>
                    <Expand size={17} aria-hidden="true" />
                  </span>
                </motion.button>
              </DialogTrigger>
              <DialogContent className="gallery-dialog">
                <DialogTitle>{item.title}</DialogTitle>
                <img src={item.image} alt={item.title} />
                <DialogDescription>{item.description}</DialogDescription>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
