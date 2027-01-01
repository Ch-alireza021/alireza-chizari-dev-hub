import { expect, test } from "@playwright/test";

test("pages through the gallery and resets the page on search", async ({
  page,
}) => {
  await page.goto("/fa/components?react");
  const cards = page.locator(".library-item");
  await expect(cards).toHaveCount(12);
  const ids = new Set<string>();
  for (let n = 1; n <= 12; n++) {
    await expect(
      page.locator(".library-pages").first().locator("[aria-current]"),
    ).toHaveText(n.toLocaleString("fa"));
    for (const url of await cards
      .locator("a")
      .evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? "")))
      ids.add(url);
    if (n < 12)
      await page.locator(".library-pages").last().getByText("بعدی").click();
  }
  expect(ids.size).toBe(144);
  await page.getByRole("searchbox").fill("shopping cart");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("سبد خرید");
  await page.getByRole("searchbox").clear();
  await page.getByLabel("در هر صفحه").selectOption("24");
  await expect(cards).toHaveCount(24);
});

test("edits a component locally, recovers from syntax errors and resets", async ({
  page,
}) => {
  await page.goto("/en/components/data-table");
  const editor = page.locator(".cm-content");
  await expect(editor).toBeVisible();
  await page.getByRole("searchbox", { name: "Search members" }).fill("Liam");
  await expect(page.getByRole("cell", { name: "Liam Park" })).toBeVisible();
  await expect(page.getByText("Ava Chen", { exact: true })).toHaveCount(0);
  async function replace(text: string) {
    await editor.click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.insertText(text);
  }
  await replace(
    "export default function Sample(){return <button>Edited!</button>}",
  );
  const result = page.frameLocator('iframe[title="Result"]');
  await expect(result.getByRole("button", { name: "Edited!" })).toBeVisible();
  await page.reload();
  await expect(result.getByRole("button", { name: "Edited!" })).toBeVisible();
  await replace("export default (");
  await expect(result.getByRole("alert")).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(
    page.getByRole("searchbox", { name: "Search members" }),
  ).toBeVisible();
  await expect(editor).toContainText("DataTable");
});

test("finds form by Persian and English names on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/fa/components?react");
  for (const query of ["فرم تماس", "contact form"]) {
    await page.getByRole("searchbox").fill(query);
    await expect(page.locator(".library-item")).toHaveCount(1);
  }
  await page.getByRole("link", { name: /فرم تماس/ }).click();
  await expect(page.locator(".cm-content")).toBeVisible();
  expect(
    await page.locator("body").evaluate((b) => b.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
