# Reflex Supplements — 2026 Editorial Redesign

A bold, athletic, editorial redesign of **Reflex Supplements** (Canadian sports
nutrition since 1994). The design language is inspired by the motion, oversized
typography and creative-composition philosophy of [sursur.ca](https://sursur.ca)
— reinterpreted for a premium sports-nutrition brand. **All content** (copy,
categories, brands, stores, articles, contact) comes from the live Reflex sites;
nothing about the company is invented.

Built with **Next.js 14 (App Router) · React · TypeScript · Tailwind CSS ·
Framer Motion · Lenis**.

---

## Two ways to view this project

### 1. `preview/index.html` — instant, zero-build live preview ✅
A single self-contained file (inline CSS + vanilla JS) that implements the exact
same design and interactions with **no dependencies and no build step**. This was
the design/QA surface and is the fastest way to see the finished result.

```bash
# from the project root
python3 -m http.server 8123
# then open http://127.0.0.1:8123/preview/index.html
```

> It also opens directly as a `file://`, but serving over HTTP is recommended so
> the fonts/images (Google Fonts + Unsplash) load cleanly. Add `?qa` to force all
> scroll-reveals visible, or `?solo=<sectionId>` to isolate one section.

### 2. The Next.js app — the production stack

```bash
npm install
npm run dev      # http://localhost:3000
# or: npm run build && npm start
```

> ⚠️ **Note:** the environment this was authored in had **no Node.js runtime**, so
> `npm install` / `next build` could not be run here. The code is complete and was
> statically checked (imports, exports, client boundaries), and mirrors the fully
> validated `preview/index.html` 1:1. Run `npm install` on your machine to launch it.

---

## Architecture

```
app/
  layout.tsx        Fonts (next/font: Archivo + Inter), metadata, SmoothScroll, CustomCursor
  page.tsx          Composes the full homepage
  globals.css       The design system (tokens, type scale, section styles, marquee, cursor)
components/
  AnnouncementTicker.tsx   Looping offer ticker (Free Canada-wide shipping over $99)
  Navbar.tsx               Sticky top bar (ticker retracts on scroll) + fullscreen mobile menu
  Hero.tsx                 "Your Best Starts Here." — masked line reveal + image parallax
  GoalExplorer.tsx         "What's Your Goal?" — editorial goal tiles
  ProductCategories.tsx    "Fuel Your Next Workout." — index list + cursor-follow image
  BrandMarquee.tsx         "The Brands You Trust." — dual opposing brand marquees
  ReflexDifference.tsx     "More Than Supplements." — sticky counter + scroll-linked pillars
  BrandStory.tsx           "Since 1994." — story + count-up stats
  LocationFinder.tsx       "Find Your Reflex." — province tabs + real store directory
  ExpertAdvice.tsx         "Get In The Know." — magazine feature + article grid
  FranchiseCTA.tsx         "Live Your Passion." — red statement section + marquee
  Newsletter.tsx           "Get The Inside Scoop." — typographic email capture
  Footer.tsx               Oversized editorial footer → "Your Best Starts Here."
  ui/
    Reveal.tsx        Framer Motion scroll-reveal (respects reduced motion)
    Marquee.tsx       Reusable CSS marquee
    SmoothScroll.tsx  Lenis momentum scrolling
    CustomCursor.tsx  Desktop lagging cursor ring
lib/
  content.ts          Single source of truth for all Reflex content
preview/index.html    Dependency-free live preview (design/QA surface)
```

## Design system

- **Palette:** black `#121212`, warm paper `#F4F1EA`, Reflex red `#E4002B`. Red is
  used strategically for CTAs, accents and one full statement section (Franchising).
- **Type (athletic-editorial):** **Bricolage Grotesque** for the heavy display
  headlines, **Fraunces** high-contrast *serif italic* for the red accent words
  (the grotesque × serif contrast is the signature move), **Hanken Grotesk** for
  body/UI. Fluid `clamp()` scale, headlines up to ~180px, tight leading.
- **Texture:** a fine monochrome film-grain overlay and inset keyline frames on the
  standalone imagery give it a printed-broadsheet feel rather than flat webpage.
- **Motion:** masked line reveals, staggered scroll reveals, marquees, hover image
  scaling, animated arrows, a scroll-linked "difference" counter, count-up stats,
  hero parallax, momentum scrolling, and a desktop cursor. Everything is gated on
  `prefers-reduced-motion`.

## Content sourcing (verified, not invented)

| Section | Source |
| --- | --- |
| Tagline "Your best starts here" | About page hero |
| Best-price pillar (verbatim) | About → "we guarantee to beat any price by 5%" |
| Franchising copy | About → Franchising ("Canada's No.1 Sports Nutrition Franchise") |
| Newsletter copy | Homepage signup block |
| Brands | `reflexsupplements.com/brands-we-carry` |
| 13 store addresses + phones | Contact page store directory |
| Articles | `reflexsupplements.com/expert-advice` |
| Social links | Site footer (Instagram / Facebook / X) |

**Notes on numbers.** The live site states different store counts on different
pages (18 / 20+ / 21). We use the brand's own public "20+ locations" phrasing for
headline stats and list the **13 currently-published stores** with a "new stores
coming soon" note (mirroring the real site). No general phone/email/HQ address is
published by Reflex, so none is invented — each store's local number is provided in
the locator instead.

**Notes on links.** The Shopify store (`shop.reflexsupplements.com`) is currently
offline (HTTP 404), so every shopping link — goal tiles, product categories, "Shop
All", the Search/Cart icons and the footer "Online Store" — falls back to the live
site. Flip `STORE_ONLINE` in `lib/content.ts` to `true` to restore the real
collection deep-links the moment the store is back.

## Imagery

Editorial fitness photography uses royalty-free **Unsplash** URLs, treated
monochrome for brand cohesion. Swap `lib/content.ts` `img()` for self-hosted Reflex
assets in `/public` when available. To use Next.js image optimization, replace the
`<img>` tags with `next/image` (`images.unsplash.com` is already allow-listed in
`next.config.mjs`).

## Accessibility & performance

- Semantic landmarks, labelled sections, keyboard-operable menu (Esc to close),
  visible focus, `aria-live` newsletter status, reduced-motion support throughout.
- `next/font` (no layout shift), lazy images, minimal dependencies.

## License / usage

A design/engineering demonstration. Reflex Supplements branding, copy and store
data belong to Reflex Supplements. Replace placeholder imagery and wire the
newsletter form to your provider before any production use.
