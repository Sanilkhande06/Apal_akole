"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField, SelectField } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatCurrency } from "@/lib/utils";

const FREQUENCIES = [
  { label: "Annually", value: "1" },
  { label: "Semi-annually", value: "2" },
  { label: "Quarterly", value: "4" },
  { label: "Monthly", value: "12" },
  { label: "Daily", value: "365" },
];

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("10");
  const [frequency, setFrequency] = useState("12");

  const { amount, interest } = useMemo(() => {
    const p = parseFloat(principal) || 0;
    const r = (parseFloat(rate) || 0) / 100;
    const t = parseFloat(years) || 0;
    const n = parseFloat(frequency) || 1;

    const a = p * Math.pow(1 + r / n, n * t);
    return { amount: a, interest: a - p };
  }, [principal, rate, years, frequency]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Principal amount" suffix="₹" value={principal} onChange={(e) => setPrincipal(e.target.value)} min={0} />
          <NumberField label="Annual interest rate" suffix="%" value={rate} onChange={(e) => setRate(e.target.value)} min={0} step="0.1" />
          <NumberField label="Time period" suffix="years" value={years} onChange={(e) => setYears(e.target.value)} min={0} />
          <SelectField label="Compounding frequency" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            {FREQUENCIES.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </SelectField>
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="Maturity value" value={formatCurrency(amount)} highlight accent="from-emerald-500 to-teal-500" />
        <ResultStat label="Interest earned" value={formatCurrency(interest)} />
        <ResultStat label="Principal" value={formatCurrency(parseFloat(principal) || 0)} />
      </ResultGrid>
    </div>
  );
}
