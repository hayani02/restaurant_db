import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Register from "./Register";
describe("Register Component ", () => {
  it("Register a new user", async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            message: "The account has been successfully created!",
          }),
      }),
    );

    render(
      <MemoryRouter initialEntries={["/Register"]}>
        <Routes>
          <Route path="/register" element={<Register />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("First"), {
      target: { value: "Mohammad" },
    });
    fireEvent.change(screen.getByPlaceholderText("Last"), {
      target: { value: "Nakrash" },
    });
    fireEvent.change(screen.getByPlaceholderText("email@example.com"), {
      target: { value: "Mohammad@gmail.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("********"), {
      target: { value: "123456" },
    });

    fireEvent.click(screen.getByText("Register"));

    expect(
      await screen.findByText("The account has been successfully created!"),
    ).toBeInTheDocument();
  });
});
