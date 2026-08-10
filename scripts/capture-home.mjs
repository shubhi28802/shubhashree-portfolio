/**
 * Homepage screenshots.
 *
 *   node scripts/capture-home.mjs [baseUrl]
 *
 * Writes to .screenshots/home/.
 */

import { mkdir } from "node:fs/promises";

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = ".screenshots/home";

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

const viewports = {
  desktop: { width: 1440, height: 900 },
  laptop: { width: 1280, height: 800 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 },
};

for (const theme of ["dark", "light"]) {
  for (const [name, viewport] of Object.entries(viewports)) {
    const page = await browser.newPage({ viewport });
    await page.goto(BASE);
    await page.evaluate((value) => localStorage.setItem("sp-theme", value), theme);
    await page.reload({ waitUntil: "networkidle" });
    await settle(page);

    await page.screenshot({ path: `${OUT}/${theme}-${name}-hero.png` });
    await page.screenshot({
      path: `${OUT}/${theme}-${name}-full.png`,
      fullPage: true,
    });
    await page.close();
  }
}

await browser.close();
console.log(`Captured to ${OUT}`);
