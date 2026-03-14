import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Login Component ", () => {
  it("Register a new user", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("")).toBeInTheDocument();
  });
});
