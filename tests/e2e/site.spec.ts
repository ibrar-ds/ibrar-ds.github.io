import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const widths = [320, 375, 390, 425, 768, 1024, 1280, 1440, 1920];
for (const width of widths)
  test("layout " + width, async ({ page, browserName }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    expect((await page.goto("/"))?.status()).toBe(200);
    await expect(page).toHaveTitle("Ibrar Ahmad | Data Scientist");
    await expect(page.locator("h1")).toHaveText("Ibrar Ahmad");
    const portrait = page.getByRole("img", { name: "Ibrar Ahmad" });
    await expect(portrait).toBeVisible();
    await expect(portrait).toHaveAttribute(
      "src",
      "/ibrar-ahmad-workspace.webp",
    );
    await expect(portrait).toHaveAttribute("width", "1122");
    await expect(portrait).toHaveAttribute("height", "1402");
    await expect(portrait).toHaveAttribute("fetchpriority", "high");
    const source = await portrait.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return new URL(image.currentSrc).pathname;
    });
    if (browserName === "webkit")
      expect(source).toMatch(/^\/ibrar-ahmad-(480|720|960)\.(webp|avif)$/);
    else expect(source).toMatch(/^\/ibrar-ahmad-(480|720|960)\.avif$/);
    await expect(page.locator("header")).toHaveCSS("position", "sticky");
    await page.keyboard.press("Tab");
    await expect(page.getByText("Skip to content")).toBeFocused();
    const menu = page.getByRole("button", { name: "Menu" });
    if (width <= 800) {
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await menu.click();
    }
    await page.getByRole("navigation").getByText("Playground").click();
    await expect(page).toHaveURL(/#playground$/);
    await expect(page.locator("#playground")).toBeInViewport();
    const slider = page.getByRole("slider");
    await slider.press("End");
    await expect(page.getByText(/Precision N\/A/)).toBeVisible();
    await slider.press("Home");
    await expect(slider).toHaveValue("0");
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(slider).toHaveValue("0.5");
    await expect(page.locator(".recharts-surface").first()).toBeVisible();
    await expect(
      page.locator('#contact a[href*="github.com"]'),
    ).toHaveAttribute("href", "https://github.com/ibrar-ds");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Switch theme" }).click();
        await page.reload();
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          "dark",
        );
      }
      if ([320, 1440].includes(width)) {
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(results.violations).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
for (const slug of ["retainiq", "smart-campus-agent"])
  test("direct " + slug, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    expect((await page.goto("/projects/" + slug + "/"))?.status()).toBe(200);
    expect((await page.reload())?.status()).toBe(200);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    expect(
      (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
        .violations,
    ).toEqual([]);
    await page.getByText("All projects").click();
    await expect(page).toHaveURL(/\/#projects$/);
  });
test("real missing page", async ({ page }) => {
  expect((await page.goto("/projects/unlisted/"))?.status()).toBe(404);
  await page.getByText("Return home").click();
  await expect(page.locator("h1")).toHaveText("Ibrar Ahmad");
});
test("storage denial and system theme", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("denied");
      },
    }),
  );
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.getByRole("button", { name: "Switch theme" }).click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});
