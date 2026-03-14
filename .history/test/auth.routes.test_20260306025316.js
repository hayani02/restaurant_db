/// <reference types="vitest" />
import { describe, test, expect } from "vitest";
import request from "supertest";
import express from "express";
import authRoutes from "../routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth Routes", () => {
  // اختبار تسجيل الدخول الناجح (Admin أو User موجود في DB)
  test("login success", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com", // ضع هنا الإيميل الموجود في DB
      password: "123456", // ضع هنا الباسوورد الصحيح
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  // اختبار تسجيل الدخول الفاشل (إيميل أو باسوورد خاطئ)
  test("login fail", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "wrong@example.com", // إيميل غير موجود
      password: "wrong", // باسوورد خاطئ
    });
    expect(res.status).toBe(400); // أو 401 حسب ما يرجع السيرفر عند فشل الدخول
  });
});
