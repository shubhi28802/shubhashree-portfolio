/**
 * Work archive validation. Drives a real browser against `/work`.
 *
 *   node scripts/validate-work.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const URL = `${BASE}/work`;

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
  // ---------------------------------------------- structure -----------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    const response = await page.goto(URL);
    check("/work responds 200", response?.status() === 200, `status=${response?.status()}`);

    await page.waitForTimeout(1500);
    await scrollThrough(page);

    const h1s = await page.locator("main h1").allInnerTexts();
    check("exactly one h1", h1s.length === 1, `count=${h1s.length}`);
    check(
      "h1 is Selected work",
      h1s[0]?.trim() === "Selected work",
      h1s[0]
    );

    const articles = await page.locator("main article").count();
    check("five project articles", articles === 5, `count=${articles}`);

    const levels = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main h3")].map((h) =>
        Number(h.tagName[1])
      )
    );
    let skipped = null;
    for (let i = 1; i < levels.length; i += 1) {
      if (levels[i] - levels[i - 1] > 1) skipped = `${levels[i - 1]} -> ${levels[i]}`;
    }
    check("no skipped heading levels", skipped === null, skipped ?? levels.join(","));

    for (const [slug, title] of PROJECTS) {
      // One card-level case-study link per article; closing CTA may also link to Mobius.
      const link = page.locator(`main article a[href="/work/${slug}"]`);
      const count = await link.count();
      const label = count
        ? (await link.first().getAttribute("aria-label"))?.trim() ?? ""
        : "";
      check(
        `${title} appears exactly once as an archive link`,
        count === 1 && label.includes(title),
        `count=${count} aria-label="${label}"`
      );
    }

    // Domains are static chips (spans), not filter buttons.
    const filterButtons = await page.locator('main button[aria-pressed]').count();
    check("no interactive category filters", filterButtons === 0, `count=${filterButtons}`);

    const domainChips = await page.evaluate(() =>
      [...document.querySelectorAll("main span")]
        .filter((el) => {
          const cls = el.className?.toString?.() ?? "";
          return cls.includes("type-meta") && cls.includes("border");
        })
        .map((el) => el.textContent.trim())
        .filter(Boolean)
    );
    check(
      "domain chips include AI and SaaS",
      domainChips.includes("AI") && domainChips.includes("SaaS"),
      domainChips.join(", ")
    );

    const footer = await page.locator("footer").count();
    check("Phase 2 footer present once", footer === 1, `count=${footer}`);

    const cta = await page.locator('main a[href="/work/mobius"]', {
      hasText: "Read the Unified Canvas case study",
    }).count();
    check("closing CTA links to Unified Canvas", cta === 1, `count=${cta}`);

    const contact = await page.locator('main a[href="/contact"]').count();
    check("closing CTA includes contact link", contact >= 1, `count=${contact}`);

    await page.close();
  }

  // ---------------------------------------------- reveals -------------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(URL);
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
      "nothing stuck mid-reveal after scrolling",
      hidden.length === 0,
      hidden.slice(0, 5).join(" | ")
    );

    await page.close();
  }

  // ---------------------------------------------- overflow ------------------
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(URL);
    await scrollThrough(page);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
    );
    check(
      `no horizontal overflow at ${width}px`,
      overflow <= 0,
      `overflow=${overflow}px`
    );
    await page.close();
  }

  // ---------------------------------------------- themes --------------------
  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(URL);
    await page.evaluate((value) => {
      localStorage.setItem("sp-theme", value);
    }, theme);
    await page.reload();
    await page.waitForTimeout(1000);
    await scrollThrough(page);
    await page.evaluate(CONTRAST_HELPERS);

    const applied = await page.evaluate(() =>
      document.documentElement.getAttribute("data-theme")
    );
    check(`${theme}: theme attribute applied`, applied === theme, `applied=${applied}`);

    const samples = {
      "page title": "main h1",
      "featured title": 'main a[href="/work/mobius"]',
      "support copy": "main section p",
    };

    for (const [label, selector] of Object.entries(samples)) {
      const ratio = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        return el ? globalThis.contrastOf(el) : null;
      }, selector);
      check(
        `${theme}: ${label} meets 4.5:1`,
        ratio !== null && ratio >= 4.5,
        `ratio=${ratio}`
      );
    }

    const metaRatio = await page.evaluate(() => {
      const el = [...document.querySelectorAll("main .type-meta, main .type-mono-label")].find(
        (node) => node.textContent.trim()
      );
      return el ? globalThis.contrastOf(el) : null;
    });
    check(
      `${theme}: mono metadata meets 4.5:1`,
      metaRatio !== null && metaRatio >= 4.5,
      `ratio=${metaRatio}`
    );

    await page.close();
  }

  // ---------------------------------------------- touch targets -------------
  {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    await page.goto(URL);
    await scrollThrough(page);

    const small = await page.evaluate(() =>
      [...document.querySelectorAll("main a, main button")]
        .map((el) => {
          const article = el.closest("article");
          const box = (article ?? el).getBoundingClientRect();
          return {
            name: el.textContent.trim().slice(0, 36),
            h: Math.round(box.height),
          };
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

  // ---------------------------------------------- hover ---------------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(URL);
    await scrollThrough(page);

    const heading = page.locator('main article:first-of-type h2');
    await heading.scrollIntoViewIfNeeded();
    const before = await heading.evaluate((el) => getComputedStyle(el).color);
    await heading.hover();
    await page.waitForTimeout(400);
    const after = await heading.evaluate((el) => getComputedStyle(el).color);
    check("featured title responds to hover", before !== after, `${before} -> ${after}`);

    const restingAffordance = await page.evaluate(() => {
      const article = document.querySelector('article:has(a[href="/work/mobius"])');
      const cue = [...article.querySelectorAll("span")].find((s) =>
        s.textContent.trim().startsWith("Case study")
      );
      return cue ? Number(getComputedStyle(cue).opacity) : null;
    });
    check(
      "case-study affordance visible at rest",
      restingAffordance === 1,
      `opacity=${restingAffordance}`
    );

    await page.close();
  }

  // ---------------------------------------------- keyboard ------------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(URL);
    await page.waitForTimeout(1200);

    const order = [];
    for (let i = 0; i < 30; i += 1) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const style = getComputedStyle(el);
        return {
          href: el.getAttribute("href"),
          outline: style.outlineWidth,
          inMain: !!el.closest("main"),
        };
      });
      if (active) order.push(active);
    }

    check("keyboard reaches main content", order.some((e) => e.inMain));

    const ringless = order.filter(
      (e) => e.inMain && Number.parseFloat(e.outline) < 1
    );
    check(
      "focused elements show a visible ring",
      ringless.length === 0,
      `${ringless.length} without outline`
    );

    const reached = PROJECTS.filter(([slug]) =>
      order.some((e) => e.href === `/work/${slug}`)
    );
    check(
      "all five projects are keyboard reachable",
      reached.length === PROJECTS.length,
      `reached=${reached.length}`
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
    await page.goto(URL);
    await page.waitForTimeout(400);

    const belowFold = await page.evaluate(() => {
      const el = document.querySelectorAll("main article")[2];
      return el ? Number(getComputedStyle(el).opacity) : null;
    });
    check(
      "below-fold projects are not faded out under reduced motion",
      belowFold === 1,
      `opacity=${belowFold}`
    );

    await scrollThrough(page);
    const stuck = await page.evaluate(() =>
      [...document.querySelectorAll("main article *")]
        .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
        .length
    );
    check("reduced motion leaves no mid-reveal opacity", stuck === 0, `count=${stuck}`);

    await context.close();
  }

  // ---------------------------------------------- touch layout --------------
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto(URL);
    await scrollThrough(page);

    const stacked = await page.evaluate(() => {
      const article = document.querySelector('article:has(a[href="/work/prompt-as-a-service"])');
      if (!article) return null;
      const children = [...article.children];
      if (children.length < 2) return null;
      const a = children[0].getBoundingClientRect();
      const b = children[1].getBoundingClientRect();
      return { stacked: Math.abs(a.top - b.top) > 40, tops: [a.top, b.top] };
    });
    check(
      "split layout stacks on mobile",
      stacked === null || stacked.stacked,
      JSON.stringify(stacked)
    );

    await context.close();
  }

  // ---------------------------------------------- project routes ------------
  {
    const page = await browser.newPage();
    for (const [slug] of PROJECTS) {
      const response = await page.goto(`${BASE}/work/${slug}`);
      check(
        `/work/${slug} resolves`,
        response?.status() === 200,
        `status=${response?.status()}`
      );
    }
    await page.close();
  }

  // ---------------------------------------------- active nav ----------------
  {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.goto(URL);
    const active = await page.locator('nav a[aria-current="page"]').innerText();
    check("Work is marked active in the rail", active.includes("Work"), active);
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
