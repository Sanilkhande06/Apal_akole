# CalcHub

A fast, ad-free collection of calculators spanning multiple everyday domains — built with Next.js (App Router), TypeScript, and Tailwind CSS. Every calculation runs client-side in the browser: no backend, no tracking, no data leaving your device.

**Live:** https://apal-akole-seven.vercel.app

## Calculators

| Domain | Calculators |
|---|---|
| **Finance** | Loan EMI, Compound Interest, Simple Interest, SIP |
| **Health & Fitness** | BMI, BMR & Calorie (TDEE), Ideal Weight |
| **Math** | Percentage, Quadratic Equation Solver, Statistics (mean/median/mode/std dev) |
| **Conversion** | Unit Converter (length, weight, temperature) |
| **Date & Time** | Age Calculator, Date Difference Calculator |

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router, static generation)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [next-themes](https://github.com/pacocoursey/next-themes) for light/dark mode
- [lucide-react](https://lucide.dev/) for icons
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
app/
  page.tsx                 Home page (server component)
  [category]/[slug]/       Dynamic calculator page, statically generated
  layout.tsx                Root layout, theme provider, nav/footer
components/
  calculators/<category>/  One component per calculator
  ui/                       Shared inputs, cards, result displays
lib/
  categories.ts             Domain metadata (name, icon, color)
  calculators/registry.tsx  Slug -> component + metadata mapping
```

## Adding a new calculator

1. Create the component under `components/calculators/<category>/`.
2. Register it in `lib/calculators/registry.tsx` with a slug, name, description, and icon (any [lucide-react](https://lucide.dev/icons/) icon name).
3. It's automatically routed at `/<category>/<slug>` and listed on the home page — no other wiring needed.

## Deploy

Deploys to [Vercel](https://vercel.com) with zero configuration — it's a standard Next.js app. The framework is pinned explicitly in `vercel.json`.
