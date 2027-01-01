import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { expect, test, vi } from "vitest";
import { LanguageSwitch } from "@/features/language/LanguageSwitch";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

test("offers Spanish to someone reading in English", () => {
  vi.mocked(usePathname).mockReturnValue("/en");

  render(<LanguageSwitch current="en" label="Leer en español" />);

  const link = screen.getByRole("link", { name: "Leer en español" });

  expect(link).toHaveAttribute("href", "/es");
  expect(link).toHaveAttribute("lang", "es");
});

test("stays on the same page when the language changes", () => {
  vi.mocked(usePathname).mockReturnValue("/es/workshop");

  render(<LanguageSwitch current="es" label="Read in English" />);

  expect(screen.getByRole("link", { name: "Read in English" })).toHaveAttribute(
    "href",
    "/en/workshop",
  );
});
