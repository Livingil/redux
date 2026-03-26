import { render, screen } from "@testing-library/react";
import { MainApp } from "./MainApp";

test("renders contacts app title", () => {
  render(<MainApp />);
  const linkElement = screen.getByText(/книга контактов/i);
  expect(linkElement).toBeInTheDocument();
});
