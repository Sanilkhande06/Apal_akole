"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { FieldWrap } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

function DateInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <FieldWrap label={label}>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20"
      />
    </FieldWrap>
  );
}

export function DateDifferenceCalculator() {
  const [start, setStart] = useState("2026-01-01");
  const [end, setEnd] = useState("2026-12-31");

  const result = useMemo(() => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return null;

    const early = startDate < endDate ? startDate : endDate;
    const late = startDate < endDate ? endDate : startDate;

    const totalDays = Math.round((late.getTime() - early.getTime()) / (1000 * 60 * 60 * 24));

    let years = late.getFullYear() - early.getFullYear();
    let months = late.getMonth() - early.getMonth();
    let days = late.getDate() - early.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(late.getFullYear(), late.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      totalDays,
      weeks: Math.floor(totalDays / 7),
      years,
      months,
      days,
    };
  }, [start, end]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <DateInput label="Start date" value={start} onChange={setStart} />
          <DateInput label="End date" value={end} onChange={setEnd} />
        </CardContent>
      </Card>

      {result ? (
        <ResultGrid>
          <ResultStat
            label="Total difference"
            value={`${result.years}y ${result.months}m ${result.days}d`}
            highlight
            accent="from-violet-500 to-purple-500"
          />
          <ResultStat label="Total days" value={formatNumber(result.totalDays, 0)} />
          <ResultStat label="Total weeks" value={formatNumber(result.weeks, 0)} />
        </ResultGrid>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Enter two valid dates.</p>
      )}
    </div>
  );
}
