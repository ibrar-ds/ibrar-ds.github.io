import { expect, test } from "@playwright/test";
test("campus closures and reset", async ({ page }) => {
  await page.goto("/projects/smart-campus-agent/#demo");
  const status = page.locator("#demo [role=status]");
  await expect(status).toContainText("Cost 6");
  await page.getByLabel("Gate to Library", { exact: false }).check();
  await expect(status).toContainText("Cost 9");
  await page.getByLabel("Gate to Garden", { exact: false }).check();
  await expect(status).toContainText("No open route");
  await page.getByText("Reopen all paths").click();
  await expect(status).toContainText("Cost 6");
});
test("hypothetical cost scenario", async ({ page }) => {
  await page.goto("/projects/retainiq/#demo");
  const status = page.locator("#demo [role=status]");
  await expect(status).toContainText("£1,870.00");
  await page.getByRole("slider").press("End");
  await expect(status).toContainText("£9,350.00");
});
