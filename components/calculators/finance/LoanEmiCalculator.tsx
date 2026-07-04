"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatCurrency } from "@/lib/utils";

export function LoanEmiCalculator() {
  const [principal, setPrincipal] = useState("1000000");
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("15");

  const { emi, totalPayment, totalInterest } = useMemo(() => {
    const p = parseFloat(principal) || 0;
    const annualRate = parseFloat(rate) || 0;
    const n = (parseFloat(years) || 0) * 12;
    const r = annualRate / 12 / 100;

    if (p <= 0 || n <= 0) return { emi: 0, totalPayment: 0, totalInterest: 0 };

    let monthlyEmi: number;
    if (r === 0) {
      monthlyEmi = p / n;
    } else {
      monthlyEmi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
    const total = monthlyEmi * n;
    return { emi: monthlyEmi, totalPayment: total, totalInterest: total - p };
  }, [principal, rate, years]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Loan amount" suffix="₹" value={principal} onChange={(e) => setPrincipal(e.target.value)} min={0} />
          <NumberField label="Interest rate (annual)" suffix="%" value={rate} onChange={(e) => setRate(e.target.value)} min={0} step="0.1" />
          <NumberField label="Loan tenure" suffix="years" value={years} onChange={(e) => setYears(e.target.value)} min={0} className="sm:col-span-2" />
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="Monthly EMI" value={formatCurrency(emi)} highlight accent="from-emerald-500 to-teal-500" />
        <ResultStat label="Total interest" value={formatCurrency(totalInterest)} />
        <ResultStat label="Total payment" value={formatCurrency(totalPayment)} />
      </ResultGrid>
    </div>
  );
}
