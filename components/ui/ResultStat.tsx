import { cn } from "@/lib/utils";

interface ResultStatProps {
  label: string;
  value: string;
  highlight?: boolean;
  accent?: string;
}

export function ResultStat({ label, value, highlight, accent }: ResultStatProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]",
        highlight && "border-transparent bg-gradient-to-br shadow-lg",
        highlight && accent
      )}
    >
      <div
        className={cn(
          "text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400",
          highlight && "text-white/80"
        )}
      >
        {label}
      </div>
      <div
        className={cn(
          "mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-white",
          highlight && "text-white"
        )}
      >
        {value}
      </div>
    </div>
  );
}

export function ResultGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}
