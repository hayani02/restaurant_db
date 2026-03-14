/// <reference types="vitest" />
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import Register from "../Register.jsx";

describe("Register Component", () => {
  test("renders inputs and button", () => {
    render(<Register />);

    // العنوان
    expect(screen.getByText(/register/i)).toBeInTheDocument();

    // الحقول
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();

    // الزر
    expect(
      screen.getByRole("button", { name: /register/i }),
    ).toBeInTheDocument();
  });

  test("user can type in inputs", async () => {
    render(<Register />);

    const nameInput = screen.getByPlaceholderText(/name/i);
    const emailInput = screen.getByPlaceholderText(/email/i);
    const passwordInput = screen.getByPlaceholderText(/password/i);

    await userEvent.type(nameInput, "Hiba");
    await userEvent.type(emailInput, "hiba@test.com");
    await userEvent.type(passwordInput, "123456");

    expect(nameInput.value).toBe("Hiba");
    expect(emailInput.value).toBe("hiba@test.com");
    expect(passwordInput.value).toBe("123456");
  });
});
