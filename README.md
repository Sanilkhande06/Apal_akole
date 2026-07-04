# CalcHub

A collection of calculators across multiple domains, built with Next.js (App Router), TypeScript, and Tailwind CSS. Every calculation runs client-side in the browser — no backend, no data collection.

## Calculators

- **Finance** — Loan EMI, Compound Interest, Simple Interest, SIP
- **Health & Fitness** — BMI, BMR & Calorie (TDEE), Ideal Weight
- **Math** — Percentage, Quadratic Equation Solver, Statistics (mean/median/mode/std dev)
- **Conversion** — Unit Converter (length, weight, temperature)
- **Date & Time** — Age Calculator, Date Difference Calculator

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding a new calculator

1. Create the component under `components/calculators/<category>/`.
2. Register it in `lib/calculators/registry.tsx` with a slug, name, description, and icon (any [lucide-react](https://lucide.dev/icons/) icon name).
3. It's automatically routed at `/<category>/<slug>` and listed on the home page.

## Deploy

Deploys to [Vercel](https://vercel.com) with zero configuration — it's a standard Next.js app.
