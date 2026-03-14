import React from "react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Login from "../Pages/Login";
import { vi } from "vitest";
// ======================
// Mock localStorage
// ======================
globalThis.fetch = vi.fn();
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

// ======================
// Mock fetch
// ======================
globalThis.fetch = vi.fn();

describe("Login Page", () => {
  beforeEach(() => {
    fetch.mockClear();
    localStorage.clear();
  });

  test("renders login inputs and button", () => {
    render(<Login />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  test("user can type email and password", async () => {
    render(<Login />);
    const emailInput = screen.getByPlaceholderText("Email");
    const passwordInput = screen.getByPlaceholderText("Password");

    await userEvent.type(emailInput, "test@test.com");
    await userEvent.type(passwordInput, "123456");

    expect(emailInput.value).toBe("test@test.com");
    expect(passwordInput.value).toBe("123456");
  });

  test("successful login stores token", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        token: "fake-token",
        user: { role: "user" },
      }),
    });

    render(<Login />);
    await userEvent.type(screen.getByPlaceholderText("Email"), "test@test.com");
    await userEvent.type(screen.getByPlaceholderText("Password"), "123456");
    await userEvent.click(screen.getByText("Login"));

    expect(fetch).toHaveBeenCalled();
    expect(localStorage.getItem("token")).toBe("fake-token");
  });
});
