import { describe, test, expect, vi } from "vitest";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/auth.middleware.js";

describe("Auth Middleware - protect", () => {
  test("should return 401 if no token provided", () => {
    const req = {
      header: vi.fn().mockReturnValue(null),
    };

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
  });

  test("should return 401 if token invalid", () => {
    const req = {
      header: vi.fn().mockReturnValue("invalidtoken"),
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    const next = vi.fn();

    vi.spyOn(jwt, "verify").mockImplementation(() => {
      throw new Error("Invalid token");
    });

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: "Token is not valid",
    });
  });

  test("should call next if token valid", () => {
    const fakeUser = { id: 1 };

    const req = {
      header: vi.fn().mockReturnValue("validtoken"),
    };

    const res = {};

    const next = vi.fn();

    vi.spyOn(jwt, "verify").mockReturnValue(fakeUser);

    protect(req, res, next);

    expect(req.user).toEqual(fakeUser);
    expect(next).toHaveBeenCalled();
  });
});
