import { describe, it, expect, vi, global } from "vitest";
import { render, screen } from "@testing-library/react";
import Menu from "./Menu";
describe("Menu Component ", () => {
  it("fetches and displays products", async () => {
    global.fetch = vi.fn(() => ({
      json: async () => [{ name: "Gefüllte Weinblätter" }, { name: "Wasser" }],
    }));
    render(<Menu />);
    expect(await screen.findByText("Gefüllte Weinblätter")).toBeInTheDocument;
    expect(await screen.findByText("Wasser")).toBeInTheDocument;
  });
});
