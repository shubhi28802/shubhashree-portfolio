# Portfolio Plan — Shubhashree Priyadarshini

**Status:** Planning. No UI written yet. Direction decisions confirmed — see §18.
**Stack verified in this repo:** Next.js `16.3.0` (App Router), React `19.2.8`, TypeScript `5`, Tailwind CSS `4.3.3`, Framer Motion `13.0.0`, Lucide React `1.31.0`.
**Path alias:** `@/*` → `./*` (from `tsconfig.json`).

---

## 1. Visual direction derived from the references

### 1.1 What each reference actually contains

**Reference 1 — dark dashboard portfolio, home view**
A fixed left sidebar (~165px) holds an avatar block with name + role, then three labelled nav groups (unlabelled primary / `RESOURCES` / `CONNECT`), each row carrying an icon, a label, and a right-aligned keyboard shortcut character. A search field is pinned to the sidebar footer. The content column is a separate, slightly lighter panel inset from the viewport with its own scroll. The hero is a two-line headline where line 1 is full-contrast and line 2 drops to a muted grey for its second half — contrast, not color, carries emphasis. Below it: a small button pair (one filled, one outlined-with-icon), then a section eyebrow (`New Drops`) over a 2-up card grid. Cards are dark elevated panels with a 1px border, a ~12px radius, a 16:10 image area, and a compact footer row of title / one-line description / right-aligned price.

**Takeaways:** persistent navigation as product chrome; nav rows that carry metadata (shortcut characters) rather than decoration; contrast-based emphasis in headlines; consistent card anatomy of `visual → title → one line → right-aligned metadata`.

**Reference 2 — same site, scrolled**
Sections are separated by full-width hairline rules and generous vertical space rather than by background color changes. A dense 2-column list of link rows (icon tile + title + category) reads as an index, not as cards — a second, lighter density tier. A horizontal inset panel (newsletter) sits between sections. Then two large equal cards with icon tile → title → description → button. Section headers are consistently `Title` + one muted line beneath.

**Takeaways:** at least three distinct density tiers on one page (large card, small card, list row); hairline rules as the primary section divider; a repeated `SectionHeader` pattern; icon tiles in a fixed small square with a subtle border.

**Reference 3 — sibling template, larger scale**
Same architecture at a bigger type scale: taller nav rows (~44px), icons at ~20px, more padding, a pill-shaped active state with elevated surface plus border. Hero headline is roughly 2× reference 1's, again two-tone with an accent-colored full stop. The hero image is a large edge-to-edge visual with a floating pill badge overlaid at top-left. The sidebar visibly scrolls under a sticky search field with a `/` shortcut.

**Takeaways:** a single active-state treatment (elevated surface + border + full-opacity text) is enough; a warm accent used at punctuation scale is more sophisticated than accent-colored buttons everywhere; badges float over imagery instead of sitting beside it.

**Reference 4 — top-bar variant, hero**
No sidebar. A slim top bar: logomark, 3 nav items, an overflow `···`, and a right-aligned outlined action. Hero sits in deep vertical space with two lines of headline at ~36px and no supporting paragraph at all. Beneath it, a row of three compact "action cards": a muted label on top, a stronger action line under it, and a `··` affordance glyph in the top-right corner that implies hover. Below, an asymmetric split block — image on the left bleeding out of the container, content stacked on the right — with an accent-colored pill badge over a warm-tinted background.

**Takeaways:** three compact metadata cards make a much better hero secondary action than a row of buttons; the `··` corner glyph is a quiet, designed hover affordance; asymmetric image/content splits break the grid without breaking the system.

**Reference 5 — same site, split block in full**
The split block resolved: image left in a rounded container with carousel dots, content right with badge → title → subtitle → inline email capture → a labelled group of chip links, each chip with the same `··` glyph. Chips are ~999px radius while the containing card is ~16px. Content is vertically anchored to the top of the image, not centered.

**Takeaways:** radius is used semantically — full-round for inline/ephemeral things (chips, pills), small radius for structural things (cards, images); a labelled chip cluster is a good way to present secondary links without a list; top-alignment across a split reads more editorial than centering.

### 1.2 Common language across all five

| Property | Observed |
| --- | --- |
| Background | Near-black `#0A0A0B`–`#111` with content on a marginally lighter panel |
| Elevation | Achieved with +4–8% lightness and a 1px border, never with drop shadow |
| Borders | 1px, roughly 8–12% white alpha, present on nearly every surface |
| Radius | ~10–16px structural, 999px for pills only |
| Type | One geometric/neo-grotesque sans, tight tracking on display, 2–3 weights |
| Emphasis | Opacity tiers, not color |
| Accent | A single warm orange, used sparingly (badges, punctuation) |
| Grid | 2-up cards, 3-up compact cards, occasional asymmetric split |
| Section rhythm | Eyebrow + one muted line, hairline rules, large vertical gaps |

### 1.3 Where this portfolio deliberately diverges

The references are commercial templates. Following them faithfully produces a template. These are the specific departures:

1. **Card-uniform → editorially asymmetric.** References resolve everything into equal cards. Selected Work will use varied block sizes and alternating alignment, so the composition itself communicates hierarchy.
2. **Icon-per-nav-row → indexed rail.** Drop decorative icons from the primary nav. Use a two-digit index (`01`–`06`) in mono plus the label, with one active indicator. Fewer marks, more designed. Icons survive only where they are functional (theme, external links, mobile menu).
3. **Greeting hero → statement hero.** Not "Hey, I'm …". A positioning statement about designing AI-powered and data-heavy systems, set at a genuinely oversized display scale, with the two-tone contrast idea retained.
4. **Filler sections → evidence.** No newsletter, no "stack" logo wall, no blog index unless there is real content. Design philosophy and the AI/design-systems section only ship with real writing.
5. **Type as a single voice → three voices.** Sans for interface, mono for metadata and indices, an editorial serif italic for a small number of accent words. This is the strongest single signal that a designer built it.
6. **Accent as decoration → accent as pointer.** The warm accent marks state and directs action — active nav, interactive states, selected metadata, links and CTAs, focus, and at most one editorial word per page. Full rules and density budget in §6.1.

