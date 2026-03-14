/// <reference types="vitest" />
import { describe, test, expect, vi } from "vitest";
import { protect } from "../middleware/auth.middleware.js"; // path حسب موقعك
import jwt from "jsonwebtoken";
import "../routes/auth.routes.js";
describe("Auth Middleware", () => {
  test("no token returns 401", () => {
    const req = { header: vi.fn(() => null) };
    const res = { status: vi.fn(() => res), json: vi.fn() };
    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
  });

  test("valid token calls next", () => {
    vi.spyOn(jwt, "verify").mockReturnValue({ id: "123" });
    const req = { header: vi.fn(() => "token") };
    const res = { status: vi.fn(() => res), json: vi.fn() };
    const next = vi.fn();

    protect(req, res, next);

    expect(next).toHaveBeenCalled();
    jwt.verify.mockRestore();
  });
});
