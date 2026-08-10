/**
 * Phase 7 validation — About, Experience, Resume, Contact (+ regression routes).
 *
 *   node scripts/validate-phase7.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(600);
}

async function setTheme(page, theme) {
  await page.evaluate((value) => {
    localStorage.setItem("sp-theme", value);
    document.documentElement.setAttribute("data-theme", value);
  }, theme);
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(400);
}

async function overflowX(page) {
  return page.evaluate(
    () =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
}

const PAGES = [
  {
    path: "/about",
    titleIncludes: "About",
    h1Includes: "Product Designer focused on complex digital systems",
    expectTodos: true,
  },
  {
    path: "/experience",
    titleIncludes: "Experience",
    h1Includes: "Where the work happened",
    expectTodos: true,
  },
  {
    path: "/resume",
    titleIncludes: "Resume",
    h1Includes: "Resume",
    expectTodos: true,
  },
  {
    path: "/contact",
    titleIncludes: "Contact",
    h1Includes: "Have a complex product to untangle?",
    expectTodos: true,
  },
];

const REGRESSION = ["/", "/work", "/work/mobius"];

const browser = await chromium.launch();

try {
  // ------------------------------------------------ routes + semantics ------
  for (const route of PAGES) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(`${BASE}${route.path}`, {
      waitUntil: "networkidle",
    });
    check(
      `${route.path} responds 200`,
      response?.status() === 200,
      `status=${response?.status()}`
    );

    const title = await page.title();
    check(
      `${route.path} title includes ${route.titleIncludes}`,
      title.includes(route.titleIncludes),
      title
    );

    await page.waitForTimeout(500);
    await scrollThrough(page);

    const h1 = (await page.locator("main h1").innerText())
      .replace(/\s+/g, " ")
      .trim();
    check(
      `${route.path} h1 matches`,
      h1.includes(route.h1Includes),
      h1
    );

    const h1Count = await page.locator("main h1").count();
    check(`${route.path} single h1`, h1Count === 1, `count=${h1Count}`);

    const railHome = await page.locator('nav[aria-label="Primary"] a[href="/"]').count();
    const brand = await page.locator('a[href="/"]').first().count();
    check(
      `${route.path} has shell nav (desktop)`,
      railHome >= 1 || brand >= 1,
      `primaryHome=${railHome} brand=${brand}`
    );

    const active = await page
      .locator(`nav[aria-label="Primary"] a[href="${route.path}"][aria-current="page"]`)
      .count();
    check(
      `${route.path} rail marks current`,
      active >= 1,
      `active=${active}`
    );

    if (route.expectTodos) {
      const todos = await page.getByText("TODO", { exact: false }).count();
      check(
        `${route.path} surfaces TODO markers (no invented content)`,
        todos >= 1,
        `todos=${todos}`
      );
    }

    const overflow = await overflowX(page);
    check(`${route.path} no horizontal overflow (desktop)`, !overflow);

    await page.close();
  }

  // ------------------------------------------------ contact specifics -------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/contact`, { waitUntil: "networkidle" });
    const mailto = await page.locator('a[href^="mailto:"]').count();
    const emailTodo = await page.getByText("Email address").count();
    check(
      "/contact has mailto or Email TODO (no invented address)",
      mailto >= 1 || emailTodo >= 1,
      `mailto=${mailto} todo=${emailTodo}`
    );
    const form = await page.locator("form").count();
    check("/contact has no contact form", form === 0, `forms=${form}`);
    await page.close();
  }

  // ------------------------------------------------ resume specifics --------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/resume`, { waitUntil: "networkidle" });
    const fakePdf = await page.locator('a[href="/resume.pdf"]').count();
    const objectPdf = await page.locator('object[type="application/pdf"]').count();
    const resumeTodo = await page.getByText("resume.pdf", { exact: false }).count();
    check(
      "/resume does not link a missing PDF without TODO",
      fakePdf === 0 || objectPdf >= 1,
      `links=${fakePdf} object=${objectPdf} todo=${resumeTodo}`
    );
    check(
      "/resume shows PDF TODO when file absent",
      resumeTodo >= 1 || objectPdf >= 1,
      `todo=${resumeTodo} object=${objectPdf}`
    );
    await page.close();
  }

  // ------------------------------------------------ about philosophy --------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/about`, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const body = await page.locator("main").innerText();
    check(
      "/about includes philosophy statement",
      body.includes("Complexity should exist in the system"),
      "missing statement"
    );
    check(
      "/about includes focus areas",
      body.includes("AI-powered products") && body.includes("Design systems"),
      "missing focus"
    );
    await page.close();
  }

  // ------------------------------------------------ themes ------------------
  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/about`, { waitUntil: "networkidle" });
    await setTheme(page, theme);
    for (const path of ["/about", "/experience", "/resume", "/contact"]) {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
      await scrollThrough(page);
      const overflow = await overflowX(page);
      check(
        `${path} no overflow in ${theme}`,
        !overflow,
        theme
      );
      const status = (await page.goto(`${BASE}${path}`))?.status();
      check(`${path} ${theme} 200`, status === 200, `status=${status}`);
    }
    await page.close();
  }

  // ------------------------------------------------ responsive --------------
  for (const [label, viewport] of [
    ["tablet", { width: 768, height: 1024 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const page = await browser.newPage({ viewport });
    for (const path of ["/about", "/experience", "/resume", "/contact"]) {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
      await scrollThrough(page);
      const overflow = await overflowX(page);
      check(`${path} no overflow (${label})`, !overflow);

      if (label === "mobile") {
        const rail = await page.locator("aside").evaluateAll((nodes) =>
          nodes.some((n) => {
            const style = getComputedStyle(n);
            return style.display !== "none" && style.visibility !== "hidden";
          })
        );
        const menu = await page
          .locator('button[aria-label="Open navigation"]')
          .count();
        check(
          `${path} mobile uses MobileNav (no visible rail)`,
          !rail && menu >= 1,
          `railVisible=${rail} menu=${menu}`
        );
      }
    }
    await page.close();
  }

  // ------------------------------------------------ keyboard / focus --------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/about`, { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return { ok: false, tag: "none" };
      const style = getComputedStyle(el);
      const outline =
        style.outlineStyle !== "none" && style.outlineWidth !== "0px";
      const ring = style.boxShadow.includes("rgb") || style.boxShadow !== "none";
      return {
        ok: outline || ring || el.matches(":focus-visible"),
        tag: el.tagName,
      };
    });
    check(
      "/about keyboard focus is visible",
      focused.ok,
      JSON.stringify(focused)
    );
    await page.close();
  }

  // ------------------------------------------------ reduced motion ----------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    await page.goto(`${BASE}/experience`, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const status = (await page.goto(`${BASE}/experience`))?.status();
    check("/experience works with reduced motion", status === 200);
    await page.close();
  }

  // ------------------------------------------------ regression --------------
  for (const path of REGRESSION) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(`${BASE}${path}`, {
      waitUntil: "networkidle",
    });
    check(
      `regression ${path} 200`,
      response?.status() === 200,
      `status=${response?.status()}`
    );
    await page.close();
  }
} finally {
  await browser.close();
}

console.log("\nPhase 7 validation\n");
for (const result of results) {
  const mark = result.passed ? "PASS" : "FAIL";
  const detail = result.detail ? ` — ${result.detail}` : "";
  console.log(`${mark}  ${result.name}${detail}`);
}
console.log(`\n${results.length - failures} passed, ${failures} failed\n`);
process.exit(failures > 0 ? 1 : 0);
