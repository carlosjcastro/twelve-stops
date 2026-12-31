import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const versions = [
  {
    locale: "en",
    title: "Twelve things I started in 2026",
    change: "Leer en español",
  },
  {
    locale: "es",
    title: "Doce cosas que empecé en 2026",
    change: "Read in English",
  },
];

for (const { locale, title, change } of versions) {
  test.describe(`in ${locale}`, () => {
    test("opens and explains itself", async ({ page }) => {
      await page.goto(`/${locale}`);

      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(page.getByRole("link", { name: change })).toBeVisible();
    });

    test("has no detectable accessibility problems", async ({ page }) => {
      await page.goto(`/${locale}`);

      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations).toEqual([]);
    });
  });
}
