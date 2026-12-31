import { expect, test } from "vitest";
import { detectLocale } from "@/features/language/detectLocale";

test.each([
  ["es-AR,es;q=0.9,en;q=0.8", "es"],
  ["en-US,en;q=0.9,es;q=0.8", "en"],
  ["en;q=0.4,es;q=0.9", "es"],
  ["fr-FR,fr;q=0.9,es;q=0.5", "es"],
  ["ES", "es"],
])("reads %s as %s", (header, expected) => {
  expect(detectLocale(header)).toBe(expected);
});

test.each([null, "", "fr-FR,de;q=0.8", "*", ";;;q=,,", "es;q=0"])(
  "falls back to English when it gets %s",
  (header) => {
    expect(detectLocale(header)).toBe("en");
  },
);
