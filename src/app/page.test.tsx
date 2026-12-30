import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import HomePage from "@/app/page";

test("tells visitors what the page is about", () => {
  render(<HomePage />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Twelve Stops");
  expect(screen.getByText(/twelve things I started in 2026/i)).toBeVisible();
});
