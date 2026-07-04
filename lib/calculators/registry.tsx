import { ComponentType } from "react";
import { CategoryId } from "../categories";

import { LoanEmiCalculator } from "@/components/calculators/finance/LoanEmiCalculator";
import { CompoundInterestCalculator } from "@/components/calculators/finance/CompoundInterestCalculator";
import { SimpleInterestCalculator } from "@/components/calculators/finance/SimpleInterestCalculator";
import { SipCalculator } from "@/components/calculators/finance/SipCalculator";

import { BmiCalculator } from "@/components/calculators/health/BmiCalculator";
import { BmrCalculator } from "@/components/calculators/health/BmrCalculator";
import { IdealWeightCalculator } from "@/components/calculators/health/IdealWeightCalculator";

import { PercentageCalculator } from "@/components/calculators/math/PercentageCalculator";
import { QuadraticCalculator } from "@/components/calculators/math/QuadraticCalculator";
import { StatisticsCalculator } from "@/components/calculators/math/StatisticsCalculator";

import { UnitConverter } from "@/components/calculators/conversion/UnitConverter";

import { AgeCalculator } from "@/components/calculators/datetime/AgeCalculator";
import { DateDifferenceCalculator } from "@/components/calculators/datetime/DateDifferenceCalculator";

export interface CalculatorEntry {
  slug: string;
  category: CategoryId;
  name: string;
  description: string;
  icon: string;
  Component: ComponentType;
}

export const calculators: CalculatorEntry[] = [
  {
    slug: "loan-emi",
    category: "finance",
    name: "Loan EMI Calculator",
    description: "Estimate your monthly loan installment and total interest payable.",
    icon: "Banknote",
    Component: LoanEmiCalculator,
  },
  {
    slug: "compound-interest",
    category: "finance",
    name: "Compound Interest Calculator",
    description: "See how your investment grows with compounding over time.",
    icon: "TrendingUp",
    Component: CompoundInterestCalculator,
  },
  {
    slug: "simple-interest",
    category: "finance",
    name: "Simple Interest Calculator",
    description: "Quickly work out interest earned or owed on a principal amount.",
    icon: "Percent",
    Component: SimpleInterestCalculator,
  },
  {
    slug: "sip",
    category: "finance",
    name: "SIP Calculator",
    description: "Project the future value of your monthly systematic investments.",
    icon: "ChartLine",
    Component: SipCalculator,
  },
  {
    slug: "bmi",
    category: "health",
    name: "BMI Calculator",
    description: "Check your Body Mass Index using metric or imperial units.",
    icon: "Scale",
    Component: BmiCalculator,
  },
  {
    slug: "bmr-tdee",
    category: "health",
    name: "BMR & Calorie Calculator",
    description: "Find your basal metabolic rate and daily calorie needs.",
    icon: "Flame",
    Component: BmrCalculator,
  },
  {
    slug: "ideal-weight",
    category: "health",
    name: "Ideal Weight Calculator",
    description: "Estimate a healthy target weight range based on your height.",
    icon: "Ruler",
    Component: IdealWeightCalculator,
  },
  {
    slug: "percentage",
    category: "math",
    name: "Percentage Calculator",
    description: "Solve percentage of a number, ratios, and percent change.",
    icon: "Percent",
    Component: PercentageCalculator,
  },
  {
    slug: "quadratic-equation",
    category: "math",
    name: "Quadratic Equation Solver",
    description: "Find the real or complex roots of ax² + bx + c = 0.",
    icon: "Radical",
    Component: QuadraticCalculator,
  },
  {
    slug: "statistics",
    category: "math",
    name: "Statistics Calculator",
    description: "Get mean, median, mode, range, and standard deviation for a data set.",
    icon: "ChartBar",
    Component: StatisticsCalculator,
  },
  {
    slug: "unit-converter",
    category: "conversion",
    name: "Unit Converter",
    description: "Convert between length, weight, and temperature units instantly.",
    icon: "ArrowLeftRight",
    Component: UnitConverter,
  },
  {
    slug: "age",
    category: "datetime",
    name: "Age Calculator",
    description: "Find your exact age in years, months, and days from your birth date.",
    icon: "Cake",
    Component: AgeCalculator,
  },
  {
    slug: "date-difference",
    category: "datetime",
    name: "Date Difference Calculator",
    description: "Calculate the number of days, weeks, or months between two dates.",
    icon: "CalendarRange",
    Component: DateDifferenceCalculator,
  },
];

export function getCalculator(category: string, slug: string) {
  return calculators.find((c) => c.category === category && c.slug === slug);
}

export function getCalculatorsByCategory(category: CategoryId) {
  return calculators.filter((c) => c.category === category);
}