### 1.4 Direction statement

> **Dashboard chrome around an editorial canvas.**
> A quiet, permanently visible product rail on the left establishes "this person builds systems." The content column to its right behaves like a printed feature: oversized display type, asymmetric compositions, large uninterrupted project visuals, and compact monospaced metadata. Depth comes from lightness steps and hairlines, never shadow. Motion is used only to reveal, to respond, and to connect — never to decorate.

### 1.5 Governing principle — the work is the hero

The portfolio must *demonstrate* strong interaction design while keeping the *work* as the visual hero. When craft and content compete for attention, content wins. This principle outranks every other guideline in this document; where a later section conflicts with it, this section governs.

**Visual priority order** — what gets the largest area, the strongest contrast, and the most vertical space, in descending order:

1. Product UI and project screenshots
2. Workflow and system diagrams
3. Case-study artifacts (flows, IA maps, wireframes, specs)
4. Research outputs
5. Data visualization and measurable outcomes
6. Narrative copy
7. Metadata and structural chrome
8. Interface craft (borders, radius, spacing, elevation)
9. Motion

Practical consequences:

- A project visual is never smaller than the block of text describing it.
- No effect may reduce the legibility of a screenshot: no overlays, tints, filters, blurs, low-opacity resting states, or perpetual motion on top of product UI.
- Chrome recedes as content arrives. The rail, metadata rows, and section headers stay quiet by design so the artifacts carry the page.
- If a section has no artifact to show, it is a text section — it does not get a decorative graphic to fill the gap.

**Motion's job** is to guide attention, communicate relationships between elements, and make interactions feel responsive. Motion whose only purpose is spectacle is out of scope, including: looping ambient animation, animated background fields, scroll-hijacking, character-by-character text scrambles, 3D tilt on cards, and anything that animates continuously while the user is reading.

### 1.6 Communicating product-design character

The disciplines below should be legible from the interface itself, not asserted in copy:

| Discipline | How the interface shows it |
| --- | --- |
| Systems thinking | Semantic tokens, one visible component vocabulary reused across every page, consistent card/row/block anatomy |
| Information architecture | The indexed rail, grouped navigation, category taxonomy shared between Work filters and project records |
| Complex workflow design | Case-study block system, the shell/reading mode distinction, dense archive rows that stay scannable |
| AI product design | Precision in language and structure; the AI/design-systems section carries real reasoning, not imagery |
| Data visualization | Outcome metrics rendered as a structured, aligned mono grid rather than as decorative "stat cards" |
| Design systems | The token contract in §6, the radius/border/spacing scales, a `/styleguide` route during build |
| Technical understanding | Monospaced metadata and indices, correct terminology, an honest colophon |

**Explicitly forbidden visual clichés** — these are not stylistic preferences, they are disqualifying for this audience: robot graphics, glowing brains, neural-network or circuit-board backgrounds, generic "AI gradients" (purple-to-cyan meshes, iridescent blobs), chatbot or speech-bubble illustrations, particle fields, floating geometric shapes, and any futuristic decoration that does not depict actual work.

The AI/design-systems section is a **text and diagram** section. If it needs a visual, that visual is a real system diagram from a real project — never an illustration of the concept of AI.

---

## 2. Site architecture

```
/                    Home
/work                Work index (archive + featured + categories)
/work/[slug]         Case study
    /work/mobius
    /work/prompt-as-a-service
    /work/surf-payroll
    /work/ruto
/about               About
/experience          Experience
/resume              Resume (view + download)
/contact             Contact
```

### Two chrome modes via route groups

Navigation is **hybrid** (confirmed): the left rail frames every top-level page, and case studies switch to a slim top bar so long-form reading gets the full column width. Route groups give each mode its own layout without affecting URLs:

```
app/
  layout.tsx                    root: fonts, theme script, providers
  (shell)/
    layout.tsx                  SideRail + content column
    page.tsx                    /
    work/page.tsx               /work
    about/page.tsx              /about
    experience/page.tsx         /experience
    resume/page.tsx             /resume
    contact/page.tsx            /contact
  (reading)/
    layout.tsx                  ReadingBar, centred measure
    work/[slug]/page.tsx        /work/[slug]
  not-found.tsx
  error.tsx
  sitemap.ts
  robots.ts
  opengraph-image.tsx
```

`(shell)/work/page.tsx` and `(reading)/work/[slug]/page.tsx` resolve to sibling URLs under `/work` while living in different groups — legal, since no two groups resolve to the *same* path.

Two consequences to design around, not fight:

- Crossing the group boundary unmounts the rail and mounts the reading bar. That is the intended effect: entering a case study should feel like entering a document. The `viewTransitionName` anchoring described in §13 therefore applies *within* the shell group only.
- The shared-element morph from a `/work` thumbnail to the case-study cover still works across the boundary, because `<ViewTransition>` operates at the document level rather than per layout.

The reading bar carries a back link to `/work`, the project title, and the theme toggle — nothing else.

> Verified against the bundled Next 16 docs: `not-found` and `global-error` render their own document and do **not** inherit the app theme attribute, so `app/not-found.tsx` needs an explicit theme-scoped rule pair in `globals.css` (`html[data-theme='dark'] body`, `html[data-theme='light'] body`).

---

## 3. Page architecture

