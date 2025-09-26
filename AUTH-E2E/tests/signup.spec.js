import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:3000");
});

test("should create a new user successfully", async ({ page }) => {
  await page.fill('input[name="username"]', "testuser");
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('input[name="password"]', "password123");

  await Promise.all([
    page.waitForResponse("**/signup"), // attend la réponse POST
    page.click('button[type="submit"]'), // soumet le formulaire
  ]).then(async ([response]) => {
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toBe("User created");
  });
});

test("should show error if fields are missing", async ({ page }) => {
  await page.click('button[type="submit"]');

  const response = await page.waitForResponse("**/signup");
  expect(response.status()).toBe(400);
  const text = await response.text();
  expect(text).toBe("Missing fields");
});
