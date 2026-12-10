"use client";

import { FORM_PHOTO_KB_RANGE, MAX_RESIZE_DIMENSION } from "@/config/limits";
import { formKitCopy } from "@/content/form-kit";
import type { FormKitRule } from "@/lib/form-kit/rules";
import { getFormPhotoError } from "@/lib/image/options";
import { cn } from "@/lib/utils/cn";
import { optionFieldInput, optionFieldShell } from "@/components/workspace/options/styles";
import { OptionHint } from "@/components/workspace/options/OptionsBar";

type NumberField = "width" | "height" | "minKb" | "maxKb";

const fields: { key: NumberField; max: number }[] = [
  { key: "width", max: MAX_RESIZE_DIMENSION },
  { key: "height", max: MAX_RESIZE_DIMENSION },
  { key: "minKb", max: FORM_PHOTO_KB_RANGE.max },
  { key: "maxKb", max: FORM_PHOTO_KB_RANGE.max },
];

function numberPatch(key: NumberField, raw: string): Partial<FormKitRule> {
  const patch: Partial<FormKitRule> = {};
  patch[key] = raw === "" ? null : Number(raw);
  return patch;
}

export const ruleGrid = "grid grid-cols-4 gap-2 sm:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))] sm:items-center";

export function FormKitRuleHeader() {
  const { columns } = formKitCopy.rules;
  return (
    <div aria-hidden className={cn(ruleGrid, "text-xs font-semibold tracking-[0.06em] text-tertiary uppercase")}>
      <span className="max-sm:hidden">{columns.upload}</span>
      {fields.map((field) => (
        <span key={field.key}>{columns[field.key]}</span>
      ))}
    </div>
  );
}

type FormKitRuleRowProps = {
  rule: FormKitRule;
  disabled?: boolean;
  onChange: (patch: Partial<FormKitRule>) => void;
};

export function FormKitRuleRow({ rule, disabled, onChange }: FormKitRuleRowProps) {
  const error = getFormPhotoError(rule);

  return (
    <div className="flex flex-col gap-1.5 border-t border-separator pt-3">
      <div className={ruleGrid}>
        <span className="col-span-4 truncate text-sm font-semibold sm:col-span-1">{rule.label}</span>
        {fields.map((field) => (
          <span key={field.key} className={cn(optionFieldShell, "h-10 rounded-lg", error && field.key === "maxKb" && "border-danger")}>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={field.max}
              step={1}
              value={rule[field.key] ?? ""}
              placeholder={formKitCopy.rules.any}
              disabled={disabled}
              aria-label={formKitCopy.rules.fieldLabel(rule.label, formKitCopy.rules.columns[field.key])}
              onChange={(event) => onChange(numberPatch(field.key, event.target.value))}
              className={cn(optionFieldInput, "w-full min-w-0 px-2.5 tabular-nums")}
            />
          </span>
        ))}
      </div>
      {error && <OptionHint tone="danger">{error}</OptionHint>}
    </div>
  );
}
