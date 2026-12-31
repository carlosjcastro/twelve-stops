import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("opens and explains itself", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Twelve Stops");
});

test("has no detectable accessibility problems", async ({ page }) => {
  await page.goto("/");

  const { violations } = await new AxeBuilder({ page }).analyze();

  expect(violations).toEqual([]);
});
