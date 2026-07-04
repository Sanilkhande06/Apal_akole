"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatCurrency } from "@/lib/utils";

export function SipCalculator() {
  const [monthly, setMonthly] = useState("10000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("10");

  const { futureValue, invested, gains } = useMemo(() => {
    const p = parseFloat(monthly) || 0;
    const annualRate = parseFloat(rate) || 0;
    const n = (parseFloat(years) || 0) * 12;
    const r = annualRate / 12 / 100;

    if (p <= 0 || n <= 0) return { futureValue: 0, invested: 0, gains: 0 };

    const fv = r === 0 ? p * n : p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const totalInvested = p * n;
    return { futureValue: fv, invested: totalInvested, gains: fv - totalInvested };
  }, [monthly, rate, years]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Monthly investment" suffix="₹" value={monthly} onChange={(e) => setMonthly(e.target.value)} min={0} />
          <NumberField label="Expected annual return" suffix="%" value={rate} onChange={(e) => setRate(e.target.value)} min={0} step="0.1" />
          <NumberField label="Investment period" suffix="years" value={years} onChange={(e) => setYears(e.target.value)} min={0} className="sm:col-span-2" />
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="Future value" value={formatCurrency(futureValue)} highlight accent="from-emerald-500 to-teal-500" />
        <ResultStat label="Total invested" value={formatCurrency(invested)} />
        <ResultStat label="Wealth gained" value={formatCurrency(gains)} />
      </ResultGrid>
    </div>
  );
}
