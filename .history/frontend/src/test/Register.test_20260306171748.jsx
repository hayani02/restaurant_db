import React from "react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Register from "../Pages/Register";
import { apiRequest } from "../api";

// ======================
// Mock apiRequest
// ======================
vi.mock("../api", () => ({
  apiRequest: vi.fn(),
}));
// ======================
// Mock localStorage
// ======================
class LocalStorageMock {
  constructor() {
    this.store = {};
  }
  clear() {
    this.store = {};
  }
  getItem(key) {
    return this.store[key] || null;
  }
  setItem(key, value) {
    this.store[key] = value;
  }
  removeItem(key) {
    delete this.store[key];
  }
}
globalThis.localStorage = new LocalStorageMock();
describe("Register Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders register form", () => {
    render(<Register />);
    expect(screen.getByPlaceholderText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  test("user can type in inputs", async () => {
    render(<Register />);
    const name = screen.getByPlaceholderText("Name");
    const email = screen.getByPlaceholderText("Email");
    const password = screen.getByPlaceholderText("Password");

    await userEvent.type(name, "John");
    await userEvent.type(email, "john@test.com");
    await userEvent.type(password, "123456");

    expect(name.value).toBe("John");
    expect(email.value).toBe("john@test.com");
    expect(password.value).toBe("123456");
  });

  test("successful register calls API", async () => {
    apiRequest.mockResolvedValueOnce({ message: "success" });

    render(<Register />);
    await userEvent.type(screen.getByPlaceholderText("Name"), "John");
    await userEvent.type(screen.getByPlaceholderText("Email"), "john@test.com");
    await userEvent.type(screen.getByPlaceholderText("Password"), "123456");
    await userEvent.click(screen.getByText("Register"));

    expect(apiRequest).toHaveBeenCalled();
  });
});
