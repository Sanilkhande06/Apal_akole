"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { NumberField, SelectField } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

type Category = "length" | "weight" | "temperature";

const LENGTH_UNITS: Record<string, number> = {
  Millimeters: 0.001,
  Centimeters: 0.01,
  Meters: 1,
  Kilometers: 1000,
  Inches: 0.0254,
  Feet: 0.3048,
  Yards: 0.9144,
  Miles: 1609.344,
};

const WEIGHT_UNITS: Record<string, number> = {
  Milligrams: 0.000001,
  Grams: 0.001,
  Kilograms: 1,
  Pounds: 0.45359237,
  Ounces: 0.028349523125,
  "Metric tons": 1000,
};

function toCelsius(value: number, unit: string) {
  if (unit === "Celsius") return value;
  if (unit === "Fahrenheit") return ((value - 32) * 5) / 9;
  return value - 273.15;
}

function fromCelsius(value: number, unit: string) {
  if (unit === "Celsius") return value;
  if (unit === "Fahrenheit") return (value * 9) / 5 + 32;
  return value + 273.15;
}

const UNIT_SETS: Record<Category, string[]> = {
  length: Object.keys(LENGTH_UNITS),
  weight: Object.keys(WEIGHT_UNITS),
  temperature: ["Celsius", "Fahrenheit", "Kelvin"],
};

export function UnitConverter() {
  const [category, setCategory] = useState<Category>("length");
  const [from, setFrom] = useState("Meters");
  const [to, setTo] = useState("Feet");
  const [value, setValue] = useState("1");

  function handleCategoryChange(next: Category) {
    setCategory(next);
    setFrom(UNIT_SETS[next][0]);
    setTo(UNIT_SETS[next][1]);
  }

  function swap() {
    setFrom(to);
    setTo(from);
  }

  const result = useMemo(() => {
    const v = parseFloat(value) || 0;
    if (category === "temperature") {
      return fromCelsius(toCelsius(v, from), to);
    }
    const units = category === "length" ? LENGTH_UNITS : WEIGHT_UNITS;
    const base = v * (units[from] ?? 1);
    return base / (units[to] ?? 1);
  }, [category, from, to, value]);

  const units = UNIT_SETS[category];

  return (
    <div className="space-y-6">
      <Segmented
        options={[
          { label: "Length", value: "length" },
          { label: "Weight", value: "weight" },
          { label: "Temperature", value: "temperature" },
        ]}
        value={category}
        onChange={handleCategoryChange}
      />

      <Card>
        <CardContent className="space-y-4">
          <NumberField label="Value" value={value} onChange={(e) => setValue(e.target.value)} />

          <div className="flex items-end gap-3">
            <div className="flex-1">
              <SelectField label="From" value={from} onChange={(e) => setFrom(e.target.value)}>
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </SelectField>
            </div>
            <button
              type="button"
              onClick={swap}
              aria-label="Swap units"
              className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:text-slate-900 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeftRight size={18} />
            </button>
            <div className="flex-1">
              <SelectField label="To" value={to} onChange={(e) => setTo(e.target.value)}>
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>
        </CardContent>
      </Card>

      <ResultStat
        label={`${value || 0} ${from} equals`}
        value={`${formatNumber(result, 6)} ${to}`}
        highlight
        accent="from-amber-500 to-orange-500"
      />
    </div>
  );
}
