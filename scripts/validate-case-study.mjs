/**
 * Case-study system validation.
 *
 *   node scripts/validate-case-study.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

const SLUGS = [
  ["mobius", "Unified Canvas"],
  ["prompt-as-a-service", "PromptFlow AI"],
  ["surf-payroll", "Surf Payroll"],
  ["ruto", "Ruto"],
  ["suraksha-qr", "Suraksha QR"],
];

const NEXT = {
  mobius: "PromptFlow AI",
  "prompt-as-a-service": "Surf Payroll",
  "surf-payroll": "Ruto",
  ruto: "Suraksha QR",
  "suraksha-qr": "Unified Canvas",
};

const NEXT_SLUG = {
  mobius: "prompt-as-a-service",
  "prompt-as-a-service": "surf-payroll",
  "surf-payroll": "ruto",
  ruto: "suraksha-qr",
  "suraksha-qr": "mobius",
};

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(900);
}

const browser = await chromium.launch();

try {
  // ---------------------------------------------- routes --------------------
  for (const [slug, title] of SLUGS) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(`${BASE}/work/${slug}`);
    check(
      `/work/${slug} responds 200`,
      response?.status() === 200,
      `status=${response?.status()}`
    );

    await page.waitForTimeout(800);
    await scrollThrough(page);

    const h1 = (await page.locator("main h1").innerText()).trim();
    check(`/work/${slug} h1 is ${title}`, h1 === title, h1);

    const rail = await page.locator("aside, [class*='SideRail']").count();
    const readingBack = await page.locator('header a[href="/work"]').count();
    check(
      `/work/${slug} uses reading chrome (back to Work)`,
      readingBack >= 1,
      `back=${readingBack}`
    );

    // No desktop rail link list with Home active — reading mode has no rail.
    const homeNav = await page.locator('nav a[href="/"]').count();
    check(
      `/work/${slug} has no shell primary nav`,
      homeNav === 0,
      `homeNav=${homeNav} rail=${rail}`
    );

    const barTitle = (
      await page.locator("header p").first().innerText()
    ).trim();
    check(
      `/work/${slug} ReadingBar shows title`,
      barTitle === title,
      barTitle
    );

    const movements = await page.locator("main section[aria-labelledby]").count();
    check(
      `/work/${slug} has five movements`,
      movements === 5,
      `count=${movements}`
    );

    const sectionTitles = await page
      .locator("main section[aria-labelledby] h2")
      .allInnerTexts();
    check(
      `/work/${slug} movement titles present`,
      sectionTitles.length === 5,
      sectionTitles.join(", ")
    );

    const nextLink = page.locator(
      `main a[href="/work/${NEXT_SLUG[slug]}"]`
    );
    const nextText = (await nextLink.first().innerText()).replace(/\s+/g, " ");
    check(
      `/work/${slug} next project is ${NEXT[slug]}`,
      nextText.includes(NEXT[slug]),
      nextText.slice(0, 80)
    );

    const levels = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main h3")].map((h) =>
        Number(h.tagName[1])
      )
    );
    let skipped = null;
    for (let i = 1; i < levels.length; i += 1) {
      if (levels[i] - levels[i - 1] > 1) {
        skipped = `${levels[i - 1]} -> ${levels[i]}`;
      }
    }
    check(`/work/${slug} heading hierarchy`, skipped === null, skipped ?? "");

    await page.close();
  }

  // ---------------------------------------------- invalid slug --------------
  {
    const page = await browser.newPage();
    const response = await page.goto(`${BASE}/work/not-a-real-project`);
    check(
      "invalid slug returns 404",
      response?.status() === 404,
      `status=${response?.status()}`
    );
    await page.close();
  }

  // ---------------------------------------------- overflow ------------------
  for (const width of [360, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(`${BASE}/work/mobius`);
    await scrollThrough(page);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
    );
    check(
      `no page overflow at ${width}px`,
      overflow <= 0,
      `overflow=${overflow}px`
    );

    if (width <= 390) {
      const metaScroll = await page.evaluate(() => {
        const scroller = document.querySelector("main dl");
        if (!scroller) return null;
        return {
          client: scroller.clientWidth,
          scroll: scroller.scrollWidth,
          canScroll: scroller.scrollWidth > scroller.clientWidth + 1,
        };
      });
      check(
        "metadata strip can scroll on mobile without page overflow",
        metaScroll !== null && metaScroll.canScroll && overflow <= 0,
        JSON.stringify(metaScroll)
      );
    }

    await page.close();
  }

  // ---------------------------------------------- themes --------------------
  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/work/mobius`);
    await page.evaluate((value) => localStorage.setItem("sp-theme", value), theme);
    await page.reload();
    await page.waitForTimeout(800);
    const applied = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme")
    );
    check(
      `${theme}: theme applied on case study`,
      applied === theme,
      `applied=${applied}`
    );
    await page.close();
  }

  // ---------------------------------------------- keyboard ------------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(`${BASE}/work/mobius`);
    await page.waitForTimeout(600);

    const order = [];
    for (let i = 0; i < 20; i += 1) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        return {
          href: el.getAttribute("href"),
          outline: getComputedStyle(el).outlineWidth,
        };
      });
      if (active) order.push(active);
    }

    check(
      "keyboard reaches back-to-work",
      order.some((e) => e.href === "/work")
    );
    check(
      "keyboard reaches next project",
      order.some((e) => e.href === "/work/prompt-as-a-service")
    );
    check(
      "focused controls show a ring",
      order
        .filter((e) => e.href)
        .every((e) => Number.parseFloat(e.outline) >= 1),
      JSON.stringify(order.filter((e) => e.href).slice(0, 3))
    );

    await page.close();
  }

  // ---------------------------------------------- reduced motion ------------
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/work/mobius`);
    await page.waitForTimeout(400);
    await scrollThrough(page);

    const stuck = await page.evaluate(() =>
      [...document.querySelectorAll("main [data-reveal]")]
        .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
        .length
    );
    check(
      "reduced motion leaves no mid-reveal opacity",
      stuck === 0,
      `count=${stuck}`
    );

    await context.close();
  }

  // ---------------------------------------------- touch targets -------------
  {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    await page.goto(`${BASE}/work/mobius`);
    await scrollThrough(page);

    const small = await page.evaluate(() =>
      [...document.querySelectorAll("main a, header a, header button")]
        .map((el) => {
          const box = el.getBoundingClientRect();
          return {
            name: el.textContent.trim().slice(0, 40),
            h: Math.round(box.height),
            w: Math.round(box.width),
          };
        })
        .filter((entry) => entry.h < 44 && entry.w < 44)
    );
    check(
      "interactive targets meet 44px on at least one axis",
      small.length === 0,
      small.map((s) => `${s.name}=${s.h}x${s.w}`).join(", ")
    );

    await page.close();
  }
} finally {
  await browser.close();
}

for (const { name, passed, detail } of results) {
  console.log(
    `${passed ? "PASS" : "FAIL"}  ${name}${detail && !passed ? `\n        ${detail}` : ""}`
  );
}
console.log(`\n${results.length - failures}/${results.length} checks passed`);
process.exit(failures > 0 ? 1 : 0);
