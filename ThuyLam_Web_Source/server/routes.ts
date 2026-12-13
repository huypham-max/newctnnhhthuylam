import type { Express } from "express";
import { createServer, type Server } from "http";
import nodemailer from "nodemailer";
import { z } from "zod";
import { fillet } from "../shared/products";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(1).max(35),
  message: z.string().trim().min(1).max(3000),
  product: z.literal(fillet.id).optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASSWORD?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const transporter = emailUser && emailPass && adminEmail
    ? nodemailer.createTransport({ service: "gmail", auth: { user: emailUser, pass: emailPass } })
    : undefined;

  app.post("/api/contact", async (req, res) => {
    const result = contactSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Thông tin liên hệ chưa hợp lệ." });
    }

    if (!transporter || !adminEmail || !emailUser) {
      return res.status(503).json({ message: "Kênh gửi báo giá đang tạm ngưng." });
    }

    const { name, email, phone, message, product } = result.data;
    const lines = [`Họ và tên: ${name}`, `Email: ${email}`, `Điện thoại: ${phone}`];
    if (product) lines.push(`Sản phẩm: ${fillet.name}`);
    lines.push("", message);

    try {
      await transporter.sendMail({
        from: emailUser,
        to: adminEmail,
        replyTo: email,
        subject: "Yêu cầu báo giá từ website Thùy Lam",
        text: lines.join("\n"),
      });
    } catch {
      return res.status(502).json({ message: "Chưa chuyển được yêu cầu đến Thùy Lam." });
    }

    try {
      await transporter.sendMail({
        from: emailUser,
        to: email,
        subject: "Thùy Lam đã nhận yêu cầu của bạn",
        text: `Xin chào ${name},\n\nThùy Lam đã nhận được yêu cầu và sẽ liên hệ lại với bạn.\n\nĐội ngũ Thùy Lam`,
      });
    } catch {
      console.warn("Không gửi được thư xác nhận cho một yêu cầu đã chuyển đến Thùy Lam.");
    }

    return res.json({ success: true });
  });

  return createServer(app);
}
