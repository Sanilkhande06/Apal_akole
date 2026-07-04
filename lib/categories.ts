export type CategoryId = "finance" | "health" | "math" | "conversion" | "datetime";

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  accent: string;
}

export const categories: CategoryMeta[] = [
  {
    id: "finance",
    name: "Finance",
    description: "Loans, interest, and investment growth",
    icon: "Landmark",
    gradient: "from-emerald-500 to-teal-500",
    accent: "text-emerald-500",
  },
  {
    id: "health",
    name: "Health & Fitness",
    description: "Body metrics and daily energy needs",
    icon: "HeartPulse",
    gradient: "from-rose-500 to-pink-500",
    accent: "text-rose-500",
  },
  {
    id: "math",
    name: "Math",
    description: "Everyday arithmetic and statistics",
    icon: "Sigma",
    gradient: "from-blue-500 to-indigo-500",
    accent: "text-blue-500",
  },
  {
    id: "conversion",
    name: "Conversion",
    description: "Length, weight, and temperature units",
    icon: "ArrowLeftRight",
    gradient: "from-amber-500 to-orange-500",
    accent: "text-amber-500",
  },
  {
    id: "datetime",
    name: "Date & Time",
    description: "Ages, durations, and date math",
    icon: "CalendarClock",
    gradient: "from-violet-500 to-purple-500",
    accent: "text-violet-500",
  },
];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}
