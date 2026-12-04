"use client";

import { optionsCopy } from "@/content/workspace";
import { COMPRESS_MODES, type CompressMode } from "@/lib/image/options";
import { OptionGroup } from "@/components/workspace/options/OptionsBar";
import { OptionTiles } from "@/components/workspace/options/OptionTiles";

type CompressModeGroupProps = {
  value: CompressMode;
  hints: Record<CompressMode, string>;
  onChange: (mode: CompressMode) => void;
  disabled?: boolean;
};

export function CompressModeGroup({ value, hints, onChange, disabled }: CompressModeGroupProps) {
  const options = COMPRESS_MODES.map((mode) => ({ value: mode, label: optionsCopy.compressModes[mode], hint: hints[mode] }));

  return (
    <OptionGroup label={optionsCopy.compressBy}>
      <OptionTiles label={optionsCopy.compressBy} value={value} options={options} onChange={onChange} disabled={disabled} />
    </OptionGroup>
  );
}
