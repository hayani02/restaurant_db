import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Login from "./Login";
import Menu from "./Menu";
import { render, screen, fireEvent } from "@testing-library/react";

describe("Login Component ", () => {
  it("Register a new user", () => {
       global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ message: "Login failed" })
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
