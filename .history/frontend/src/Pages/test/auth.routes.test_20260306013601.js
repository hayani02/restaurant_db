import { describe, test, expect, vi } from "vitest";
import { protect } from "../backend/middleware/Auth.middleware.js";
import jwt from "jsonwebtoken";

// Mock dotenv JWT_SECRET
process.env.JWT_SECRET = "testsecret";

describe("Auth Middleware", () => {
  test("should return 401 if no token is provided", () => {
    const req = { header: vi.fn().mockReturnValue(null) }; // x-auth-token غير موجود
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: "No token, authorization denied",
    });
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 401 if token is invalid", () => {
    const req = { header: vi.fn().mockReturnValue("invalidtoken") };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: "Token is not valid" });
    expect(next).not.toHaveBeenCalled();
  });

  test("should call next() if token is valid", () => {
    const payload = { id: "123", role: "user" };
    const token = jwt.sign(payload, process.env.JWT_SECRET);

    const req = { header: vi.fn().mockReturnValue(token) };
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    const next = vi.fn();

    protect(req, res, next);

    expect(req.user).toEqual(payload);
    expect(next).toHaveBeenCalled();
  });
});
