import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const versions = [
  { locale: "en", toy: /teal robot/, other: "/es/workshop", change: "Leer en español" },
  { locale: "es", toy: /robot verde/, other: "/en/workshop", change: "Read in English" },
];

for (const { locale, toy, other, change } of versions) {
  test(`draws the toy and describes it in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}/workshop`);

    const picture = page.getByRole("img", { name: toy });
    await expect(picture).toBeVisible();
    await expect(picture.locator("canvas")).toBeVisible();

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);

    await page.getByRole("link", { name: change }).click();
    await expect(page).toHaveURL(other);
  });
}

test("draws in 3D without breaking the security policy", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });

  await page.goto("/en/workshop");
  await expect(page.locator("canvas")).toBeVisible();

  expect(problems).toEqual([]);
});

test("tells the toy in words when the browser can't draw in 3D", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/en/workshop");

  await expect(page.getByText("This browser can't draw in 3D")).toBeVisible();
  await expect(page.getByText(/teal robot/)).toBeVisible();
});
