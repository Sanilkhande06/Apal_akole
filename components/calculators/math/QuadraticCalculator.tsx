"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

export function QuadraticCalculator() {
  const [a, setA] = useState("1");
  const [b, setB] = useState("-3");
  const [c, setC] = useState("2");

  const result = useMemo(() => {
    const A = parseFloat(a) || 0;
    const B = parseFloat(b) || 0;
    const C = parseFloat(c) || 0;

    if (A === 0) {
      if (B === 0) return { message: "Enter a non-zero coefficient for a or b." };
      const root = -C / B;
      return { message: null, roots: [formatNumber(root, 4)], discriminant: null as number | null };
    }

    const discriminant = B * B - 4 * A * C;
    if (discriminant > 0) {
      const sqrtD = Math.sqrt(discriminant);
      const r1 = (-B + sqrtD) / (2 * A);
      const r2 = (-B - sqrtD) / (2 * A);
      return { message: null, roots: [formatNumber(r1, 4), formatNumber(r2, 4)], discriminant };
    }
    if (discriminant === 0) {
      const r = -B / (2 * A);
      return { message: null, roots: [formatNumber(r, 4)], discriminant };
    }
    const real = (-B / (2 * A)).toFixed(4);
    const imag = (Math.sqrt(-discriminant) / (2 * A)).toFixed(4);
    return {
      message: null,
      roots: [`${real} + ${imag}i`, `${real} - ${imag}i`],
      discriminant,
    };
  }, [a, b, c]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <NumberField label="a" value={a} onChange={(e) => setA(e.target.value)} />
          <NumberField label="b" value={b} onChange={(e) => setB(e.target.value)} />
          <NumberField label="c" value={c} onChange={(e) => setC(e.target.value)} />
        </CardContent>
      </Card>

      {result.message ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">{result.message}</p>
      ) : (
        <ResultGrid>
          {result.roots?.map((root, idx) => (
            <ResultStat
              key={idx}
              label={`Root ${idx + 1}`}
              value={root}
              highlight={idx === 0}
              accent="from-blue-500 to-indigo-500"
            />
          ))}
        </ResultGrid>
      )}
    </div>
  );
}
