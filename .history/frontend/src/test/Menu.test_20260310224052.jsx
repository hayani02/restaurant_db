import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Menu from "./Menu";
describe("Menu Component ", () => {
  it("fetches and displays products", async () => {
    global.fetch = vi.fn(() => ({
      json: async () => [{ name: "Classic Burger" }, { name: "Pepsi" }],
    }));
    render(<Menu />);
    expect(await screen.findByText("Gefüllte Weinblläter")).toBeInTheDocument;
    expect(await screen.findByText("Pepsi")).toBeInTheDocument;
  });
});
