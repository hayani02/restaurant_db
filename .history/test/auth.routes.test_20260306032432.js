/// <reference types="vitest" />
import request from "supertest";
import express from "express";
import { describe, test, expect } from "vitest";
import authRoutes from "../routes/auth.routes.js"; // path حسب موقعك
import "../middleware/auth.middleware.js";
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth Routes", () => {
  test("login success", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com", // لازم يكون موجود بالقاعدة
      password: "123456",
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
