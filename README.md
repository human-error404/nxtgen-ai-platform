# Streamline — AI Data Automation Platform Landing Page

Next.js 14 (App Router) + Tailwind CSS. Built solo against the Frontend Battle Phase 1 blueprint.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm run start   # production build
```

## SVGs

`public/svgs/` contains the real provided icon set (14 files, matching every filename in the
asset map). The original files used hardcoded `#000000` fills/strokes — I converted those to
`currentColor` so each icon can inherit color from Tailwind `text-*` classes depending on
where it's placed (e.g. the same chevron renders dark on light sections, light on dark
sections, without needing 14 separate color variants).

`src/components/ui/SvgIcon.tsx` inlines each icon's markup directly into the DOM rather than
loading it via `<img src="icon.svg">`. This is required for `currentColor` to work at all —
an `<img>` renders the SVG in an opaque sub-document where CSS `color` can never reach it. The
files on disk in `public/svgs/` and the markup in `SvgIcon.tsx`'s `ICONS` map are kept in sync
manually; if you ever swap a file again, update the matching entry in that map too.

## Architecture notes

- **Pricing engine** (`src/data/pricingMatrix.ts`, `src/lib/pricing.ts`): single source of
  truth for all prices. Nothing outside these two files contains a hardcoded number.
- **Pricing state isolation** (`src/hooks/usePricingEngine.ts`,
  `src/components/pricing/PriceDisplay.tsx`): `BillingToggle` and `CurrencySwitcher` publish
  a `CustomEvent` on `window`. Each `PriceDisplay` subscribes and mutates its own `ref`'s
  `textContent` directly — no `useState`, no re-render, no parent reflow. Verify by checking
  React DevTools: toggling billing cycle should not re-render `PricingSection` or sibling
  cards, only the three `<span>` text nodes update.
- **Bento ↔ Accordion sync** (`src/components/features/FeaturesSection.tsx`): both
  `BentoGrid` (desktop) and `AccordionList` (mobile) are always mounted; Tailwind's
  `hidden md:block` / `block md:hidden` toggles visibility via CSS only. The shared
  `activeIndex` lives in the parent, so it survives a resize/breakpoint change without
  re-mounting either child.
- **No banned libraries.** No Shadcn, Radix, Framer Motion, or HeadlessUI in `package.json`.
  The 3D hero sphere is pure CSS (radial gradients + keyframe rotation), not `three.js` —
  a deliberate scope cut to avoid an unreviewable WebGL render loop under hackathon time
  pressure.

## Known scope cuts (documented, not accidental)

- Video section uses a styled gradient placeholder with a working hover/play-button overlay,
  not a real embedded video file (no video asset was provided).
- Hero sphere is CSS, not Three.js — see above.
- A testimonial strip (using the otherwise-orphaned `chevron-left`/`chevron-right` assets) was
  added between Stats and Video — it's not in the original section table but uses two assets
  that the asset map assigned to a "testimonial slider" the original spec didn't explicitly
  lay out elsewhere.

## DQ checklist status

- [x] No Shadcn / Radix / Framer Motion / HeadlessUI in `package.json`
- [x] No hardcoded prices outside `pricingMatrix.ts` / `pricing.ts`
- [x] Original code, no scaffolding boilerplate left in
- [ ] Public GitHub repo + live deploy — that part's on you: `git init`, push, deploy to
      Vercel/Netlify (zero-config for Next.js App Router).
