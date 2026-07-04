import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DynamicIcon } from "./DynamicIcon";
import { CategoryMeta } from "@/lib/categories";

interface CalculatorShellProps {
  name: string;
  description: string;
  icon: string;
  category: CategoryMeta;
  children: React.ReactNode;
}

export function CalculatorShell({ name, description, icon, category, children }: CalculatorShellProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href={`/#${category.id}`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={15} />
        All calculators
      </Link>

      <div className="mb-8 flex items-center gap-4">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.gradient} text-white shadow-lg`}
        >
          <DynamicIcon name={icon} size={26} />
        </span>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-wide ${category.accent}`}>{category.name}</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{name}</h1>
        </div>
      </div>

      <p className="mb-6 -mt-4 text-slate-500 dark:text-slate-400">{description}</p>

      {children}
    </div>
  );
}
