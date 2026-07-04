"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

function bmiCategory(bmi: number) {
  if (bmi <= 0 || !Number.isFinite(bmi)) return "-";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export function BmiCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("65");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("7");
  const [weightLb, setWeightLb] = useState("143");

  const bmi = useMemo(() => {
    if (unit === "metric") {
      const h = (parseFloat(heightCm) || 0) / 100;
      const w = parseFloat(weightKg) || 0;
      if (h <= 0) return 0;
      return w / (h * h);
    }
    const totalInches = (parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0);
    const w = parseFloat(weightLb) || 0;
    if (totalInches <= 0) return 0;
    return (703 * w) / (totalInches * totalInches);
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLb]);

  return (
    <div className="space-y-6">
      <Segmented
        options={[
          { label: "Metric", value: "metric" },
          { label: "Imperial", value: "imperial" },
        ]}
        value={unit}
        onChange={setUnit}
      />

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {unit === "metric" ? (
            <>
              <NumberField label="Height" suffix="cm" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} min={0} />
              <NumberField label="Weight" suffix="kg" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} min={0} />
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <NumberField label="Height (ft)" value={heightFt} onChange={(e) => setHeightFt(e.target.value)} min={0} />
                <NumberField label="Height (in)" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} min={0} />
              </div>
              <NumberField label="Weight" suffix="lb" value={weightLb} onChange={(e) => setWeightLb(e.target.value)} min={0} />
            </>
          )}
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="Your BMI" value={bmi > 0 ? formatNumber(bmi, 1) : "-"} highlight accent="from-rose-500 to-pink-500" />
        <ResultStat label="Category" value={bmiCategory(bmi)} />
      </ResultGrid>
    </div>
  );
}
