import { photoCheckerPath, type FormPreset } from "@/config/form-presets";
import { utilityToolIconSrc } from "@/config/utility-tools";
import { formPresetCopy } from "@/content/tool-pages";
import { ButtonLink } from "@/components/ui/Button";
import { HubItemIcon } from "@/components/tools/HubItemIcon";

export function PhotoCheckerLink({ preset }: { preset: FormPreset }) {
  return (
    <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center text-[13.5px] text-secondary sm:mt-5">
      <HubItemIcon src={utilityToolIconSrc("exam-photo-checker")} size="xs" className="max-sm:hidden" />
      {formPresetCopy.checker.lead(preset)}
      <ButtonLink href={photoCheckerPath(preset.slug)} variant="plain" arrow>
        {formPresetCopy.checker.action}
      </ButtonLink>
    </p>
  );
}
