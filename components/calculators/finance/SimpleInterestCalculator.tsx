"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatCurrency } from "@/lib/utils";

export function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("5");

  const { interest, total } = useMemo(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) || 0;
    const t = parseFloat(years) || 0;
    const si = (p * r * t) / 100;
    return { interest: si, total: p + si };
  }, [principal, rate, years]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Principal amount" suffix="₹" value={principal} onChange={(e) => setPrincipal(e.target.value)} min={0} />
          <NumberField label="Annual interest rate" suffix="%" value={rate} onChange={(e) => setRate(e.target.value)} min={0} step="0.1" />
          <NumberField label="Time period" suffix="years" value={years} onChange={(e) => setYears(e.target.value)} min={0} className="sm:col-span-2" />
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="Interest amount" value={formatCurrency(interest)} highlight accent="from-emerald-500 to-teal-500" />
        <ResultStat label="Total amount" value={formatCurrency(total)} />
      </ResultGrid>
    </div>
  );
}
