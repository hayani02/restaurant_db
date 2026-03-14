/// <reference types="vitest" />
import { describe, test, expect } from "vitest";
import request from "supertest";
import express from "express";
import authRoutes from "../routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth Routes", () => {
  test("login success", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com", // ضع هنا إيميل موجود بالDB
      password: "123456", // ضع كلمة المرور الصحيحة
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("login fail", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "wrongpassword",
    });
    expect(res.status).toBe(400);
  });
});
