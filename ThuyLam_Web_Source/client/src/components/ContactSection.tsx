import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";
import { useState, type FormEvent } from "react";
import { MapPin, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { address, email, phone, phoneHref, zalo } from "@/lib/business";

import type { fillet } from "@shared/products";

const hostedPreview = import.meta.env.MODE === "site";
const emptyForm = { name: "", email: "", phone: "", message: "" };
const channels = [
  { icon: Phone, label: "Hotline", value: phone, href: phoneHref },
  { icon: MessageCircle, label: "Zalo", value: "Chat với Thùy Lam", href: zalo },
  { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  { icon: MapPin, label: "Địa chỉ", value: address },
];

export default function ContactSection({ product }: { product?: typeof fillet }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ message: string; error?: boolean }>();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const details = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };
    if (Object.values(details).some(value => !value)) {
      setStatus({ message: "Vui lòng điền đầy đủ thông tin.", error: true });
      return;
    }

    if (hostedPreview) {
      const productLine = product ? `Sản phẩm: ${product.name}\n` : "";
      const body = `${productLine}Họ tên: ${details.name}\nEmail: ${details.email}\nĐiện thoại: ${details.phone}\n\n${details.message}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Yêu cầu báo giá Thùy Lam")}&body=${encodeURIComponent(body)}`;
      setStatus({ message: "Nếu ứng dụng email đã mở, hãy kiểm tra bản nháp và bấm Gửi. Bạn cũng có thể liên hệ qua Zalo." });
      return;
    }

    setLoading(true);
    setStatus(undefined);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, product: product?.id }),
      });
      if (response.status === 503) {
        setStatus({ message: "Kênh gửi báo giá đang tạm ngưng. Bạn có thể gửi thông tin qua Zalo hoặc gọi hotline.", error: true });
        return;
      }
      if (!response.ok) throw new Error("Contact request failed");
      setForm(emptyForm);
      setStatus({ message: "Thùy Lam đã nhận được yêu cầu của bạn." });
    } catch {
      setStatus({ message: "Chưa gửi được yêu cầu. Vui lòng thử lại hoặc liên hệ qua Zalo.", error: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section-pad">
      <div className="shell contact-grid">
        <motion.form {...reveal(0, { x: -24 })} className="contact-panel scroll-reveal" onSubmit={handleSubmit} aria-labelledby="contact-title">
          <h2 id="contact-title">Yêu cầu báo giá</h2>
          {product && <p className="quote-product">Sản phẩm <strong>{product.name}</strong></p>}
          <div className="field-grid">
            <motion.label {...reveal(0.08, { y: 12 })}>Họ và tên<input name="name" autoComplete="name" maxLength={120} required
              value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></motion.label>
            <motion.label {...reveal(0.16, { y: 12 })}>Số điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={35} required
              value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} /></motion.label>
            <motion.label {...reveal(0.24, { y: 12 })} className="field-wide scroll-reveal">Email<input name="email" type="email" autoComplete="email" maxLength={254} required
              value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} /></motion.label>
            <motion.label {...reveal(0.32, { y: 12 })} className="field-wide scroll-reveal">Nội dung<textarea name="message" rows={5} maxLength={3000} required
              placeholder={product ? "Quy cách, số lượng và địa điểm giao hàng" : "Sản phẩm, quy cách, số lượng và địa điểm giao hàng"}
              value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} /></motion.label>
          </div>
          <button type="submit" className="site-button" disabled={loading}>
            <Send size={17} aria-hidden="true" />
            {loading ? "Đang gửi…" : hostedPreview ? "Mở bản nháp email" : "Gửi yêu cầu"}
          </button>
          {status && <p className={status.error ? "form-error" : "form-status"} role={status.error ? "alert" : "status"}>{status.message}</p>}
        </motion.form>
        <motion.aside {...reveal(0.12, { x: 24 })} className="contact-channels scroll-reveal" aria-labelledby="channels-title">
          <h2 id="channels-title">Liên hệ trực tiếp</h2>
          <ul>
            {channels.map((channel, index) => (
              <motion.li {...reveal(index * 0.09)} key={channel.label}>
                <span className="service-icon"><channel.icon size={20} aria-hidden="true" /></span>
                <div>
                  <strong>{channel.label}</strong>
                  {channel.href && channel.href === zalo ? (
                    <a href={channel.href} target="_blank" rel="noopener noreferrer">{channel.value}</a>
                  ) : channel.href ? (
                    <a href={channel.href}>{channel.value}</a>
                  ) : <p>{channel.value}</p>}
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
