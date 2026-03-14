import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Landing from "./Landing";

describe("Landing Component", () => {
  it("renders welcome messages and dish sections", () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("أهلاً بكم في مطعم الحلبي")).toBeInTheDocument();
    expect(
      screen.getByText(
        "يسرّنا أن نقدم لكم مجموعة من أشهر أطباقنا الشهية، المُحضّرة بأفضل المكونات وبنكهات مميزة ترضي جميع الأذواق. 🍽",
      ),
    ).toBeInTheDocument();

    expect(screen.getByText("أطباق رئيسية")).toBeInTheDocument();
    expect(screen.getByText("مقبلات")).toBeInTheDocument();
    expect(screen.getByText("مشروبات")).toBeInTheDocument();
    expect(screen.getByText("حلويات")).toBeInTheDocument();
  });
});
