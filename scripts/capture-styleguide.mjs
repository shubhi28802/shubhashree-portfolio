/**
 * Screenshots the styleguide, including hover and focus states that a static
 * page cannot show on its own. Writes to `.screenshots/`, which is gitignored.
 *
 *   node scripts/capture-styleguide.mjs [baseUrl]
 */

import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const URL = `${BASE}/styleguide`;
const OUT = ".screenshots";

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function shot(name, viewport, prepare, target) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto(URL);
  await page.waitForTimeout(600);
  if (prepare) await prepare(page);
  const locator = target ? page.locator(target) : page;
  await locator.screenshot({ path: `${OUT}/styleguide-${name}.png` });
  await context.close();
  console.log(`${OUT}/styleguide-${name}.png`);
}

const desktop = { width: 1280, height: 900 };
const mobile = { width: 390, height: 844 };

const sectionByHeading = (heading) =>
  `section:has(h2:text-is("${heading}"))`;

await shot("full", desktop, undefined, undefined);
await shot("mobile", mobile, undefined, undefined);

await shot(
  "buttons-hover",
  desktop,
  async (page) => {
    await page
      .locator('main [data-theme="dark"] button', { hasText: "Get in touch" })
      .first()
      .hover();
    await page.waitForTimeout(500);
  },
  sectionByHeading("Button")
);

await shot(
  "buttons-focus",
  desktop,
  async (page) => {
    await page.evaluate(() => {
      const button = [
        ...document.querySelectorAll('main [data-theme="dark"] button'),
      ].find((el) => el.textContent.trim() === "Get in touch");
      button.focus();
    });
    await page.waitForTimeout(300);
  },
  sectionByHeading("Button")
);

await shot(
  "arrow-hover",
  desktop,
  async (page) => {
    await page
      .locator('main [data-theme="dark"] a', { hasText: "View all work" })
      .first()
      .hover();
    await page.waitForTimeout(500);
  },
  sectionByHeading("Arrow link")
);

await shot(
  "card-hover",
  desktop,
  async (page) => {
    await page.locator('main [data-theme="dark"] .group').first().hover();
    await page.waitForTimeout(500);
  },
  sectionByHeading("Card")
);

await browser.close();
