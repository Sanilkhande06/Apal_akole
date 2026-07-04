"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField, SelectField } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

const ACTIVITY_LEVELS = [
  { label: "Sedentary (little/no exercise)", value: "1.2" },
  { label: "Light (1-3 days/week)", value: "1.375" },
  { label: "Moderate (3-5 days/week)", value: "1.55" },
  { label: "Active (6-7 days/week)", value: "1.725" },
  { label: "Very active (athlete)", value: "1.9" },
];

export function BmrCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("28");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("65");
  const [activity, setActivity] = useState("1.55");

  const { bmr, tdee } = useMemo(() => {
    const a = parseFloat(age) || 0;
    const h = parseFloat(heightCm) || 0;
    const w = parseFloat(weightKg) || 0;
    const base = 10 * w + 6.25 * h - 5 * a + (gender === "male" ? 5 : -161);
    const value = Math.max(base, 0);
    return { bmr: value, tdee: value * (parseFloat(activity) || 1.2) };
  }, [gender, age, heightCm, weightKg, activity]);

  return (
    <div className="space-y-6">
      <Segmented
        label="Gender"
        options={[
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
        ]}
        value={gender}
        onChange={setGender}
      />

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Age" suffix="years" value={age} onChange={(e) => setAge(e.target.value)} min={0} />
          <NumberField label="Height" suffix="cm" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} min={0} />
          <NumberField label="Weight" suffix="kg" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} min={0} />
          <SelectField label="Activity level" value={activity} onChange={(e) => setActivity(e.target.value)}>
            {ACTIVITY_LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </SelectField>
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat label="BMR" value={`${formatNumber(bmr, 0)} kcal/day`} />
        <ResultStat label="Daily calories (TDEE)" value={`${formatNumber(tdee, 0)} kcal/day`} highlight accent="from-rose-500 to-pink-500" />
      </ResultGrid>
    </div>
  );
}
