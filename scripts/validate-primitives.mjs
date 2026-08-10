/**
 * UI primitive validation. Drives a real browser against the styleguide.
 *
 *   node scripts/validate-primitives.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const URL = `${BASE}/styleguide`;

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

/**
 * Injected into the page: resolves an element's effective background by walking
 * ancestors until an opaque colour is found, then measures WCAG contrast.
 */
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
    let stack = [];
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

const browser = await chromium.launch();

try {
  // --------------------------------------------------------- theme pairing --
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const response = await page.goto(URL);
    check("/styleguide renders in development", response?.status() === 200, `status=${response?.status()}`);

    const panels = await page.evaluate(() => {
      const read = (theme) => {
        const panel = document.querySelector(`main [data-theme="${theme}"]`);
        return panel ? getComputedStyle(panel).backgroundColor : null;
      };
      return { dark: read("dark"), light: read("light") };
    });
    check(
      "nested theme panels resolve different palettes",
      panels.dark !== null && panels.light !== null && panels.dark !== panels.light,
      JSON.stringify(panels)
    );

    // ------------------------------------------------------------ contrast --
    // Text is sampled from inside both panels, so a primitive that hardcoded a
    // colour for one theme shows up as a failure in the other.
    const contrast = await page.evaluate((helpers) => {
      eval(helpers);
      const results = {};
      for (const theme of ["dark", "light"]) {
        const find = (selector, text) =>
          [...document.querySelectorAll(`main [data-theme="${theme}"] ${selector}`)].find(
            (el) => !text || el.textContent.trim() === text
          );
        const samples = {
          "button primary": find("button", "Get in touch"),
          "button secondary": [...document.querySelectorAll(`main [data-theme="${theme}"] button`)].find(
            (el) => el.textContent.trim() === "Get in touch" && el.className.includes("border-border-strong")
          ),
          "button ghost": [...document.querySelectorAll(`main [data-theme="${theme}"] button`)].filter(
            (el) => el.textContent.trim() === "Get in touch"
          )[2],
          "chip static": find("span", "Design systems"),
          "chip selected": find("button", "Selected"),
          "badge default": find("span", "Enterprise"),
          "badge accent": find("span", "Featured"),
          "arrow link": find("a", "View all work"),
          "section title": find("h2", "Four systems, in depth"),
        };
        for (const [name, element] of Object.entries(samples)) {
          if (element) results[`${theme} · ${name}`] = contrastOf(element);
        }
      }
      return results;
    }, CONTRAST_HELPERS);

    for (const [name, ratio] of Object.entries(contrast)) {
      // 4.5:1 for text; the large section title only needs 3:1 but clears 4.5.
      check(`contrast ${name}`, ratio >= 4.5, `${ratio}:1`);
    }

    // -------------------------------------------------------- touch targets --
    const undersized = await page.evaluate(() => {
      const selector = "button, a[href]";
      return [...document.querySelectorAll(selector)]
        .filter((el) => el.checkVisibility() && !el.closest("header"))
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .filter(({ el, rect }) => {
          // Static chips and badges are not interactive; inline text links are
          // exempt from the 44px rule, but every control here is standalone.
          if (rect.height >= 44) return false;
          return !el.hasAttribute("data-inline");
        })
        .map(({ el, rect }) => `${el.textContent.trim().slice(0, 24)} ${Math.round(rect.height)}px`);
    });
    check("every control is at least 44px tall", undersized.length === 0, undersized.join(", "));

    // ----------------------------------------------------- semantic markup --
    const semantics = await page.evaluate(() => ({
      fakeButtons: document.querySelectorAll('div[role="button"], span[role="button"]').length,
      fakeLinks: document.querySelectorAll('div[role="link"], span[role="link"]').length,
      chipIsButton: document
        .querySelector('main [data-theme="dark"] button[aria-pressed="true"]')
        ?.tagName.toLowerCase(),
      arrowIsAnchor: [...document.querySelectorAll('main [data-theme="dark"] a')]
        .find((el) => el.textContent.trim() === "View all work")
        ?.tagName.toLowerCase(),
      externalRel: [...document.querySelectorAll('main [data-theme="dark"] a[target="_blank"]')].every(
        (el) => (el.getAttribute("rel") ?? "").includes("noreferrer")
      ),
      ruleIsHr: !!document.querySelector('main [data-theme="dark"] hr'),
      metaIsList: !!document.querySelector('main [data-theme="dark"] dl dt'),
    }));
    check("no divs or spans pretending to be controls", semantics.fakeButtons === 0 && semantics.fakeLinks === 0);
    check("filter chip is a button with aria-pressed", semantics.chipIsButton === "button");
    check("arrow link is an anchor", semantics.arrowIsAnchor === "a");
    check("external links carry rel=noreferrer", semantics.externalRel);
    check("rule renders an <hr>", semantics.ruleIsHr);
    check("meta renders a description list", semantics.metaIsList);

    // ----------------------------------------------------------- hover ----- //
    const primary = page.locator('main [data-theme="dark"] button', { hasText: "Get in touch" }).first();
    const restingFill = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);
    await primary.hover();
    await page.waitForTimeout(400);
    const hoverFill = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);
    check("primary button changes fill on hover", restingFill !== hoverFill, `${restingFill} -> ${hoverFill}`);

    const hoverContrast = await page.evaluate((helpers) => {
      eval(helpers);
      const el = [...document.querySelectorAll('main [data-theme="dark"] button')].find(
        (node) => node.textContent.trim() === "Get in touch"
      );
      return contrastOf(el);
    }, CONTRAST_HELPERS);
    check("primary button label stays legible while hovered", hoverContrast >= 4.5, `${hoverContrast}:1`);

    const arrow = page.locator('main [data-theme="dark"] a', { hasText: "View all work" }).first();
    const restingArrow = await arrow.evaluate((el) => getComputedStyle(el.querySelector("span:last-child")).transform);
    await arrow.hover();
    await page.waitForTimeout(500);
    const hoveredArrow = await arrow.evaluate((el) => getComputedStyle(el.querySelector("span:last-child")).transform);
    check("arrow moves on hover", restingArrow !== hoveredArrow, `${restingArrow} -> ${hoveredArrow}`);

    // ------------------------------------------------------------- focus ---- //
    const focus = await page.evaluate(() => {
      const results = {};
      for (const label of ["Get in touch", "View all work"]) {
        const el = [...document.querySelectorAll('main [data-theme="dark"] button, main [data-theme="dark"] a')].find(
          (node) => node.textContent.trim() === label
        );
        el.focus();
        const style = getComputedStyle(el);
        results[label] = { width: style.outlineWidth, offset: style.outlineOffset, style: style.outlineStyle };
      }
      return results;
    });
    for (const [label, ring] of Object.entries(focus)) {
      check(
        `focus ring on "${label}"`,
        ring.width === "2px" && ring.offset === "2px" && ring.style === "solid",
        JSON.stringify(ring)
      );
    }

    const emberRing = await page.evaluate(() => {
      const el = [...document.querySelectorAll('main [data-theme="dark"] button')].find(
        (node) => node.textContent.trim() === "Get in touch"
      );
      el.focus();
      const ring = getComputedStyle(el).outlineColor;
      const fill = getComputedStyle(el).backgroundColor;
      return { ring, fill };
    });
    check(
      "focus ring on the ember fill is not ember",
      emberRing.ring !== emberRing.fill,
      JSON.stringify(emberRing)
    );

    await page.close();
  }

  // ---------------------------------------------------------- no overflow --
  for (const [name, viewport] of Object.entries({
    desktop: { width: 1440, height: 900 },
    tablet: { width: 834, height: 1112 },
    mobile: { width: 390, height: 844 },
  })) {
    const page = await browser.newPage({ viewport });
    await page.goto(URL);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    check(`${name}: no horizontal overflow`, overflow <= 0, `${overflow}px`);
    await page.close();
  }

  // -------------------------------------------------------- reduced motion --
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(URL);

    const arrow = page.locator('main [data-theme="dark"] a', { hasText: "View all work" }).first();
    await arrow.hover();
    await page.waitForTimeout(500);
    const transform = await arrow.evaluate(
      (el) => getComputedStyle(el.querySelector("span:last-child")).transform
    );
    check(
      "arrow does not travel under reduced motion",
      transform === "none" || transform === "matrix(1, 0, 0, 1, 0, 0)",
      transform
    );

    const cardTransition = await page.evaluate(() => {
      const card = document.querySelector('main [data-theme="dark"] .group');
      return card ? getComputedStyle(card).transitionDuration : "missing";
    });
    check(
      "card transitions collapse under reduced motion",
      cardTransition.split(",").every((part) => Number.parseFloat(part) <= 0.001),
      cardTransition
    );

    await context.close();
  }
} finally {
  await browser.close();
}

for (const { name, passed, detail } of results) {
  console.log(`${passed ? "PASS" : "FAIL"}  ${name}${detail && !passed ? `\n        ${detail}` : ""}`);
}
console.log(`\n${results.length - failures}/${results.length} checks passed`);
process.exit(failures > 0 ? 1 : 0);

