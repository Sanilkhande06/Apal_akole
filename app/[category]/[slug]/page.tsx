import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalculatorShell } from "@/components/CalculatorShell";
import { getCategory } from "@/lib/categories";
import { calculators, getCalculator } from "@/lib/calculators/registry";

interface PageProps {
  params: { category: string; slug: string };
}

export function generateStaticParams() {
  return calculators.map((c) => ({ category: c.category, slug: c.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const entry = getCalculator(params.category, params.slug);
  if (!entry) return {};
  return {
    title: `${entry.name} — CalcHub`,
    description: entry.description,
  };
}

export default function CalculatorPage({ params }: PageProps) {
  const entry = getCalculator(params.category, params.slug);
  const category = getCategory(params.category);

  if (!entry || !category) notFound();

  const { Component } = entry;

  return (
    <CalculatorShell name={entry.name} description={entry.description} icon={entry.icon} category={category}>
      <Component />
    </CalculatorShell>
  );
}

export const dynamicParams = false;
