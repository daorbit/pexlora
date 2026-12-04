"use client";

import { COMPRESS_TARGET_KB_RANGE } from "@/config/limits";
import { optionsCopy } from "@/content/workspace";
import { formatKilobytes } from "@/lib/utils/format-bytes";
import { NumberOption } from "@/components/workspace/options/NumberOption";
import { OptionGroup } from "@/components/workspace/options/OptionsBar";
import { OptionTiles } from "@/components/workspace/options/OptionTiles";

type CompressTargetOptionsProps = {
  targetKb: number | null;
  presets: readonly number[];
  onChange: (targetKb: number | null) => void;
  disabled?: boolean;
};

export function CompressTargetOptions({ targetKb, presets, onChange, disabled }: CompressTargetOptionsProps) {
  const presetOptions = presets.map((kb) => ({ value: String(kb), label: formatKilobytes(kb) }));

  return (
    <>
      <OptionGroup label={optionsCopy.target}>
        <OptionTiles
          label={optionsCopy.targetLabel}
          value={String(targetKb)}
          options={presetOptions}
          onChange={(value) => onChange(Number(value))}
          disabled={disabled}
          columns={3}
        />
      </OptionGroup>
      <NumberOption
        label={optionsCopy.custom}
        unit={optionsCopy.kilobytes}
        value={targetKb}
        max={COMPRESS_TARGET_KB_RANGE.max}
        placeholder=""
        disabled={disabled}
        onChange={onChange}
      />
    </>
  );
}
