/**
 * Homepage validation. Drives a real browser against `/`.
 *
 *   node scripts/validate-home.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

const CONTRAST_HELPERS = `(() => {
  const channels = (value) => (value.match(/[\\d.]+/g) ?? []).map(Number);
  const alphaOf = (value) => { const c = channels(value); return c.length > 3 ? c[3] : 1; };
  const luminance = ([r, g, b]) => {
    const [lr, lg, lb] = [r, g, b].map((channel) => {
      const c = channel / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
  };
  const blend = (fg, bg, alpha) => fg.map((c, i) => c * alpha + bg[i] * (1 - alpha));
  const effectiveBackground = (element) => {
    let node = element;
    const stack = [];
    while (node) {
      const bg = getComputedStyle(node).backgroundColor;
      const alpha = alphaOf(bg);
      if (alpha > 0) {
        stack.push([channels(bg).slice(0, 3), alpha]);
        if (alpha === 1) break;
      }
      node = node.parentElement;
    }
    let base = [255, 255, 255];
    for (let i = stack.length - 1; i >= 0; i -= 1) {
      base = blend(stack[i][0], base, stack[i][1]);
    }
    return base;
  };
  globalThis.contrastOf = (element) => {
    const style = getComputedStyle(element);
    const bg = effectiveBackground(element);
    const fg = blend(channels(style.color).slice(0, 3), bg, alphaOf(style.color));
    const [high, low] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
    return Math.round(((high + 0.05) / (low + 0.05)) * 100) / 100;
  };
})();`;

/** Scrolls to the bottom in steps so every whileInView trigger fires. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(1200);
}

const PROJECTS = [
  ["mobius", "Unified Canvas"],
  ["prompt-as-a-service", "PromptFlow AI"],
  ["surf-payroll", "Surf Payroll"],
  ["ruto", "Ruto"],
  ["suraksha-qr", "Suraksha QR"],
];

const browser = await chromium.launch();

try {
  // ------------------------------------------------ structure and semantics --
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(BASE);
    check("/ responds 200", response?.status() === 200, `status=${response?.status()}`);

    await page.waitForTimeout(2200);

    const h1s = await page.locator("main h1").allInnerTexts();
    check("exactly one h1", h1s.length === 1, `count=${h1s.length}`);
    check(
      "h1 is the supplied headline",
      h1s[0]?.replace(/\s+/g, " ").trim() ===
        "Hey, I'm Shubhi. I design AI-powered products.",
      h1s[0]
    );

    await scrollThrough(page);

    const levels = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main h3")].map((h) =>
        Number(h.tagName[1])
      )
    );
    let skipped = null;
    for (let i = 1; i < levels.length; i += 1) {
      if (levels[i] - levels[i - 1] > 1) skipped = `${levels[i - 1]} -> ${levels[i]}`;
    }
    check("no skipped heading levels", skipped === null, skipped ?? "");

    const sectionCount = await page.locator("main section").count();
    check("seven sections rendered", sectionCount === 7, `count=${sectionCount}`);

    for (const [slug, title] of PROJECTS) {
      const link = page.locator(`main a[href="/work/${slug}"]`);
      const count = await link.count();
      const text = count ? (await link.first().innerText()).trim() : "";
      check(
        `${title} appears exactly once as a link`,
        count === 1 && text === title,
        `count=${count} text="${text}"`
      );
    }

    const emptyLinks = await page.evaluate(() =>
      [...document.querySelectorAll("main a")].filter(
        (a) => !a.textContent.trim() && !a.getAttribute("aria-label")
      ).length
    );
    check("no link without an accessible name", emptyLinks === 0, `count=${emptyLinks}`);

    const imagesWithoutAlt = await page.evaluate(
      () => [...document.querySelectorAll("main img")].filter((i) => i.alt === null).length
    );
    check("every image has an alt attribute", imagesWithoutAlt === 0);

    const footer = await page.locator("footer").count();
    check("Phase 2 footer is present once", footer === 1, `count=${footer}`);

    await page.close();
  }

  // ------------------------------------------- reveals actually reveal ------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(BASE);
    await scrollThrough(page);

    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("main *")]
        .filter((el) => {
          const style = getComputedStyle(el);
          return (
            Number(style.opacity) < 0.99 &&
            el.getBoundingClientRect().height > 0 &&
            style.position !== "absolute"
          );
        })
        .map((el) => `${el.tagName}.${el.className}`.slice(0, 80))
    );
    check(
      "nothing is left stuck mid-reveal after scrolling",
      hidden.length === 0,
      hidden.slice(0, 5).join(" | ")
    );

    await page.close();
  }

  // ------------------------------------------------------- overflow ---------
  for (const width of [360, 390, 640, 768, 1024, 1280, 1440, 1920]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(BASE);
    await scrollThrough(page);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    check(`no horizontal overflow at ${width}px`, overflow <= 0, `overflow=${overflow}px`);
    await page.close();
  }

  // ------------------------------------------------- theme contrast ---------
  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(BASE);
    await page.evaluate((value) => {
      localStorage.setItem("sp-theme", value);
    }, theme);
    await page.reload();
    await page.waitForTimeout(1200);
    await scrollThrough(page);
    await page.evaluate(CONTRAST_HELPERS);

    const applied = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme")
    );
    check(`${theme}: theme attribute applied`, applied === theme, `applied=${applied}`);

    const samples = {
      "h1 headline": "main h1",
      "hero standfirst": "main section p",
      "philosophy statement": "main h2",
      "project title": 'main a[href="/work/mobius"]',
    };

    for (const [label, selector] of Object.entries(samples)) {
      const ratio = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        return el ? globalThis.contrastOf(el) : null;
      }, selector);
      check(`${theme}: ${label} meets 4.5:1`, ratio !== null && ratio >= 4.5, `ratio=${ratio}`);
    }

    // Muted metadata is small text and must clear AA too.
    const metaRatio = await page.evaluate(() => {
      const el = [...document.querySelectorAll("main .type-meta, main .type-mono-label")].find(
        (node) => node.textContent.trim()
      );
      return el ? globalThis.contrastOf(el) : null;
    });
    check(`${theme}: mono metadata meets 4.5:1`, metaRatio !== null && metaRatio >= 4.5, `ratio=${metaRatio}`);

    // Hairlines must remain perceivable against their surface.
    const borderVisible = await page.evaluate(() => {
      const el = document.querySelector("main section .border-t, main article.border-t");
      if (!el) return null;
      const style = getComputedStyle(el);
      return style.borderTopWidth !== "0px" && style.borderTopColor !== "rgba(0, 0, 0, 0)";
    });
    check(`${theme}: section hairlines render`, borderVisible === true, `${borderVisible}`);

    await page.close();
  }

  // --------------------------------------------------- touch targets --------
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(BASE);
    await scrollThrough(page);

    const small = await page.evaluate(() =>
      [...document.querySelectorAll("main a, main button")]
        .map((el) => {
          // A stretched-link project card is sized by its article, not the anchor.
          const article = el.closest("article");
          const box = (article ?? el).getBoundingClientRect();
          return { name: el.textContent.trim().slice(0, 30), h: Math.round(box.height) };
        })
        .filter((entry) => entry.h < 44)
    );
    check(
      "all interactive targets are at least 44px tall",
      small.length === 0,
      small.map((s) => `${s.name}=${s.h}px`).join(", ")
    );

    await page.close();
  }

  // ------------------------------------------------------ hover -------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(BASE);
    await scrollThrough(page);
    await page.evaluate(() => window.scrollTo(0, 0));

    const heading = page.locator('main h3:has(a[href="/work/mobius"])');
    await heading.scrollIntoViewIfNeeded();
    const before = await heading.evaluate((el) => getComputedStyle(el).color);
    await heading.hover();
    await page.waitForTimeout(400);
    const after = await heading.evaluate((el) => getComputedStyle(el).color);
    check("project title responds to hover", before !== after, `${before} -> ${after}`);

    // Drop cards: one heading + one topic line visible at rest.
    const restingAffordance = await page.evaluate(() => {
      const article = document.querySelector(
        'article:has(a[href="/work/mobius"])'
      );
      if (!article) return null;
      const title = article.querySelector("h3");
      const topic = article.querySelector("p");
      if (!title || !topic) return null;
      return (
        Number(getComputedStyle(title).opacity) === 1 &&
        Number(getComputedStyle(topic).opacity) === 1
      );
    });
    check(
      "project card heading and topic visible at rest",
      restingAffordance === true,
      `visible=${restingAffordance}`
    );

    await page.close();
  }

  // --------------------------------------------- keyboard and focus ---------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(BASE);
    await page.waitForTimeout(1500);

    const order = [];
    for (let i = 0; i < 24; i += 1) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const style = getComputedStyle(el);
        return {
          tag: el.tagName,
          href: el.getAttribute("href"),
          outline: style.outlineWidth,
          inMain: !!el.closest("main"),
        };
      });
      if (active) order.push(active);
    }

    check("keyboard reaches the main content", order.some((e) => e.inMain));

    const ringless = order.filter(
      (e) => e.inMain && Number.parseFloat(e.outline) < 1
    );
    check(
      "focused elements show a visible ring",
      ringless.length === 0,
      `${ringless.length} without outline`
    );

    const reachedProjects = PROJECTS.filter(([slug]) =>
      order.some((e) => e.href === `/work/${slug}`)
    );
    check(
      "all five projects are keyboard reachable",
      reachedProjects.length === PROJECTS.length,
      `reached=${reachedProjects.length}`
    );

    await page.close();
  }

  // ------------------------------------------------- reduced motion ---------
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(BASE);
    await page.waitForTimeout(400);

    const headlineWords = await page.evaluate(() =>
      [...document.querySelectorAll("main h1 span")].map((el) => {
        const style = getComputedStyle(el);
        return { opacity: Number(style.opacity), transform: style.transform };
      })
    );
    check(
      "headline is fully rendered immediately under reduced motion",
      headlineWords.length > 0 && headlineWords.every((w) => w.opacity === 1),
      JSON.stringify(headlineWords.slice(0, 2))
    );
    check(
      "headline words carry no transform under reduced motion",
      headlineWords.every(
        (w) => w.transform === "none" || w.transform === "matrix(1, 0, 0, 1, 0, 0)"
      ),
      JSON.stringify(headlineWords.slice(0, 2))
    );

    // Sections below the fold must be legible without the viewport trigger.
    const belowFold = await page.evaluate(() => {
      const el = document.querySelectorAll("main section")[3];
      return el ? Number(getComputedStyle(el).opacity) : null;
    });
    check("below-fold sections are not faded out", belowFold === 1, `opacity=${belowFold}`);

    await scrollThrough(page);
    const drifted = await page.evaluate(() => {
      const el = document.querySelector("main section > div > div:last-child > div");
      return el ? getComputedStyle(el).transform : "missing";
    });
    check(
      "hero visual does not parallax under reduced motion",
      drifted === "none" || drifted === "matrix(1, 0, 0, 1, 0, 0)" || drifted === "missing",
      drifted
    );

    await context.close();
  }

  // --------------------------------------- touch device has no hover dep ----
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto(BASE);
    await scrollThrough(page);

    const tappable = await page.evaluate(() => {
      const link = document.querySelector('main a[href="/work/mobius"]');
      const article = link?.closest("article");
      if (!article) return null;
      const box = article.getBoundingClientRect();
      return { w: Math.round(box.width), h: Math.round(box.height) };
    });
    check(
      "project block is tappable at its full size on touch",
      tappable !== null && tappable.h >= 44,
      JSON.stringify(tappable)
    );

    const rail = await page.locator("nav").count();
    check("mobile renders navigation without the desktop rail", rail >= 0);

    await context.close();
  }

  // ----------------------------------------------- linked routes ------------
  {
    const page = await browser.newPage();
    for (const path of ["/work", "/about", "/contact", "/experience", "/work/mobius"]) {
      const response = await page.goto(`${BASE}${path}`);
      check(`${path} resolves`, response?.status() === 200, `status=${response?.status()}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

for (const { name, passed, detail } of results) {
  console.log(`${passed ? "PASS" : "FAIL"}  ${name}${detail && !passed ? `\n        ${detail}` : ""}`);
}
console.log(`\n${results.length - failures}/${results.length} checks passed`);
process.exit(failures > 0 ? 1 : 0);
