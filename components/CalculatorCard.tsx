import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DynamicIcon } from "./DynamicIcon";
import { Card } from "./ui/Card";
import { CategoryMeta } from "@/lib/categories";

interface CalculatorCardProps {
  slug: string;
  name: string;
  description: string;
  icon: string;
  category: CategoryMeta;
}

export function CalculatorCard({ slug, name, description, icon, category }: CalculatorCardProps) {
  return (
    <Link href={`/${category.id}/${slug}`} className="group block h-full">
      <Card className="h-full transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-slate-900/5 dark:group-hover:shadow-black/30">
        <div className="flex h-full flex-col gap-4 p-5">
          <div className="flex items-start justify-between">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-white shadow-md`}
            >
              <DynamicIcon name={icon} size={20} />
            </span>
            <ArrowUpRight
              size={18}
              className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-300"
            />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
