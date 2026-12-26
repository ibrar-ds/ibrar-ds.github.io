import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
test("mobile CV and contact links", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/#resume");
  const view = page.getByRole("link", { name: "View PDF" });
  const url = await view.getAttribute("href");
  expect(url).toBe("/ibrar-ahmad-cv.pdf");
  const doc = await page.request.get(url!);
  expect(doc.status()).toBe(200);
  const bytes = await doc.body();
  expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
  expect(bytes.toString("latin1")).not.toMatch(
    /file:\/\/|localhost|Users[\\/]/i,
  );
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download CV" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Ibrar-Ahmad-Data-Scientist.pdf");
  expect(await readFile(await file.path())).toEqual(bytes);
  await expect(
    page.locator("#contact a").filter({ hasText: "LinkedIn" }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/ibrar-ahmad-167488336/",
  );
});
