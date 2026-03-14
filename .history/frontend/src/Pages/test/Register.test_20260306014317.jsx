/// <reference types="vitest" />
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import Register from "../frontend/src/Register.jsx";

describe("Register Component", () => {
  test("renders register form", () => {
    render(<Register />);
    expect(screen.getByText(/register/i)).toBeInTheDocument();
  });

  test("allows typing", async () => {
    render(<Register />);
    const email = screen.getByPlaceholderText(/email/i);
    const password = screen.getByPlaceholderText(/password/i);

    await userEvent.type(email, "test@test.com");
    await userEvent.type(password, "123456");

    expect(email.value).toBe("test@test.com");
    expect(password.value).toBe("123456");
  });
});
