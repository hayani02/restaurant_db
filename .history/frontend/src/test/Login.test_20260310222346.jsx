import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Login Component ", () => {
  it("Register a new user", () => {
       global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ message: "Wrong Password and email" })
      })
    );
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "Hiba@gmail.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText("Login"));
    
    expect(await screen.findByText("Login failed")).toBeInTheDocument();
  });
});
