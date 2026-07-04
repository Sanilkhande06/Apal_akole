"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CategoryMeta } from "@/lib/categories";
import { CalculatorEntry } from "@/lib/calculators/registry";
import { CalculatorCard } from "./CalculatorCard";
import { DynamicIcon } from "./DynamicIcon";

interface HomeClientProps {
  categories: CategoryMeta[];
  calculators: CalculatorEntry[];
}

export function HomeClient({ categories, calculators }: HomeClientProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return calculators;
    return calculators.filter(
      (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }, [query, calculators]);

  const grouped = categories.map((category) => ({
    category,
    items: filtered.filter((c) => c.category === category.id),
  }));

  const hasResults = filtered.length > 0;

  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-32 -z-10 flex justify-center blur-3xl"
        >
          <div className="h-72 w-[36rem] bg-gradient-to-tr from-indigo-400 via-violet-400 to-fuchsia-400 opacity-30 dark:opacity-20" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="mb-4 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            {calculators.length} calculators &middot; {categories.length} domains
          </span>
          <h1 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Every calculator you need,{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              in one place
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-500 dark:text-slate-400">
            Finance, health, math, conversions, and dates &mdash; fast, accurate, and free.
            Nothing leaves your browser.
          </p>

          <div className="mx-auto mt-8 max-w-md">
            <div className="relative">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search calculators&hellip;"
                className="w-full rounded-full border border-slate-200 bg-white/90 py-3 pl-11 pr-4 text-base text-slate-900 shadow-sm outline-none backdrop-blur transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:focus:ring-indigo-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-14 px-4 pb-24 sm:px-6">
        {!hasResults && (
          <p className="py-16 text-center text-slate-500 dark:text-slate-400">
            No calculators match &ldquo;{query}&rdquo;.
          </p>
        )}

        {grouped.map(
          ({ category, items }) =>
            items.length > 0 && (
              <section key={category.id} id={category.id} className="scroll-mt-24">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-white shadow-md`}
                  >
                    <DynamicIcon name={category.icon} size={18} />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{category.name}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((calc) => (
                    <CalculatorCard
                      key={calc.slug}
                      slug={calc.slug}
                      name={calc.name}
                      description={calc.description}
                      icon={calc.icon}
                      category={category}
                    />
                  ))}
                </div>
              </section>
            )
        )}
      </main>
    </div>
  );
}
