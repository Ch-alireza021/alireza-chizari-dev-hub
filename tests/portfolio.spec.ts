import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("navigates between localized pages with the correct document direction", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL(/\/en\/projects$/);
  await page.getByRole("link", { name: "فارسی" }).click();
  await expect(page).toHaveURL(/\/fa\/projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fa");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", /\/en\/projects$/);
});

test("changes theme and keeps it across navigations", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("filters the gallery and interacts with an example", async ({ page }) => {
  await page.goto("/en/components");
  await page.getByRole("searchbox", { name: "Search" }).fill("counter");
  await expect(page.getByRole("link", { name: /Accordion/ })).toHaveCount(0);
  await page.getByRole("link", { name: /Counter/ }).click();
  await page.getByRole("button", { name: "Increase" }).click();
  await expect(page.locator("output")).toHaveText("1");
  await page.getByRole("button", { name: "Source" }).click();
  await expect(
    page.getByText("export interface CounterProps", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy code" })).toBeVisible();
});

test("supports a mobile nav and has no horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/fa");
  await page.getByRole("button", { name: "منو" }).click();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "پروژه‌ها" }),
  ).toBeVisible();
  expect(
    await page.locator("body").evaluate((body) => body.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("home passes the automated WCAG checks", async ({ page }) => {
  await page.goto("/en");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("restores and resets a playground draft", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("test-draft-seeded")) {
      localStorage.setItem("test-draft-seeded", "true");
      localStorage.setItem(
        "chizari-playground-v1",
        JSON.stringify({
          id: "static",
          files: { "/index.html": "<h1>Saved draft</h1>" },
        }),
      );
    }
  });
  await page.goto("/en/playground");
  const template = page.getByRole("combobox", { name: "Template" });
  await expect(template).toHaveValue("static");
  const code = page.locator(".cm-content");
  await expect(code).toContainText("Saved draft");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(code).toContainText("Hello, browser!");
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem("chizari-playground-v1")),
    )
    .toContain("Hello, browser!");
});
