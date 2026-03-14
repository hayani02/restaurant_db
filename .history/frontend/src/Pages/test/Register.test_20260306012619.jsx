import { render, screen } from "@testing-library/react";
import Register from "../frontend/src/Register";

test("renders register page", () => {
  render(<Register />);

  expect(screen.getByText(/register/i)).toBeInTheDocument();
});
