/// <reference types="vitest" />
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Register from "../frontend/src/Register.jsx";

describe("Register Component", () => {
  test("renders inputs and button", () => {
    render(<Register />);
    expect(screen.getByPlaceholderText(/username/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /register/i }),
    ).toBeInTheDocument();
  });
});
