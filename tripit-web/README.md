# Tripit — Senior Trips Frontend (T3 Stack)

Production-ready static frontend for **Tripit** (the senior trips side of MK Agency), built with the **T3 Stack** (Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, `@t3-oss/env-nextjs` + Zod) and **motion.dev** (`motion/react`).

## Architecture Highlights

- **Server Components by default.** Every section is a Server Component; `"use client"` lives only on small leaves that genuinely need the browser (`Reveal`, `StaggerGroup`, `CountUp`, `ParallaxLayer`, `SectionLink`, `Navbar`, `RequestTripButton`/modal). Images and copy are passed to those leaves as `children`.
- **Design tokens, not hex codes.** All colours, fonts and the editorial easing live in `src/styles/globals.css` (`@theme`). Components use `bg-surface-base`, `text-ink-muted`, `ease-editorial`… — never `[#0A0A09]`. Every ink step passes WCAG AA on both surfaces.
- **One source of truth.** Section ids (`lib/sections.ts`), headline numbers (`SITE_STATS`), prices and dates (stored as numbers / ISO dates and formatted by `lib/format.ts`), site URL and WhatsApp links (`lib/site.ts`). Display labels like `01`, `EGP 14,500` or `12 – 14 Mar` are derived, never hand-typed twice.
- **Real links for navigation.** `SectionLink` renders `<a href="#id">` and upgrades it to an animated glide (`lib/scroll.ts`); ⌘/Ctrl-click, no-JS, crawlers and screen readers all keep working. Reduced-motion is respected everywhere (CSS, `MotionConfig`, parallax, count-up).
- **Accessible modal.** `useModalA11y` provides focus-on-open, focus trap, Escape, scroll lock and focus restoration.
- **Deterministic scroll-spy.** `useActiveSection` tracks every section crossing a thin band and resolves ties by page order.
- **SEO.** Metadata API, 1200×630 `og.jpg`, `robots.ts`, `sitemap.ts`, and JSON-LD (`TravelAgency`, `WebSite`, destination `TouristTrip`s, upcoming `Event`s with the required `startDate`).
- **Env validation.** `@t3-oss/env-nextjs` + Zod. The WhatsApp number has **no fallback outside `next dev`**, so a build can't ship pointing at a placeholder.
- **Quality gates.** ESLint 9, strict TypeScript (`noUncheckedIndexedAccess`), Prettier + Tailwind class sorting, Vitest, and a GitHub Actions workflow that runs all of them plus the static build.

## Quick Start (Windows PowerShell / VS Code)

```powershell
# 1. Unzip and enter the project folder
cd tripit-web

# 2. Copy the environment template and set your REAL WhatsApp number / domain
Copy-Item .env.example .env.local

# 3. Install dependencies
npm install

# 4. Run the local dev server (Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Static Build

```powershell
# Lint + type-check + format check + tests
npm run check

# Build static output into ./out
npm run build
```

Deploy the generated `out/` folder directly to **Cloudflare Pages**, **Vercel**, or **Netlify**.
