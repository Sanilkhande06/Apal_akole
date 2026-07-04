"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

export function IdealWeightCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [heightCm, setHeightCm] = useState("170");

  const { devine, hamwi, range } = useMemo(() => {
    const h = parseFloat(heightCm) || 0;
    const inches = h / 2.54;
    const extraInches = Math.max(inches - 60, 0);

    const devineBase = gender === "male" ? 50 : 45.5;
    const devineWeight = h > 0 ? devineBase + 2.3 * extraInches : 0;

    const hamwiBase = gender === "male" ? 48 : 45.5;
    const hamwiWeight = h > 0 ? hamwiBase + 2.7 * extraInches : 0;

    const heightM = h / 100;
    const low = 18.5 * heightM * heightM;
    const high = 24.9 * heightM * heightM;

    return { devine: devineWeight, hamwi: hamwiWeight, range: { low, high } };
  }, [gender, heightCm]);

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
        <CardContent>
          <NumberField label="Height" suffix="cm" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} min={0} />
        </CardContent>
      </Card>

      <ResultGrid>
        <ResultStat
          label="Healthy BMI range"
          value={range.high > 0 ? `${formatNumber(range.low, 1)} - ${formatNumber(range.high, 1)} kg` : "-"}
          highlight
          accent="from-rose-500 to-pink-500"
        />
        <ResultStat label="Devine formula" value={devine > 0 ? `${formatNumber(devine, 1)} kg` : "-"} />
        <ResultStat label="Hamwi formula" value={hamwi > 0 ? `${formatNumber(hamwi, 1)} kg` : "-"} />
      </ResultGrid>
    </div>
  );
}
