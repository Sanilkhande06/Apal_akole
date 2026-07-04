"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { FieldWrap } from "@/components/ui/Field";
import { ResultGrid, ResultStat } from "@/components/ui/ResultStat";
import { formatNumber } from "@/lib/utils";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function AgeCalculator() {
  const [dob, setDob] = useState("2000-01-01");

  const result = useMemo(() => {
    const birth = new Date(dob);
    const now = new Date();
    if (Number.isNaN(birth.getTime()) || birth > now) return null;

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));

    const nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < now) nextBirthday.setFullYear(now.getFullYear() + 1);
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, daysToNextBirthday };
  }, [dob]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <FieldWrap label="Date of birth">
            <input
              type="date"
              value={dob}
              max={todayIso()}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20"
            />
          </FieldWrap>
        </CardContent>
      </Card>

      {result ? (
        <ResultGrid>
          <ResultStat
            label="Your age"
            value={`${result.years}y ${result.months}m ${result.days}d`}
            highlight
            accent="from-violet-500 to-purple-500"
          />
          <ResultStat label="Total days lived" value={formatNumber(result.totalDays, 0)} />
          <ResultStat label="Days to next birthday" value={formatNumber(result.daysToNextBirthday, 0)} />
        </ResultGrid>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Enter a valid date of birth in the past.</p>
      )}
    </div>
  );
}
