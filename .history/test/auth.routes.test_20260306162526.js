import { describe, test, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import authRouter from "../routes/auth.routes.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

vi.mock("../db.js", () => ({
  pool: { query: vi.fn() },
}));

vi.mock("bcryptjs");
vi.mock("jsonwebtoken");

const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);

describe("Auth Routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("POST /api/auth/register - success", async () => {
    pool.query.mockResolvedValueOnce({ rows: [] }); // email not exists
    pool.query.mockResolvedValueOnce({}); // insert
    bcrypt.hash.mockResolvedValue("hashedpassword");

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "John",
        email: "john@test.com",
        password: "123456",
        role: "user",
      });

    expect(res.status).toBe(201);
    expect(res.body.message).toBe("Registration successful");
  });

  test("POST /api/auth/register - email exists", async () => {
    pool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] });

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "John",
        email: "john@test.com",
        password: "123456",
        role: "user",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Email already exists");
  });

  test("POST /api/auth/login - success", async () => {
    const fakeUser = {
      id: 1,
      email: "john@test.com",
      password: "hashed",
      role: "user",
    };
    pool.query.mockResolvedValueOnce({ rows: [fakeUser] });
    bcrypt.compare.mockResolvedValue(true);
    jwt.sign.mockReturnValue("faketoken");

    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "john@test.com", password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body.token).toBe("faketoken");
    expect(res.body.user.email).toBe("john@test.com");
  });

  test("POST /api/auth/login - user not found", async () => {
    pool.query.mockResolvedValueOnce({ rows: [] });

    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "noone@test.com", password: "123456" });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("User not found");
  });

  test("POST /api/auth/login - wrong password", async () => {
    const fakeUser = {
      id: 1,
      email: "john@test.com",
      password: "hashed",
      role: "user",
    };
    pool.query.mockResolvedValueOnce({ rows: [fakeUser] });
    bcrypt.compare.mockResolvedValue(false);

    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "john@test.com", password: "wrongpass" });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Wrong password");
  });

  test("GET /api/auth/dashboard/user", async () => {
    const res = await request(app).get("/api/auth/dashboard/user");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Welcome to user Dashboard");
  });

  test("GET /api/auth/dashboard/admin", async () => {
    const res = await request(app).get("/api/auth/dashboard/admin");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Welcome to admin Dashboard");
  });
});
