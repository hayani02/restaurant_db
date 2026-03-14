/// <reference types="vitest" />
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import Login from "../Pages/Login.jsx";

describe("Login Component", () => {
  test("renders inputs and button", () => {
    render(<Login />);

    // تحقق من وجود العنوان
    expect(screen.getByText(/login/i)).toBeInTheDocument();

    // تحقق من الحقول
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();

    // تحقق من الزر
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  test("user can type in inputs", async () => {
    render(<Login />);

    const emailInput = screen.getByPlaceholderText(/email/i);
    const passwordInput = screen.getByPlaceholderText(/password/i);

    await userEvent.type(emailInput, "admin@example.com");
    await userEvent.type(passwordInput, "123456");

    expect(emailInput.value).toBe("admin@example.com");
    expect(passwordInput.value).toBe("123456");
  });
});
