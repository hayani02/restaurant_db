/// <reference types="vitest" />
import request from "supertest";
import { describe, test, expect } from "vitest";
import app from "../../backend/index.js";

describe("Auth Routes", () => {
  test("POST /api/auth/login responds", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@test.com", password: "123456" });

    expect(res.statusCode).toBeDefined();
  });
});
