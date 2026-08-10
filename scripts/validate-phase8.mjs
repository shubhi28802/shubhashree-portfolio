/**
 * Phase 8 motion validation — smoke routes + reduced-motion + overflow.
 *
 *   node scripts/validate-phase8.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

async function overflowX(page) {
  return page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth + 1
  );
}

const ROUTES = [
  "/",
  "/work",
  "/work/mobius",
  "/about",
  "/experience",
  "/resume",
  "/contact",
];

const browser = await chromium.launch();

try {
  for (const path of ROUTES) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(`${BASE}${path}`, {
      waitUntil: "networkidle",
    });
    check(
      `${path} 200`,
      response?.status() === 200,
      `status=${response?.status()}`
    );
    check(`${path} no overflow (desktop)`, !(await overflowX(page)));
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    for (const path of ["/", "/work", "/work/mobius", "/contact"]) {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
      check(
        `${path} reduced-motion mobile no overflow`,
        !(await overflowX(page))
      );
      const stuck = await page.evaluate(() => {
        const nodes = [...document.querySelectorAll("[data-reveal]")];
        return nodes.some((node) => {
          const opacity = getComputedStyle(node).opacity;
          return Number(opacity) < 0.5;
        });
      });
      check(`${path} reveals visible under reduced motion`, !stuck);
    }
    await page.close();
  }

  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    const h1 = (await page.locator("main h1").innerText())
      .replace(/\s+/g, " ")
      .trim();
    check(
      "home hero headline present",
      h1.includes("complex systems"),
      h1
    );
    const magneticCta = await page.locator('a[href="/work"]').first().count();
    check("home primary CTA present", magneticCta >= 1);
    await page.close();
  }

  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.evaluate((value) => {
      localStorage.setItem("sp-theme", value);
      document.documentElement.setAttribute("data-theme", value);
    }, theme);
    await page.reload({ waitUntil: "networkidle" });
    check(`home loads in ${theme}`, (await page.title()).length > 0);
    await page.close();
  }
} finally {
  await browser.close();
}

console.log("\nPhase 8 validation\n");
for (const result of results) {
  const mark = result.passed ? "PASS" : "FAIL";
  const detail = result.detail ? ` — ${result.detail}` : "";
  console.log(`${mark}  ${result.name}${detail}`);
}
console.log(`\n${results.length - failures} passed, ${failures} failed\n`);
process.exit(failures > 0 ? 1 : 0);
