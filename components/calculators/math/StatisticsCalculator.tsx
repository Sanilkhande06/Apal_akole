"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

function parseNumbers(raw: string): number[] {
  return raw
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function computeMode(nums: number[]): string {
  if (nums.length === 0) return "-";
  const counts = new Map<number, number>();
  nums.forEach((n) => counts.set(n, (counts.get(n) || 0) + 1));
  const entries = Array.from(counts.entries());
  const maxCount = Math.max(...entries.map(([, count]) => count));
  if (maxCount === 1) return "None";
  const modes = entries.filter(([, count]) => count === maxCount).map(([n]) => n);
  return modes.map((m) => formatNumber(m)).join(", ");
}

export function StatisticsCalculator() {
  const [raw, setRaw] = useState("4, 8, 15, 16, 23, 42");

  const stats = useMemo(() => {
    const nums = parseNumbers(raw);
    const count = nums.length;
    if (count === 0) return null;

    const sum = nums.reduce((acc, n) => acc + n, 0);
    const mean = sum / count;
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(count / 2);
    const median = count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    const min = sorted[0];
    const max = sorted[count - 1];
    const variance = nums.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0) / count;
    const stdDev = Math.sqrt(variance);

    return {
      count,
      sum,
      mean,
      median,
      mode: computeMode(nums),
      min,
      max,
      range: max - min,
      stdDev,
    };
  }, [raw]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Enter numbers (comma or space separated)
            </span>
            <textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20"
            />
          </label>
        </CardContent>
      </Card>

      {stats ? (
        <ResultGrid>
          <ResultStat label="Mean" value={formatNumber(stats.mean)} highlight accent="from-blue-500 to-indigo-500" />
          <ResultStat label="Median" value={formatNumber(stats.median)} />
          <ResultStat label="Mode" value={stats.mode} />
          <ResultStat label="Std deviation" value={formatNumber(stats.stdDev)} />
          <ResultStat label="Range" value={formatNumber(stats.range)} />
          <ResultStat label="Count" value={String(stats.count)} />
          <ResultStat label="Sum" value={formatNumber(stats.sum)} />
          <ResultStat label="Min" value={formatNumber(stats.min)} />
          <ResultStat label="Max" value={formatNumber(stats.max)} />
        </ResultGrid>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Enter at least one number to see statistics.</p>
      )}
    </div>
  );
}
