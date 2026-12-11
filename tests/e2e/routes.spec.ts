import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/terminal", "/markets", "/paper", "/portfolio", "/strategies", "/backtest", "/research", "/risk", "/system", "/settings"];
const THEMES = ["dark", "light"] as const;

for (const theme of THEMES) {
  test.describe(`${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    });

    for (const route of ROUTES) {
      test(`${route} renders, has no horizontal overflow, passes WCAG 2.2 AA`, async ({ page }, info) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.goto(route);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await expect(page.locator("main")).toBeVisible();

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, "page scrolls horizontally").toBeLessThanOrEqual(1);

        // Let entrance animations (split-text, reveals, page fade) settle so axe measures final colours.
        await page.waitForTimeout(route === "/" ? 2500 : 600);
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(axe.violations.map((v) => `${v.id}: ${v.help} @ ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        expect(errors).toEqual([]);

        await page.screenshot({ path: info.outputPath(`${theme}${route.replace(/\//g, "_") || "_home"}.png`), fullPage: true });
      });
    }
  });
}

test("light is the default theme; the toggle switches and persists", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: /switch to dark theme/i }).first().click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("home page: headline, live chart card and Launch Terminal CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("The AI that trades with discipline.");
  await expect(page.locator("#live-chart-title")).toBeVisible();
  const cta = page.getByRole("link", { name: /launch terminal/i }).first();
  await expect(cta).toHaveAttribute("href", "/terminal");
  // Never shows fabricated data: the status is one of the honest states.
  await expect(page.getByText(/^(live|connecting|stale|feed unreachable)$/i).first()).toBeVisible({ timeout: 15_000 });
});

test("/terminal is the Command Centre inside the app shell", async ({ page }) => {
  await page.goto("/terminal");
  await expect(page.getByRole("heading", { name: "Command Centre", level: 1 })).toBeAttached();
  await expect(page.getByRole("navigation", { name: "Primary" }).first()).toBeAttached();
});

test("status API reports configuration without exposing secrets", async ({ request }) => {
  const res = await request.get("/api/status");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  expect(body).not.toMatch(/KITE_API_SECRET|GEMINI_API_KEY|SESSION_SECRET=/);
});