### Home (`/`)
1. **Hero** — oversized two-tone statement, role/location/availability metadata in mono, one editorial-serif accent word.
2. **Focus row** — three compact metadata cards (adapted from ref 4) naming focus areas, each linking into Work filtered by category. Replaces the usual button pair.
3. **Selected Work** — 3–4 asymmetric project blocks, alternating alignment, mono metadata (year · role · domain). This is the visual centre of the page: project imagery gets the largest area and the strongest contrast of anything on Home, per §1.5.
4. **Design philosophy** — short editorial statement, 2–3 numbered principles. Ships only with real copy.
5. **Experience snapshot** — 3–4 compact rows linking to `/experience`.
6. **AI / Design Systems** — a split block (ref 5 anatomy, reinterpreted) on systems thinking. Text and, if anything, a real system diagram — never conceptual AI imagery (§1.6). Ships only with real content.
7. **Contact CTA** — full-width, oversized, magnetic mail link.

### Work (`/work`)
Page header → category filter chips (client-side, `useState`, no router churn) → featured blocks → the full archive as dense list rows (ref 2's list tier), each row a title / year / domain / arrow.

### Case study (`/work/[slug]`)
Reading mode, no rail. `ReadingBar` (back to Work, project title, theme toggle) → title + one-line summary → a metadata strip (role, timeline, team, platform) → cover visual → **full narrative** across five movements — context, problem, process, system, outcome — built from typed content blocks → next-project link.

All four projects get the full treatment (confirmed). The narrative measure is ~68ch and centred; `image` blocks marked `full`, and any block whose `kind` is `ui` or `diagram`, break out past the measure to the wider container. Content is authored per project; the page renders blocks and hardcodes no copy.

This page has two jobs and no others: **long-form storytelling and project visuals.** Everything else defers to them. No rail at any width, `ReadingBar` as the only chrome, no scroll-triggered effects on artifacts, no decorative section graphics, and no motion while the reader is reading — `Reveal` fires once on entry and never re-triggers. Diagrams and UI captures are placed at the point in the narrative where they are being discussed, not batched into a gallery at the end.

### About, Experience, Resume, Contact
- **About** — intro, philosophy, skills as chip clusters, tools as compact rows.
- **Experience** — vertical timeline with a hairline spine; each entry is role / company / period / impact bullets.
- **Resume** — inline PDF via `<object>` with a download action and an accessible HTML fallback summary.
- **Contact** — oversized email link, LinkedIn, availability status. No form; a form here adds a dependency and a spam surface for no gain.

---

## 4. Component architecture

Reusability tiers. Anything marked **Reusable** is used on 3+ surfaces and justifies abstraction; **Local** components stay next to their page.

### Layout (`components/layout/`) — Reusable
| Component | Notes |
| --- | --- |
| `AppShell` | Grid wrapper for the `(shell)` group: rail + content column. Server Component. |
| `SideRail` | Desktop nav. Indexed rows, grouped sections, footer with theme toggle. Client. |
| `NavItem` | One row: index, label, active indicator. Client (needs `usePathname`). |
| `TopBar` | Mobile/tablet header: wordmark, theme toggle, menu trigger. Client. |
| `ReadingBar` | `(reading)` group header: back link, project title, theme toggle. Client. |
| `MobileNav` | Full-screen overlay nav with staggered entrance. Client. |
| `Footer` | Compact: email, LinkedIn, colophon. Server. |

### Primitives (`components/ui/`) — Reusable
`Button` (`primary` / `outline` / `ghost`), `Chip`, `Card`, `SectionHeader` (title + one muted line), `Eyebrow`, `Meta` (mono metadata row with `·` separators), `Rule` (hairline), `ArrowLink` (label + animated arrow), `ThemeToggle`, `Badge`, `Prose` (typography scope for long-form case-study text).

### Work (`components/work/`) — Reusable across Home, Work, case studies
`ProjectBlock` (asymmetric featured block), `ProjectRow` (dense archive row), `ProjectMeta`, `ProjectCover`, `CategoryFilter`, `NextProject`.

### Motion (`components/motion/`) — see §13

### Theme (`components/theme/`)
`ThemeScript` (inline, pre-paint), `ThemeProvider` (context + persistence), `ThemeToggle` (3-state: Dark / Light / System).

### Explicitly not building
Custom cursor replacement or follower, page-load preloader, scroll-progress bar, marquee, blog engine, CMS, testimonials, "currently listening to" widget, decorative hero graphics, and any of the AI visual clichés listed in §1.6. Each is either a template tell, a maintenance cost, or a credibility cost with the audience this portfolio is for.

---

## 5. Folder structure

```
app/
  layout.tsx
  globals.css
  not-found.tsx
  error.tsx
  sitemap.ts
  robots.ts
  opengraph-image.tsx
  (shell)/
    layout.tsx
    page.tsx
    work/page.tsx
    about/page.tsx
    experience/page.tsx
    resume/page.tsx
    contact/page.tsx
  (reading)/
    layout.tsx
    work/[slug]/page.tsx

components/
  layout/    AppShell, SideRail, NavItem, TopBar, MobileNav, ReadingBar, Footer
  ui/        Button, Chip, Card, SectionHeader, Eyebrow, Meta, Rule,
             ArrowLink, Badge, Prose
  work/      ProjectBlock, ProjectRow, ProjectMeta, ProjectCover,
             CategoryFilter, NextProject
  motion/    MotionProvider, Reveal, RevealGroup, TextReveal, Magnetic, Parallax
  theme/     ThemeScript, ThemeProvider, ThemeToggle

content/
  site.ts          name, role, email, links, availability
  navigation.ts    nav groups and items
  projects.ts      typed project records + case-study blocks
  experience.ts    roles and timeline
  skills.ts        skills and tools

lib/
  cn.ts            className merge (tiny local helper, no dependency)
  motion.ts        durations, easings, shared variants
  theme.ts         theme constants and storage key

types/
  index.ts         Project, CaseStudyBlock, Role, NavItem, Theme

public/
  work/<slug>/     project imagery
  resume.pdf
  og/

docs/
  portfolio-plan.md
```

Rules: content is data, never JSX. Pages compose components and read from `content/`. Only files that need browser APIs carry `'use client'`, and they sit as deep in the tree as possible so pages stay Server Components.

---

## 6. Design token system

Tokens live in `app/globals.css` as CSS custom properties on `[data-theme='dark']` / `[data-theme='light']`, then are exposed to Tailwind v4 through `@theme inline`. Components use Tailwind utilities that resolve to tokens (`bg-surface`, `text-foreground-muted`, `border-border`). No raw hex in components — enforced by review, and by a lint pass before ship.

```css
@import "tailwindcss";

@theme inline {
  --color-background:           var(--background);
  --color-surface:              var(--surface);
  --color-surface-elevated:     var(--surface-elevated);
  --color-foreground:           var(--foreground);
  --color-foreground-secondary: var(--foreground-secondary);
  --color-foreground-muted:     var(--foreground-muted);
  --color-border:               var(--border);
  --color-border-strong:        var(--border-strong);
  --color-accent:               var(--accent);
  --color-accent-foreground:    var(--accent-foreground);
  --color-accent-subtle:        var(--accent-subtle);

  --font-sans:    var(--font-geist-sans);
  --font-mono:    var(--font-geist-mono);
  --font-display: var(--font-editorial);
}
```

Tailwind v4 note: the default `dark:` variant keys off `prefers-color-scheme`, which would ignore an explicit user choice. Since the theme is attribute-driven, redefine the variant once:

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

In practice this is rarely needed, because semantic tokens already resolve per theme — `dark:` should be the exception, not the pattern.

### Token contract

| Token | Meaning |
| --- | --- |
| `--background` | Page canvas |
| `--surface` | Cards, rail, quiet panels |
| `--surface-elevated` | Hover state, active nav, floating elements |
| `--foreground` | Primary text, headlines |
| `--foreground-secondary` | Body copy, descriptions |
| `--foreground-muted` | Metadata, labels, indices, disabled |
| `--border` | Default hairline |
| `--border-strong` | Hover / focus hairline |
| `--accent` | Functional emphasis only — see §6.1 |
| `--accent-foreground` | Text on accent fills |
| `--accent-subtle` | Low-alpha accent wash, selected states and badges |

### 6.1 Accent usage rules

Ember is a **functional accent, not a decorative color**. It marks state and directs action. It is not a brand wash to be sprinkled across sections for visual interest.

**Permitted uses**

| Use | Treatment |
| --- | --- |
| Active navigation | Indicator mark and label color on the current route |
| Important interactive states | Primary CTA, hover/active on primary affordances, animated arrows |
| Selected metadata | Active category filter chip, selected tab or facet |
| Link and CTA emphasis | Inline links in long-form prose, the contact CTA |
| Editorial typography | Occasional — at most one accent word or mark per page |
| Focus states | `focus-visible` ring, where it holds contrast against the surface behind it |

**Prohibited uses**

- Section headings, eyebrows, or every `SectionHeader` on a page
- Icons by default, borders by default, or any large filled area
- Anything overlaid on product screenshots or diagrams
- Gradients, glows, or accent-tinted backgrounds behind content
- More than one accent word per page in editorial typography

**Density budget:** roughly **three to five** accent occurrences visible in any single viewport, counting the active nav indicator. A section with no interactive state and no editorial accent word correctly contains no ember at all. That restraint is what makes the accent read as meaningful when it does appear.

**Focus-state caveat:** on `--accent-subtle` fills and on the ember CTA itself, an ember focus ring loses contrast against its own background. Those cases fall back to a `--foreground` ring at the same width and offset, so focus visibility never depends on the accent alone.

---

## 7. Typography system

### Roles

| Role | Family | Source | Used for |
| --- | --- | --- | --- |
| Interface / body | **Geist** | already installed | Everything by default |
| Metadata | **Geist Mono** | already installed | Nav indices, years, roles, labels, eyebrows |
| Editorial accent | **Instrument Serif Italic** | `next/font/google`, one new font | 1–2 words per page, section numerals |

One added font, loaded as a variable font with `display: 'swap'` and exposed as `--font-editorial`. The serif italic is the entire "editorial" signal — used more than twice per screen it becomes decoration.

### Scale (fluid, `clamp()` against a 390 → 1440 viewport)

| Token | Clamp | Weight / tracking | Use |
| --- | --- | --- | --- |
| `display-xl` | `clamp(3rem, 8vw, 7.5rem)` | 500 / `-0.04em` | Home hero |
| `display-lg` | `clamp(2.5rem, 5.5vw, 4.5rem)` | 500 / `-0.035em` | Page + case-study titles |
| `display-md` | `clamp(2rem, 3.5vw, 3rem)` | 500 / `-0.03em` | Contact CTA, big pull quotes |
| `heading-lg` | `clamp(1.5rem, 2.2vw, 2rem)` | 500 / `-0.02em` | Section titles |
| `heading-sm` | `1.125rem` | 500 / `-0.01em` | Card and row titles |
| `body-lg` | `clamp(1rem, 1.2vw, 1.25rem)` | 400 / `0` / lh 1.6 | Lead paragraphs |
| `body` | `1rem` | 400 / `0` / lh 1.65 | Default |
| `body-sm` | `0.875rem` | 400 / lh 1.6 | Descriptions |
| `meta` | `0.75rem` | mono 400 / `0.06em` / uppercase | Metadata, eyebrows |
| `meta-xs` | `0.6875rem` | mono 400 / `0.08em` / uppercase | Nav indices, badges |

Rules: display tracking is always negative and tightens as size grows; mono is always uppercase with positive tracking; body copy caps at ~68ch; no font weight above 600 anywhere.

---

## 8. Dark theme tokens (default)

Warm-neutral charcoal — never pure black, which flattens elevation and kills the warmth the accent depends on.

```css
[data-theme='dark'] {
  --background:           #0B0B0C;
  --surface:              #111112;
  --surface-elevated:     #191919;
  --foreground:           #F4F2EF;  /* warm off-white */
  --foreground-secondary: #A8A5A0;
  --foreground-muted:     #6B6862;
  --border:               rgba(244, 242, 239, 0.09);
  --border-strong:        rgba(244, 242, 239, 0.16);
  --accent:               #E2643C;
  --accent-foreground:    #0B0B0C;
  --accent-subtle:        rgba(226, 100, 60, 0.14);
  color-scheme: dark;
}
```

`--foreground` on `--background` ≈ 16.5:1. `--foreground-secondary` ≈ 7.3:1. `--foreground-muted` ≈ 3.6:1 — reserved for non-essential metadata at ≥12px, never for meaningful body copy.

---

## 9. Light theme tokens

Designed independently, not inverted. Warm paper, deeper surfaces at the *bottom* of the elevation stack rather than the top, and a darkened accent so it stays legible on light ground.

```css
[data-theme='light'] {
  --background:           #F6F4EF;  /* warm off-white */
  --surface:              #FFFFFF;
  --surface-elevated:     #FFFFFF;
  --foreground:           #16150F;
  --foreground-secondary: #4E4B44;
  --foreground-muted:     #817D74;
  --border:               rgba(22, 21, 15, 0.12);
  --border-strong:        rgba(22, 21, 15, 0.22);
  --accent:               #C24E28;  /* same hue family, darkened for contrast */
  --accent-foreground:    #FFFFFF;
  --accent-subtle:        rgba(194, 78, 40, 0.10);
  color-scheme: light;
}
```

Deliberate asymmetries:
- Dark elevates by getting **lighter**; light elevates by going **whiter and cleaner** against warm paper.
- Light needs stronger borders (12%/22% vs 9%/16%) because low-alpha dark hairlines disappear on paper.
- The accent shifts from `#E2643C` to `#C24E28` — same ember family, ~4.8:1 on the light background vs ~1.9:1 if reused unchanged.

---

## 10. Spacing system

4px base unit; Tailwind's default scale is already 4px-based, so no override needed. Layout constants:

| Token | Value | Use |
| --- | --- | --- |
| Rail width | `260px` desktop, `220px` at `lg` | `SideRail` |
| Content max width | `1120px` | Content column |
| Gutter | `24px` mobile → `40px` tablet → `64px` desktop | Page padding |
| Section gap | `clamp(6rem, 12vh, 10rem)` | Between home sections |
| Block gap | `clamp(3rem, 6vh, 5rem)` | Within a section |
| Element gap | `24px` | Between related elements |
| Tight gap | `8px` / `12px` | Label to value, icon to text |
| Grid gutter | `24px` | Between cards |

Vertical rhythm is the primary tool for editorial feel. Sections are separated by whitespace and a hairline, never by a background color change.

---

## 11. Radius system

Semantic, not decorative. Small structural radii, full-round only for ephemeral pills.

| Token | Value | Applies to |
| --- | --- | --- |
| `radius-xs` | `4px` | Inputs, small tiles, focus outline offset |
| `radius-sm` | `8px` | Buttons, badges, icon tiles |
| `radius-md` | `12px` | Cards, panels, nav active state |
| `radius-lg` | `16px` | Large project visuals, split blocks |
| `radius-full` | `999px` | Chips, avatar, status dot |

Nested surfaces subtract: a `12px` card containing an image uses `8px` on the image so the curves stay concentric.

---

## 12. Border system

Borders are the depth system. No `box-shadow` anywhere except one soft ambient shadow on the mobile nav overlay.

- Default: `1px solid var(--border)` on cards, the rail, panels, and inputs.
- Hover: transition to `var(--border-strong)` over 200ms; do not animate border-width.
- Dividers: `Rule` renders a `1px` `--border` line, full content width, with `clamp(3rem, 6vh, 5rem)` clearance.
- Focus: `2px` `--accent` ring at `2px` offset via `focus-visible`, never removed.
- The content column carries a single left hairline against the rail; that one line is what makes the layout read as an application.

---

## 13. Motion system

### 13.1 What motion is for

Three jobs, and nothing else:

1. **Guide attention** — reveal content in reading order as it enters the viewport.
2. **Communicate relationships** — show that one element came from, belongs to, or leads to another.
3. **Confirm responsiveness** — acknowledge input immediately so the interface feels direct.

Anything that serves none of these three is spectacle and is out of scope, per §1.5. Motion never competes with a screenshot or a diagram for attention.

### 13.2 Tokens (this is the entire foundation-phase deliverable)

Central tokens in `lib/motion.ts` so nothing is tuned ad hoc:

```ts
export const duration = { fast: 0.2, base: 0.4, slow: 0.7, reveal: 0.9 };
export const ease = {
  out:   [0.22, 1, 0.36, 1],   // primary — reveals, hovers
  inOut: [0.65, 0, 0.35, 1],   // symmetric — overlays
};
export const distance = { rise: 16, slide: 12, magnet: 8, parallax: 40 };
```

Every animated distance stays under 24px (parallax excepted, and capped at 40px). Big travel reads as a template; small travel with long easing reads as premium.

### 13.3 Scope by phase

The animation system is **deliberately under-built at foundation**. Motion tuned against placeholder boxes gets retuned once real screenshots exist, so building it early is wasted work. Phase 5 ships tokens, principles, and the two primitives that carry structure — nothing more.

**Foundation phase (phase 5) — build now**

| Primitive | Why it earns a file now |
| --- | --- |
| **`Reveal`** | Scroll-triggered fade + ≤16px rise via `useInView({ once: true, amount: 0.3 })`. Needed by every section on every page. |
| **`RevealGroup`** | Parent that passes an index through `custom` so children compute their own delay. Covers all staggering. |
| **`MotionProvider`** | `<MotionConfig reducedMotion="user">` plus the reduced-motion contract. Must exist before any animation does. |

Everything else at foundation is a **CSS transition on a token** — hover, focus, border, and color changes. `Hover` is not a primitive; mounting a motion component per interactive element is more expensive and less reliable than a 200ms CSS transition.

**Deferred until real content and project visuals exist**

| Deferred | Gate |
| --- | --- |
| `TextReveal` | Needs the final hero copy to break lines correctly |
| `Magnetic` | Needs the final CTA and button geometry |
| `Parallax` | Needs real project images; offsets are meaningless against placeholder blocks |
| `<ViewTransition>` page transitions | Phase 10, after the pages exist |
| Shared-element cover morph | Needs real covers on both `/work` and `/work/[slug]` |

**Not building at all:** custom cursor systems, cursor followers, magnetic cursors, preloaders, scroll-progress bars, scroll-hijacking, ambient/looping background animation, and character-level text effects.

### Staggering — a real API gotcha in this version
Framer Motion 13 deprecates `staggerChildren` in favour of `delayChildren: stagger(interval)`, and while `stagger` exists at runtime it is **not present in `framer-motion`'s type declarations** (verified against `node_modules`). To stay typed and non-deprecated, `RevealGroup` will pass an index via `custom` and each child will compute `delay: index * 0.06` in a variant function. No deprecated calls, no untyped imports.

### Page transitions — deferred to phase 10, and here is the decided approach

**Not implemented during foundation.** Recorded here so the decision does not get relitigated later.

The bundled Next 16 docs confirm React's `<ViewTransition>` works in the App Router with no configuration, and `<Link transitionTypes={[...]}>` tags navigations. That is the right tool when the time comes: `AnimatePresence` exit animations are unreliable across App Router navigations, whereas `<ViewTransition>` is native, cheaper, and gives shared-element morphing for free.

Intended scope at phase 10, kept minimal: a subtle crossfade plus ≤12px directional slide between routes; the `SideRail` gets a `viewTransitionName` with its animation suppressed so it stays anchored; project covers get matching `name` props on `/work` and `/work/[slug]` so a thumbnail morphs into the case-study cover. `::view-transition { pointer-events: none; }` keeps the page clickable mid-transition.

The cover morph is the one shared-element transition worth building, because it does real work — it tells the user the case study they opened is the project they clicked. Any further shared-element choreography is spectacle and is out of scope. If it does not survive review against real content, it gets cut rather than tuned.

### Theme transition
On toggle, set a `data-theme-changing` attribute for 300ms that enables a `background-color`/`color` transition on `html` and `body`, then remove it. Transitioning colors globally at all times makes every hover feel laggy.

### Cursor
No cursor replacement, no cursor follower, no magnetic cursor, at any phase. The system cursor is a strong accessibility and familiarity default, and replacing it is the most recognisable "designer template" tell there is. The affordance it usually buys is delivered instead by the reinterpreted `··` corner glyph from references 4/5: a small mono mark that shifts and takes the accent on hover. Same intent, zero accessibility cost, and it works on touch.

### Reduced motion
Three layers, established at foundation and applied to everything added later:
1. `<MotionConfig reducedMotion="user">` at the root — Framer drops transform/layout animation, keeps opacity.
2. `useReducedMotion()` inside any pointer- or scroll-driven primitive (`Magnetic`, `Parallax` when they ship) to disable them outright rather than shorten them.
3. A global CSS block collapsing `::view-transition-*` animation durations to `0s`, plus `transition-duration: 0.01ms` under `prefers-reduced-motion: reduce`.

Reduced motion is a foundation-phase deliverable even though most primitives are deferred, so nothing can ship later without it.

---

## 14. Responsive strategy

| Range | Layout |
| --- | --- |
| `< 768px` | `TopBar` + full-screen `MobileNav`. Single column. Project blocks stack: visual, then metadata, then title. Hero drops to `clamp` floor. |
| `768–1023px` | `TopBar` retained. 2-up card grids. Asymmetric blocks become symmetric splits. |
| `1024–1279px` | `SideRail` appears at `220px`. Content column takes the remainder. |
| `≥ 1280px` | Full composition: `260px` rail, `1120px` content max-width, asymmetry fully active. Parallax only once it ships (§13.3). |

Case studies are the exception at every width: the `(reading)` group never shows a rail, so `ReadingBar` is the only chrome from mobile through desktop, and the narrative column stays at a ~68ch measure regardless of viewport. This keeps the reading experience identical across devices and makes the shell/reading distinction a deliberate signal rather than a breakpoint artifact.

Mobile-specific behaviour: parallax off below `1024px` (fights momentum scrolling); `Magnetic` is pointer-only via `(hover: hover) and (pointer: fine)`; hover-only affordances always have a visible resting state; touch targets ≥44px; the case-study metadata strip becomes a horizontally scrollable mono row.

---

## 15. Accessibility strategy

- Semantic landmarks: one `<nav>`, one `<main>`, `<footer>`; headings descend without skipping.
- Nav rows are real `<Link>`s. The active row carries `aria-current="page"`.
- Visible `focus-visible` ring on every interactive element, `2px --accent` at `2px` offset. Skip link to `#main` as the first focusable element.
- Contrast: body text ≥4.5:1 in both themes; `--foreground-muted` is confined to ≥12px non-essential metadata; the accent is darkened in light mode specifically to hold ratio.
- `MobileNav` traps focus, closes on `Escape`, restores focus to the trigger, and sets `aria-expanded` / `aria-controls`.
- The theme toggle is a 3-state control announcing "Theme: Dark / Light / System", not an unlabelled icon.
- Motion respects `prefers-reduced-motion` at all three layers in §13; nothing is revealed *only* by animation, so content remains readable if JS fails.
- Every project image carries descriptive alt text authored per image in `content/projects.ts`. Decorative visuals get `alt=""`.
- Resume page provides an HTML summary alongside the embedded PDF.
- `color-scheme` is declared per theme so form controls and scrollbars follow.

---

## 16. Image and content structure

### Content model (`types/index.ts`)

```ts
type Category = 'ai-products' | 'workflow-systems' | 'enterprise-saas'
              | 'conversational-ai' | 'data-products' | 'design-systems';

/** Drives visual weight per §1.5. `ui` and `diagram` get the largest treatment. */
type ArtifactKind = 'ui' | 'diagram' | 'artifact' | 'research' | 'data' | 'photo';

/** Content that has not been supplied yet. Never fabricated to fill a field. */
type Todo = { __todo: string };
type Provided<T> = T | Todo;

interface Project {
  slug: string;
  title: string;
  tagline: Provided<string>;
  categories: Category[];
  year: Provided<string>;
  role: Provided<string>;
  timeline: Provided<string>;
  team?: string;
  platform?: string[];
  cover: Provided<ImageRef>;
  featured: boolean;
  order: number;
  status: 'todo' | 'draft' | 'ready';
  caseStudy?: CaseStudyBlock[];
}

interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: ArtifactKind;
}

type CaseStudyBlock =
  | { type: 'section'; eyebrow: string; title: string; body: string[] }
  | { type: 'image'; image: ImageRef; caption?: string; full?: boolean }
  | { type: 'imagePair'; images: [ImageRef, ImageRef]; caption?: string }
  | { type: 'quote'; text: string; attribution: string; source: string }
  | { type: 'list'; title: string; items: string[] }
  | { type: 'metrics'; items: { label: string; value: string; note?: string }[] }
  | { type: 'todo'; note: string };
```

The case study page renders a `switch` over block types. Adding a project means adding a data record — never a new page component.

`ArtifactKind` exists so the renderer can enforce §1.5 automatically: `ui` and `diagram` default to full-bleed within the container, `research` and `artifact` to the content measure, `photo` to the smallest treatment. Visual hierarchy becomes a property of the data rather than a per-page decision.

### Image handling
- `next/image` throughout, explicit `width`/`height` from the source file to reserve layout space.
- `priority` on the home hero visual and each case-study cover; everything else lazy.
- `sizes` declared per context so the rail's fixed width is accounted for.
- Storage: `public/work/<slug>/cover.<ext>`, `public/work/<slug>/01-*.<ext>`.
- Treatment: `radius-lg` container, `overflow-hidden`, a 1px inset border, and a very slight scale-up on hover (`1.02`, 700ms, ease-out) with the container clipping — the container never moves.
- No filters, duotone, tints, overlays, or gradient scrims over product UI or diagrams. Screenshots must stay pixel-legible; that legibility is the credibility.
- Source assets at 2× display width. A diagram that is unreadable at its rendered size gets its own full-width block rather than being shrunk into a grid.
- Diagrams should be supplied as SVG where possible so they stay sharp and legible in both themes. If a diagram is theme-specific (light-background export), it sits on a neutral `--surface` plate rather than being inverted.

### 16.3 Content integrity

**Nothing about the work is invented.** No metrics, clients, employers, responsibilities, dates, research findings, business outcomes, testimonials, or user quotes will be written, approximated, or "placeheld" with plausible-looking values. This applies to everything I generate, including examples inside components and any demo data.

Where content has not been supplied yet, the plan uses an explicit marker instead:

```ts
const TODO = (note: string): Todo => ({ __todo: note });

// Example shape only — no real values asserted.
tagline: TODO('One-line tagline for Mobius'),
year:    TODO('Project year'),
```

Rules for placeholders:

- Every placeholder is visibly marked in the UI during development — a mono `TODO` chip in the accent-subtle wash — so an unfilled field can never quietly ship looking like real content.
- A `todo` case-study block renders as a labelled gap, not as filler prose.
- `status: 'todo' | 'draft'` projects are excluded from production builds by default, so an incomplete case study is unreachable rather than half-published.
- The `metrics` block ships **only** with numbers you supply. If no metrics are provided, the outcome section is narrative-only; there is no fallback to invented figures or vague ones like "significantly improved."
- `quote` requires both `attribution` and `source` as non-optional fields, precisely so an unattributed quote cannot be authored.
- Lorem ipsum is not used anywhere, including the `/styleguide` route — it uses labelled structural text so no one mistakes it for copy.

**Assets needed before build:** cover images for the four projects, case-study imagery (UI, diagrams, artifacts, research outputs), `resume.pdf`, an optional portrait, and a favicon/OG mark.

---

## 17. Implementation sequence

Each phase ends in a working, reviewable state.

| # | Phase | Deliverable |
| --- | --- | --- |
| 1 | **Foundation** | Rewrite `globals.css` with both token sets, `@theme inline`, base layer, focus/reduced-motion rules. Add the editorial font. Update root layout metadata. Nothing visual to review yet, but everything downstream depends on it. |
| 2 | **Theme system** | `ThemeScript` (pre-paint, per Next 16 guidance), `ThemeProvider`, 3-state `ThemeToggle`, `localStorage` persistence, `useLayoutEffect` re-apply for the dev Strict Mode remount. Verified with a temporary swatch page. |
| 3 | **Shell + navigation** | Both route groups and their layouts. `AppShell`, `SideRail`, `NavItem`, `TopBar`, `MobileNav`, `ReadingBar`, `Footer`. Route stubs for all six pages plus one case-study stub, so both chrome modes and the transition between them are real. This is the first look at the direction. |
| 4 | **UI primitives** | `Button`, `Chip`, `Card`, `SectionHeader`, `Eyebrow`, `Meta`, `Rule`, `ArrowLink`, `Badge`. Reviewed on a throwaway `/styleguide` route. |
| 5 | **Motion foundation only** | `lib/motion.ts` tokens, `MotionProvider`, `Reveal`, `RevealGroup`, and the three-layer reduced-motion contract. **Nothing else.** `TextReveal`, `Magnetic`, and `Parallax` are deliberately deferred per §13.3 — tuning them against placeholder boxes is work that gets thrown away once real screenshots land. |
| 6 | **Content layer** | `types/`, `content/site.ts`, `navigation.ts`, `projects.ts`, `experience.ts`, `skills.ts` — populated with **your real content**, with `TODO()` markers per §16.3 for anything still outstanding. Nothing invented. |
| 7 | **Home** | Hero, focus row, Selected Work, philosophy, experience snapshot, AI/systems block, contact CTA. Only sections with real content ship; a section without content is omitted, not filled. |
| 8 | **Work + case studies** | `/work` index with filtering, the block-based `/work/[slug]` renderer honouring `ArtifactKind` sizing, `NextProject`. Long-form storytelling and project visuals are the whole deliverable here. |
| 9 | **Remaining pages** | About, Experience, Resume, Contact. |
| 10 | **Motion pass — against real content** | Now that artifacts exist: `TextReveal` on the final hero copy, `Magnetic` on the final CTA geometry, `Parallax` on real project imagery. Each is judged against §1.5 and cut if it competes with the work rather than serving it. |
| 11 | **View transitions** | `<ViewTransition>` wrappers, `transitionTypes` on links, the cover morph between `/work` and `/work/[slug]`, anchored rail. Minimal scope per §13. |
| 12 | **Polish + audit** | Metadata and OG images, sitemap/robots, `not-found`/`error` theming, Lighthouse, keyboard walkthrough, contrast verification, accent-density check against §6.1, reduced-motion pass, a sweep for any remaining `TODO()` markers, real-device check. |

**Blocking on you before phase 6:** project write-ups, imagery, the experience timeline, and `resume.pdf`.

Phases 10 and 11 are intentionally last. Motion is the final layer applied over finished content, never the scaffolding the content gets fitted into.

---

## 18. Confirmed decisions

| Decision | Resolution |
| --- | --- |
| **Accent** | Ember — `#E2643C` dark, `#C24E28` light. Tokens in §8 and §9 are final. |
| **Typography** | Geist (interface) + Geist Mono (metadata) + Instrument Serif Italic (1–2 accent words per page). One added font. §7 is final. |
| **Navigation** | Hybrid. Left rail on all top-level pages, `ReadingBar` on case studies, implemented with the `(shell)` / `(reading)` route groups in §2. |
| **Case-study depth** | Full narrative for all four projects: context, problem, process, system, outcome. |

## 19. What I need from you

Phases 1–5 can proceed on the confirmed direction alone. Phase 6 onward is blocked on real content — I will not invent any of it:

- **Per project** (Mobius, Prompt-as-a-Service, Surf Payroll, RUTO): one-line tagline, year, your role, timeline, team size/shape, platform, and the five narrative movements.
- **Imagery**: a cover per project plus in-case-study visuals, ideally at 2× the display width.
- **Experience**: roles, companies, periods, and impact points.
- **Writing**: the design philosophy statement and the AI/design-systems position. These two sections stay unbuilt until the copy exists.
- **Files**: `resume.pdf`, an optional portrait, a favicon/OG mark.

Anything not supplied becomes a visible `TODO()` marker under §16.3 rather than an invented value. Metrics in particular: if you have no numbers you can share for a project, say so and the outcome section stays narrative-only — that is a better outcome than a fabricated figure, and a reviewer will spot the difference.

---

## 20. Amendments to the approved plan

Recorded so the reasoning behind each constraint survives.

| # | Amendment | Where it landed |
| --- | --- | --- |
| 1 | **Content-first visual hierarchy.** The work is the visual hero; a nine-level priority order now governs area, contrast, and space, and outranks the rest of the document on conflict. | New §1.5; applied in §3 (Home, case study), §16 (`ArtifactKind`), §17 |
| 2 | **Accent is functional, not decorative.** Permitted and prohibited uses enumerated, plus a 3–5-per-viewport density budget and a focus-ring contrast fallback. | New §6.1; §1.3 item 6 and the §6 token contract now point to it |
| 3 | **Content accuracy.** Nothing about the work is invented. Explicit `TODO()` markers, `status` gating, mandatory quote attribution, no fallback metrics, no lorem ipsum. | New §16.3; content model in §16 |
| 4 | **Product-design character without clichés.** A discipline-to-interface mapping, and a named ban on robots, glowing brains, circuit boards, AI gradients, chatbot illustrations, and futuristic decoration. | New §1.6; §4 "Explicitly not building" |
| 5 | **Animation scope reduced at foundation.** Phase 5 now ships tokens, principles, `Reveal`, `RevealGroup`, and reduced motion only. `TextReveal`, `Magnetic`, `Parallax`, view transitions, and the cover morph are gated on real content. | §13 restructured into §13.1–13.3; §17 phases 5, 10, 11 |
| 6 | **Case-study reading experience reaffirmed and tightened.** Two jobs only — storytelling and visuals — with no effects on artifacts and no motion during reading. | §3 case study; §14 |
| 7 | **All prior decisions preserved.** Ember accent, Geist / Geist Mono / Instrument Serif Italic, dark default with light and system, hybrid navigation, case-study reading mode, Framer Motion, and the Next.js architecture are unchanged. | §18 unchanged |
