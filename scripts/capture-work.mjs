/**
 * Work archive screenshots.
 *
 *   node scripts/capture-work.mjs [baseUrl]
 *
 * Writes to .screenshots/work/.
 */

import { mkdir } from "node:fs/promises";

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = ".screenshots/work";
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
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 },
};

for (const theme of ["dark", "light"]) {
  for (const [name, viewport] of Object.entries(viewports)) {
    const page = await browser.newPage({ viewport });
    await page.goto(`${BASE}/work`);
    await page.evaluate((v) => localStorage.setItem("sp-theme", v), theme);
    await page.reload({ waitUntil: "networkidle" });
    await settle(page);

    await page.screenshot({ path: `${OUT}/${theme}-${name}-top.png` });
    await page.screenshot({
      path: `${OUT}/${theme}-${name}-full.png`,
      fullPage: true,
    });

    if (name === "desktop") {
      const entries = await page.locator("main article").all();
      for (const [i, entry] of entries.entries()) {
        await entry.screenshot({ path: `${OUT}/${theme}-entry-${i}.png` });
      }
    }

    await page.close();
  }
}

await browser.close();
console.log(`Captured to ${OUT}`);
