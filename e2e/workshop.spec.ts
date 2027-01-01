import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, test } from "@playwright/test";

const versions = [
  { locale: "en", toy: /teal robot/, other: "/es/workshop", change: "Leer en español" },
  { locale: "es", toy: /robot verde/, other: "/en/workshop", change: "Read in English" },
];

async function takeStillPicture(picture: Locator) {
  let latest = await picture.screenshot();

  await expect
    .poll(async () => {
      const previous = latest;
      latest = await picture.screenshot();
      return previous.equals(latest);
    })
    .toBe(true);

  return latest;
}

async function expectPictureToChange(picture: Locator, action: () => Promise<void>) {
  const before = await takeStillPicture(picture);
  await action();

  await expect.poll(async () => before.equals(await picture.screenshot())).toBe(false);
}

for (const { locale, toy, other, change } of versions) {
  test(`draws the toy and describes it in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}/workshop`);

    await expect(page.getByRole("img", { name: toy }).locator("canvas")).toBeVisible();

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);

    await page.getByRole("link", { name: change }).click();
    await expect(page).toHaveURL(other);
  });
}

test("changes, turns and touches a toy", async ({ page }) => {
  await page.goto("/en/workshop");
  await page.getByRole("radio", { name: "Moves" }).check();

  const picture = page.getByRole("img", { name: /pinwheel/ });
  await expect(picture.locator("canvas")).toBeVisible();

  await expectPictureToChange(picture, () => {
    return page.getByRole("slider", { name: "Turn the toy" }).fill("40");
  });
  await expectPictureToChange(picture, () => {
    return page.getByRole("button", { name: "Touch the toy" }).click();
  });
});

test("keeps the toy still for people who avoid motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/workshop");
  await page.getByRole("radio", { name: "Shapes" }).check();

  const picture = page.getByRole("img", { name: /wooden shelf/ });
  await expect(picture.locator("canvas")).toBeVisible();
  const touch = page.getByRole("button", { name: "Touch the toy" });
  await touch.scrollIntoViewIfNeeded();
  const before = await takeStillPicture(picture);

  await touch.click();

  expect(before.equals(await takeStillPicture(picture))).toBe(true);
});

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

  await expect(page.getByText("The toy can't be drawn in 3D here")).toBeVisible();
  await expect(page.getByText(/teal robot/)).toBeVisible();
});
