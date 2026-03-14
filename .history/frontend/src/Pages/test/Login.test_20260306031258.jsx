/// <reference types="vitest" />
import { describe, test, expect } from "vitest";
import request from "supertest";
import express from "express";
import authRoutes from "../routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth Routes", () => {
  test("login success for admin", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com", // مطابق لما كتبته
      password: "123456", // مطابق لكلمة المرور
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("login fail with wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "wrongpassword", // كلمة مرور خاطئة
    });
    expect(res.status).toBe(400); // حسب رد السيرفر عند فشل login
  });
});
