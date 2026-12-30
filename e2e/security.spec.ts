import { expect, test } from "@playwright/test";

test("sends a strict policy with a different nonce every time", async ({ request }) => {
  const readNonce = async () => {
    const response = await request.get("/");
    const policy = response.headers()["content-security-policy"] ?? "";
    return policy.match(/'nonce-([^']+)'/)?.[1];
  };

  const first = await readNonce();
  const second = await readNonce();

  expect(first).toBeTruthy();
  expect(second).toBeTruthy();
  expect(first).not.toBe(second);
});

test("sends the security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();

  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("runs without breaking its own policy", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));

  await page.goto("/", { waitUntil: "networkidle" });

  expect(problems).toEqual([]);
});
