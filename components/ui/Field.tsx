"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

interface FieldWrapProps {
  label: string;
  suffix?: string;
  children: ReactNode;
}

export function FieldWrap({ label, suffix, children }: FieldWrapProps) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-300">
        {label}
        {suffix && <span className="text-xs font-normal text-slate-400">{suffix}</span>}
      </span>
      {children}
    </label>
  );
}

type NumberFieldProps = {
  label: string;
  suffix?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function NumberField({ label, suffix, className, ...props }: NumberFieldProps) {
  return (
    <FieldWrap label={label} suffix={suffix}>
      <input
        type="number"
        inputMode="decimal"
        className={cn(
          "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20",
          className
        )}
        {...props}
      />
    </FieldWrap>
  );
}

type SelectFieldProps = {
  label: string;
} & SelectHTMLAttributes<HTMLSelectElement>;

export function SelectField({ label, className, children, ...props }: SelectFieldProps) {
  return (
    <FieldWrap label={label}>
      <select
        className={cn(
          "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20",
          className
        )}
        {...props}
      >
        {children}
      </select>
    </FieldWrap>
  );
}

type TextFieldProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <FieldWrap label={label}>
      <input
        className={cn(
          "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-indigo-500/20",
          className
        )}
        {...props}
      />
    </FieldWrap>
  );
}
