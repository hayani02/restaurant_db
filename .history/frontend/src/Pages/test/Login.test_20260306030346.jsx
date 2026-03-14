/// <reference types="vitest" />
import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Login from "../Login.jsx"; // ضع المسار الصحيح من test إلى Login.jsx

describe("Login Component", () => {
  test("renders inputs and button", () => {
    render(<Login />);
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });
});
