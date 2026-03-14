import React from "react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Register from "../Pages/Register";
import { apiRequest } from "../api";

// ==========================
// Mock apiRequest
// ==========================
vi.mock("../api", () => ({
  apiRequest: vi.fn(),
}));

// ==========================
// Mock localStorage (لو حبيت تستخدمه لاحقاً)
// ==========================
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
    vi.clearAllMocks(); // تنظيف apiRequest
    localStorage.clear();
  });

  it("renders register form", () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>,
    );

    expect(screen.getByPlaceholderText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  it("user can type in inputs", async () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>,
    );

    const nameInput = screen.getByPlaceholderText("Name");
    const emailInput = screen.getByPlaceholderText("Email");
    const passwordInput = screen.getByPlaceholderText("Password");

    fireEvent.change(nameInput, { target: { value: "John" } });
    fireEvent.change(emailInput, { target: { value: "john@test.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });

    expect(nameInput.value).toBe("John");
    expect(emailInput.value).toBe("john@test.com");
    expect(passwordInput.value).toBe("123456");
  });

  it("successful register calls API and redirects to /login", async () => {
    apiRequest.mockResolvedValueOnce({ message: "Registered successfully" });

    // محاكاة window.location.href
    delete window.location;
    window.location = { href: "" };

    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<Register />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("Name"), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "john@test.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText("Register"));

    await waitFor(() => {
      expect(apiRequest).toHaveBeenCalledWith({
        endpoint: "/auth/register",
        method: "POST",
        body: {
          name: "John",
          email: "john@test.com",
          password: "123456",
          role: "user",
        },
      });
      expect(window.location.href).toBe("/login");
    });
  });
});
