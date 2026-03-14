import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Login Component ", () => {
  it("Register a new user", () => {
    render();

    expect(screen.getByText("")).toBeInTheDocument();
  });
});
