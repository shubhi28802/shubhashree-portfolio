/**
 * Screenshots the shell at the breakpoints and themes that matter, for design
 * review. Writes to `.screenshots/`, which is gitignored.
 *
 *   node scripts/capture-shell.mjs [baseUrl]
 */

import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = ".screenshots";

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function shot(name, viewport, route, prepare) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto(`${BASE}${route}`);
  if (prepare) await prepare(page);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await context.close();
  console.log(`${OUT}/${name}.png`);
}

const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };

const setTheme = (label) => async (page) => {
  await page.getByRole("button", { name: label }).first().click();
  await page.waitForTimeout(500);
};

await shot("desktop-dark", desktop, "/work");
await shot("desktop-light", desktop, "/about", setTheme("Light theme"));
await shot("reading", desktop, "/work/prompt-as-a-service");
await shot("mobile-closed", mobile, "/about");
await shot("mobile-open", mobile, "/about", async (page) => {
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.waitForTimeout(700);
});
await shot("mobile-open-light", mobile, "/about", async (page) => {
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.waitForTimeout(700);
  await setTheme("Light theme")(page);
});
await shot("mobile-reading", mobile, "/work/ruto");

await browser.close();
