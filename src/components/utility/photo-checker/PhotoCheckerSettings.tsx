"use client";

import { presetShortName } from "@/config/form-presets";
import { FORM_KIT_KINDS } from "@/lib/form-kit/rules";
import { photoCheckerCopy } from "@/content/photo-checker";
import { presetsFor, type PhotoChecker } from "@/hooks/usePhotoChecker";
import { cn } from "@/lib/utils/cn";
import { ChipButtons } from "@/components/ui/ChipButtons";
import { Segmented } from "@/components/ui/Segmented";
import { FormPhotoOptionsBar } from "@/components/workspace/options/FormPhotoOptionsBar";
import { OptionGroup } from "@/components/workspace/options/OptionsBar";
import { SettingsPanel } from "@/components/workspace/SettingsPanel";
import { PhotoCheckerActions } from "@/components/utility/photo-checker/PhotoCheckerActions";

const { settings } = photoCheckerCopy;
const kindOptions = FORM_KIT_KINDS.map((kind) => ({ value: kind, label: settings.kinds[kind] }));
const CUSTOM = "custom";

export function PhotoCheckerSettings({ checker }: { checker: PhotoChecker }) {
  const { kind, presetSlug, limits, file, fixing, setKind, pickPreset, setLimits } = checker;
  const presetOptions = [
    ...presetsFor(kind).map((preset) => ({ value: preset.slug, label: presetShortName(preset) })),
    { value: CUSTOM, label: settings.custom },
  ];

  return (
    <SettingsPanel id={photoCheckerCopy.settingsId}>
      <h2 className="text-base font-semibold">{settings.title}</h2>
      <OptionGroup label={settings.kindLabel}>
        <Segmented label={settings.kindLabel} value={kind} options={kindOptions} onChange={setKind} size="sm" stretch disabled={fixing} />
      </OptionGroup>
      <OptionGroup label={settings.presetsLabel}>
        <ChipButtons
          label={settings.presetsLabel}
          options={presetOptions}
          value={presetSlug ?? CUSTOM}
          onPick={(value) => (value === CUSTOM ? setLimits(limits) : pickPreset(value))}
          disabled={fixing}
        />
      </OptionGroup>
      <OptionGroup label={settings.limitsLabel} className="border-t border-separator pt-4">
        <FormPhotoOptionsBar options={limits} onChange={setLimits} disabled={fixing} />
      </OptionGroup>
      <PhotoCheckerActions checker={checker} className={cn(file && "max-lg:hidden")} />
    </SettingsPanel>
  );
}
