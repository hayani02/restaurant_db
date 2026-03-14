import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, global } from "vitest";
import Landing from "./Landing";

describe("Landing Component", () => {
  it("renders landing page correctly", () => {
    // Mock لأي fetch محتمل
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ message: "Mocked fetch" }),
      }),
    );

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </MemoryRouter>,
    );

    // تحقق من العناوين
    expect(screen.getByText("أهلاً بكم في مطعم الحلبي")).toBeInTheDocument();
    expect(
      screen.getByText(/يسرّنا أن نقدم لكم مجموعة من أشهر أطباقنا الشهية/),
    ).toBeInTheDocument();

    // تحقق من ظهور الأقسام الأربعة
    expect(screen.getByText("أطباق رئيسية")).toBeInTheDocument();
    expect(screen.getByText("مقبلات")).toBeInTheDocument();
    expect(screen.getByText("مشروبات")).toBeInTheDocument();
    expect(screen.getByText("حلويات")).toBeInTheDocument();
  });
});
