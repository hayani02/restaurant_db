import React from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Login from "../Pages/Login";

// ==========================
// Mock localStorage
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

// ==========================
// Mock fetch
// ==========================
globalThis.fetch = vi.fn();

describe("Login Component", () => {
  beforeEach(() => {
    fetch.mockClear();
    localStorage.clear();
  });

  it("shows error message when login fails", async () => {
    // محاكاة رد السيرفر لفشل login
    fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: "Wrong Password and email" }),
    });

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "admin@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(screen.getByText("Wrong Password and email")).toBeInTheDocument();
    });
  });

  it("stores token and redirects user to /menu", async () => {
    // محاكاة رد السيرفر للنجاح مع role=user
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        token: "fake-token",
        user: { role: "user" },
      }),
    });

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/menu" element={<div>Menu Page</div>} />
          <Route path="/admin" element={<div>Admin Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "admin@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(localStorage.getItem("token")).toBe("fake-token");
      expect(screen.getByText("Menu Page")).toBeInTheDocument();
    });
  });

  it("stores token and redirects admin to /admin", async () => {
    // محاكاة رد السيرفر للنجاح مع role=admin
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        token: "admin-token",
        user: { role: "admin" },
      }),
    });

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/menu" element={<div>Menu Page</div>} />
          <Route path="/admin" element={<div>Admin Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "admin@test.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "admin123" },
    });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(localStorage.getItem("token")).toBe("admin-token");
      expect(screen.getByText("Admin Page")).toBeInTheDocument();
    });
  });
});
