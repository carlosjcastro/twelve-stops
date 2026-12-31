import { expect, test } from "@playwright/test";

test.describe("someone who reads in Spanish", () => {
  test.use({ locale: "es-AR" });

  test("lands on the Spanish version", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL("/es");
  });

  test("can change to English and back", async ({ page }) => {
    await page.goto("/es");
    await page.getByRole("link", { name: "Read in English" }).click();

    await expect(page).toHaveURL("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.getByRole("link", { name: "Leer en español" }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

test.describe("someone who reads in another language", () => {
  test.use({ locale: "fr-FR" });

  test("lands on the English version", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL("/en");
  });
});

test("answers in the right language when a page doesn't exist", async ({ page }) => {
  const response = await page.goto("/es/algo/que/no/esta");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Esta parada no existe",
  );

  await page.getByRole("link", { name: "Volver al camino" }).click();

  await expect(page).toHaveURL("/es");
});

test("lets keyboard users skip the header", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");

  const skip = page.getByRole("link", { name: "Skip to the content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});
