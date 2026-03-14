/// <reference types="vitest" />
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import Login from "../frontend/src/Login.jsx";

describe("Login Component", () => {
  test("renders login form", () => {
    render(<Login />);
    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });

  test("allows typing", async () => {
    render(<Login />);
    const email = screen.getByPlaceholderText(/email/i);
    const password = screen.getByPlaceholderText(/password/i);

    await userEvent.type(email, "test@test.com");
    await userEvent.type(password, "123456");

    expect(email.value).toBe("test@test.com");
    expect(password.value).toBe("123456");
  });

  test("calls fetch on login click", async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ token: "fake", user: { role: "admin" } }),
      }),
    );

    render(<Login />);
    await userEvent.type(
      screen.getByPlaceholderText(/email/i),
      "test@test.com",
    );
    await userEvent.type(screen.getByPlaceholderText(/password/i), "123456");
    await userEvent.click(screen.getByText(/login/i));

    expect(fetch).toHaveBeenCalled();
  });
});
