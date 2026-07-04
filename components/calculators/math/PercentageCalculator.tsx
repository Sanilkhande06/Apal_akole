"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

type Mode = "of" | "isWhatPercent" | "change";

export function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [x, setX] = useState("20");
  const [y, setY] = useState("150");

  const result = useMemo(() => {
    const a = parseFloat(x) || 0;
    const b = parseFloat(y) || 0;

    if (mode === "of") return { label: `${a}% of ${b || 0}`, value: (a / 100) * b, suffix: "" };
    if (mode === "isWhatPercent")
      return { label: `${a} as a % of ${b || 0}`, value: b !== 0 ? (a / b) * 100 : 0, suffix: "%" };
    return {
      label: `Change from ${a} to ${b || 0}`,
      value: a !== 0 ? ((b - a) / a) * 100 : 0,
      suffix: "%",
    };
  }, [mode, x, y]);

  return (
    <div className="space-y-6">
      <Segmented
        options={[
          { label: "X% of Y", value: "of" },
          { label: "X is what % of Y", value: "isWhatPercent" },
          { label: "% change", value: "change" },
        ]}
        value={mode}
        onChange={setMode}
      />

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField
            label={mode === "change" ? "From value" : "X"}
            value={x}
            onChange={(e) => setX(e.target.value)}
          />
          <NumberField
            label={mode === "change" ? "To value" : "Y"}
            value={y}
            onChange={(e) => setY(e.target.value)}
          />
        </CardContent>
      </Card>

      <ResultStat
        label={result.label}
        value={`${formatNumber(result.value, 2)}${result.suffix}`}
        highlight
        accent="from-blue-500 to-indigo-500"
      />
    </div>
  );
}
