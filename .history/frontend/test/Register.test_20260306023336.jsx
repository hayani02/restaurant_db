// test/Register.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";
import Register from "../frontend/src/Register.jsx";

describe("Register Component", () => {
  test("renders username, email and password inputs", () => {
    render(<Register />);
    expect(screen.getByPlaceholderText(/username/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
  });

  test("renders register button", () => {
    render(<Register />);
    expect(
      screen.getByRole("button", { name: /register/i }),
    ).toBeInTheDocument();
  });
});
