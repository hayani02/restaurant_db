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
    fireEvent.change(screen.getByPlaceholderText("email@example.com"), {
      target: { value: "Mohammad@gmail.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("********"), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText("Login"));
    
    expect(await screen.findByText("Wrong Password and email")).toBeInTheDocument();
  });
});
