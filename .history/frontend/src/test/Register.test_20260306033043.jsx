/// <reference types="vitest" />
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import Register from "../Pages/Register.jsx"; // عدل path حسب موقعك

describe("Register Component", () => {
  test("renders inputs and button", () => {
    render(<Register />);
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /register/i }),
    ).toBeInTheDocument();
  });

  test("user can type in inputs", async () => {
    render(<Register />);
    const emailInput = screen.getByPlaceholderText(/email/i);
    const passwordInput = screen.getByPlaceholderText(/password/i);

    await userEvent.type(emailInput, "user@example.com");
    await userEvent.type(passwordInput, "123456");

    expect(emailInput.value).toBe("user@example.com");
    expect(passwordInput.value).toBe("123456");
  });
});
