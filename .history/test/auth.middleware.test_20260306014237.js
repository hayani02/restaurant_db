/// <reference types="vitest" />
import { describe, test, expect, vi } from "vitest";
import { protect } from "../backend/middleware/Auth.middleware.js";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "testsecret";

describe("Auth Middleware", () => {
  test("401 if no token", () => {
    const req = { header: vi.fn().mockReturnValue(null) };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
  });

  test("401 if token invalid", () => {
    const req = { header: vi.fn().mockReturnValue("badtoken") };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
  });

  test("calls next if token valid", () => {
    const payload = { id: "123" };
    const token = jwt.sign(payload, process.env.JWT_SECRET);

    const req = { header: vi.fn().mockReturnValue(token) };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    protect(req, res, next);

    expect(req.user).toEqual(payload);
    expect(next).toHaveBeenCalled();
  });
});
