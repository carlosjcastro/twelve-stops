import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { LanguageSwitch } from "@/features/language/LanguageSwitch";

test("offers Spanish to someone reading in English", () => {
  render(<LanguageSwitch current="en" label="Leer en español" />);

  const link = screen.getByRole("link", { name: "Leer en español" });

  expect(link).toHaveAttribute("href", "/es");
  expect(link).toHaveAttribute("lang", "es");
});

test("offers English to someone reading in Spanish", () => {
  render(<LanguageSwitch current="es" label="Read in English" />);

  expect(screen.getByRole("link", { name: "Read in English" })).toHaveAttribute(
    "href",
    "/en",
  );
});
