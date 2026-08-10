/**
 * Shell + navigation validation. Drives a real browser against the dev server.
 *
 *   node scripts/validate-shell.mjs [baseUrl]
 */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";

const results = [];
let failures = 0;

function check(name, passed, detail = "") {
  results.push({ name, passed, detail });
  if (!passed) failures += 1;
}

const ROUTES = [
  ["/", "Home"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/experience", "Experience"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  laptop: { width: 1024, height: 800 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 },
};

/** The rail nav and the mobile nav share an accessible name; only one is ever visible. */
async function visiblePrimaryNavCount(page) {
  return page.getByRole("navigation", { name: "Primary" }).evaluateAll(
    (nodes) => nodes.filter((node) => node.checkVisibility()).length
  );
}

async function visibleThemeGroupCount(page) {
  return page
    .getByRole("group", { name: "Theme" })
    .evaluateAll((nodes) => nodes.filter((node) => node.checkVisibility()).length);
}

/** Contrast of the selected theme segment's icon against its own fill. */
async function activeSegmentContrast(page) {
  return page.evaluate(() => {
    const channels = (value) => value.match(/[\d.]+/g).slice(0, 3).map(Number);
    const luminance = (rgb) => {
      const [r, g, b] = rgb.map((channel) => {
        const c = channel / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const button = document.querySelector(
      '[role="group"][aria-label="Theme"] button[aria-pressed="true"]'
    );
    const fill = button.querySelector("span");
    const [high, low] = [
      luminance(channels(getComputedStyle(button).color)),
      luminance(channels(getComputedStyle(fill).backgroundColor)),
    ].sort((a, b) => b - a);
    return Math.round(((high + 0.05) / (low + 0.05)) * 100) / 100;
  });
}

const browser = await chromium.launch();

try {
  // ---------------------------------------------------------------- routes --
  {
    const page = await browser.newPage({ viewport: VIEWPORTS.desktop });
    for (const [href, label] of ROUTES) {
      const response = await page.goto(`${BASE}${href}`);
      const current = page.locator('[aria-current="page"]');
      const count = await current.count();
      const text = count === 1 ? await current.innerText() : "";
      check(
        `route ${href} responds and marks "${label}" active`,
        response?.status() === 200 && count === 1 && text.includes(label),
        `status=${response?.status()} activeCount=${count} text=${text.replace(/\s+/g, " ")}`
      );
    }

    const missing = await page.goto(`${BASE}/work/not-a-project`);
    check("unknown case-study slug 404s", missing?.status() === 404, `status=${missing?.status()}`);
    await page.close();
  }

  // ------------------------------------------------------------ responsive --
  for (const [name, viewport] of Object.entries(VIEWPORTS)) {
    const page = await browser.newPage({ viewport });
    await page.goto(`${BASE}/about`);

    const navCount = await visiblePrimaryNavCount(page);
    const themeCount = await visibleThemeGroupCount(page);
    const trigger = page.getByRole("button", { name: /navigation$/i });
    const triggerVisible = await trigger.isVisible().catch(() => false);
    const footerVisible = await page.locator("footer").isVisible();
    const railWide = viewport.width >= 1024;

    check(
      `${name}: ${railWide ? "rail shown, no menu trigger" : "rail hidden, menu trigger shown"}`,
      railWide ? navCount === 1 && !triggerVisible : navCount === 0 && triggerVisible,
      `visiblePrimaryNav=${navCount} trigger=${triggerVisible}`
    );
    // On the rail the theme control is always present; below it, it lives in
    // the menu panel and is only visible while the menu is open.
    check(
      `${name}: theme control is ${railWide ? "in the rail" : "in the closed menu"}`,
      themeCount === (railWide ? 1 : 0),
      `count=${themeCount}`
    );
    check(`${name}: footer present`, footerVisible);

    if (railWide) {
      const railWidth = await page
        .getByRole("navigation", { name: "Primary" })
        .first()
        .evaluate((node) => node.closest("div[class*='border-r']")?.getBoundingClientRect().width ?? 0);
      const expected = viewport.width >= 1280 ? 200 : 180;
      check(
        `${name}: rail is ${expected}px`,
        Math.abs(railWidth - expected) < 1,
        `measured=${railWidth}`
      );
    }

    // Reading mode carries no rail and no footer at any width.
    await page.goto(`${BASE}/work/mobius`);
    const readingNavCount = await visiblePrimaryNavCount(page);
    const readingFooter = await page.locator("footer").count();
    const backLink = page.getByRole("link", { name: "Work" });
    const title = await page.locator("header p").innerText();
    check(
      `${name}: reading mode has no rail, no footer, and a back link`,
      readingNavCount === 0 && readingFooter === 0 && (await backLink.isVisible()),
      `navs=${readingNavCount} footers=${readingFooter}`
    );
    check(`${name}: reading bar shows the project title`, title.trim() === "Unified Canvas", `title=${title}`);

    await page.close();
  }

  // ------------------------------------------------------------ mobile menu --
  {
    const page = await browser.newPage({ viewport: VIEWPORTS.mobile });
    await page.goto(`${BASE}/about`);
    const trigger = page.getByRole("button", { name: "Open navigation" });

    check(
      "menu trigger starts collapsed with aria-controls",
      (await trigger.getAttribute("aria-expanded")) === "false" &&
        (await trigger.getAttribute("aria-controls")) === "mobile-navigation"
    );

    await trigger.click();
    await page.waitForTimeout(500);

    const dialog = page.getByRole("dialog", { name: "Navigation" });
    check("menu opens as a labelled modal dialog", await dialog.isVisible());
    check(
      "aria-expanded flips to true",
      (await trigger.getAttribute("aria-expanded")) === "true"
    );
    check(
      "the dismiss control lives inside the modal boundary",
      await dialog.getByRole("button", { name: "Close navigation" }).isVisible()
    );
    check(
      "focus moves into the dialog on open",
      await page.evaluate(() => {
        const panel = document.getElementById("mobile-navigation");
        return !!panel && panel.contains(document.activeElement);
      })
    );

    const links = await dialog.getByRole("link").allInnerTexts();
    check(
      "menu lists all six routes",
      ROUTES.every(([, label]) => links.some((text) => text.includes(label))),
      links.map((t) => t.replace(/\s+/g, " ")).join(" | ")
    );

    check(
      "the open menu exposes the theme control",
      await dialog.getByRole("group", { name: "Theme" }).isVisible()
    );

    // Every interactive target in the mobile chrome must clear 44px.
    const small = await page.evaluate(() => {
      const container = document.getElementById("mobile-navigation");
      if (!container) return ["panel not found"];
      return [...container.querySelectorAll("a[href], button")]
        .filter((el) => el.checkVisibility())
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .filter(({ rect }) => rect.height < 44 || rect.width < 44)
        .map(({ el, rect }) => `${el.textContent?.trim() || el.ariaLabel} ${Math.round(rect.width)}x${Math.round(rect.height)}`);
    });
    check("all mobile touch targets are at least 44px", small.length === 0, small.join(", "));

    // Focus must not escape the bar + panel while the menu is open.
    let escaped = null;
    for (let i = 0; i < 16; i += 1) {
      await page.keyboard.press("Tab");
      const outside = await page.evaluate(() => {
        const container = document.getElementById("mobile-navigation");
        const active = document.activeElement;
        return container && active && !container.contains(active)
          ? (active.textContent?.trim() || active.ariaLabel || active.tagName)
          : null;
      });
      if (outside) {
        escaped = outside;
        break;
      }
    }
    check("focus is trapped inside the open menu", escaped === null, escaped ?? "");

    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    check("Escape closes the menu", (await page.getByRole("dialog").count()) === 0);
    check(
      "Escape returns focus to the trigger",
      await page.evaluate(
        () => document.activeElement?.getAttribute("aria-controls") === "mobile-navigation"
      )
    );

    // Choosing a route closes the menu and navigates.
    await trigger.click();
    await page.waitForTimeout(500);
    await page.getByRole("dialog").getByRole("link", { name: /Experience/ }).click();
    await page.waitForTimeout(500);
    check(
      "selecting a route navigates and closes the menu",
      new URL(page.url()).pathname === "/experience" && (await page.getByRole("dialog").count()) === 0,
      page.url()
    );
    await page.close();
  }

  // ---------------------------------------------------------------- theme --
  {
    const context = await browser.newContext({ viewport: VIEWPORTS.desktop, colorScheme: "dark" });
    const page = await context.newPage();
    await page.goto(`${BASE}/about`);

    const themeOf = () => page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    check("defaults to dark", (await themeOf()) === "dark", await themeOf());

    const darkContrast = await activeSegmentContrast(page);
    check(
      "selected theme segment clears 3:1 on dark",
      darkContrast >= 3,
      `${darkContrast}:1`
    );

    await page.getByRole("button", { name: "Light theme" }).click();
    await page.waitForTimeout(300);
    check("light applies", (await themeOf()) === "light", await themeOf());

    const lightContrast = await activeSegmentContrast(page);
    check(
      "selected theme segment clears 3:1 on light",
      lightContrast >= 3,
      `${lightContrast}:1`
    );
    check(
      "light is announced as pressed",
      (await page.getByRole("button", { name: "Light theme" }).first().getAttribute("aria-pressed")) === "true"
    );

    await page.reload();
    check("preference persists across reload", (await themeOf()) === "light", await themeOf());

    await page.getByRole("button", { name: "Match system theme" }).click();
    await page.waitForTimeout(300);
    check("system follows an OS dark preference", (await themeOf()) === "dark", await themeOf());

    await page.emulateMedia({ colorScheme: "light" });
    await page.waitForTimeout(300);
    check("system reacts to a live OS change", (await themeOf()) === "light", await themeOf());

    await page.reload();
    check("system preference persists", (await themeOf()) === "light", await themeOf());

    // The control is reachable and operable from the keyboard alone.
    await page.getByRole("button", { name: "Dark theme" }).first().focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(300);
    check("theme control is operable by keyboard", (await themeOf()) === "dark", await themeOf());

    await context.close();
  }

  // ------------------------------------------------------------- keyboard --
  {
    const page = await browser.newPage({ viewport: VIEWPORTS.desktop });
    await page.goto(`${BASE}/about`);
    await page.keyboard.press("Tab");

    const first = await page.evaluate(() => {
      const active = document.activeElement;
      const style = active ? getComputedStyle(active) : null;
      return {
        text: active?.textContent?.trim(),
        outlineWidth: style?.outlineWidth,
        visible: active?.checkVisibility() ?? false,
      };
    });
    check("skip link is the first tab stop", first.text === "Skip to content", first.text ?? "");
    check("skip link becomes visible on focus", first.visible);
    check("focus-visible draws a ring", first.outlineWidth === "2px", first.outlineWidth ?? "");

    const order = [];
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press("Tab");
      order.push(await page.evaluate(() => document.activeElement?.textContent?.trim() || document.activeElement?.ariaLabel || ""));
    }
    check(
      "rail is reachable in document order",
      ROUTES.every(([, label]) => order.some((text) => text.includes(label))),
      order.join(" > ")
    );
    await page.close();
  }

  // -------------------------------------------------------- reduced motion --
  {
    const context = await browser.newContext({
      viewport: VIEWPORTS.desktop,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/about`);

    const durations = await page.evaluate(() => {
      const link = document.querySelector('a[aria-current="page"]');
      const label = link?.lastElementChild;
      return {
        link: getComputedStyle(link).transitionDuration,
        label: getComputedStyle(label).transitionDuration,
      };
    });
    // Browsers may report the collapsed value in exponential notation.
    const isInstant = (value) =>
      value.split(",").every((part) => Number.parseFloat(part) <= 0.001);

    check(
      "CSS transitions collapse under reduced motion",
      isInstant(durations.link) && isInstant(durations.label),
      JSON.stringify(durations)
    );

    await page.getByRole("button", { name: "Light theme" }).click();
    const swapDuration = await page.evaluate(() =>
      getComputedStyle(document.body).transitionDuration
    );
    check("theme swap is not animated under reduced motion", isInstant(swapDuration), swapDuration);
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
