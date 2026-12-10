"use client";

import { ShieldCheck } from "lucide-react";
import { FORM_KIT_NOTICE_LIMITS } from "@/config/limits";
import { formKitCopy } from "@/content/form-kit";
import type { FormKit } from "@/hooks/useFormKit";
import { formKitExams } from "@/lib/form-kit/rules";
import { ChipButtons } from "@/components/ui/ChipButtons";
import { UpsellAlert } from "@/components/ui/UpsellAlert";
import { AiButton } from "@/components/ai/AiButton";
import { TextInput } from "@/components/text-tools/TextInput";
import { OptionGroup, OptionHint } from "@/components/workspace/options/OptionsBar";
import { SettingsPanel } from "@/components/workspace/SettingsPanel";

const examOptions = formKitExams.map((exam) => ({ value: exam.id, label: exam.label }));

export function FormKitNoticeCard({ kit }: { kit: FormKit }) {
  const { notice, setNotice, ai, readNotice, pickExam } = kit;
  const tooShort = notice.trim().length < FORM_KIT_NOTICE_LIMITS.minCharacters;

  const pick = (id: string) => {
    const exam = formKitExams.find((item) => item.id === id);
    if (exam) pickExam(exam);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <TextInput
        compact
        value={notice}
        onChange={setNotice}
        onSubmit={tooShort ? undefined : readNotice}
        disabled={ai.pending}
        label={formKitCopy.notice.label}
        sampleText={formKitCopy.notice.sample}
        maxLength={FORM_KIT_NOTICE_LIMITS.maxCharacters}
      />
      <SettingsPanel>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-base font-semibold">{formKitCopy.notice.title}</h2>
          <p className="text-[13px] text-secondary">{formKitCopy.notice.hint}</p>
        </div>
        <AiButton
          size="md"
          variant="ink"
          pending={ai.pending}
          label={formKitCopy.notice.read}
          pendingLabel={formKitCopy.notice.reading}
          disabled={tooShort}
          onClick={readNotice}
          className="w-full max-sm:h-11"
        />
        {notice && tooShort && <OptionHint>{formKitCopy.notice.tooShort}</OptionHint>}
        <UpsellAlert message={ai.error} upsell={ai.upsell} />
        <p className="flex items-start gap-2 text-xs text-tertiary">
          <ShieldCheck className="mt-px size-3.5 shrink-0" aria-hidden />
          {formKitCopy.notice.privacy}
        </p>
        <OptionGroup label={formKitCopy.notice.examsLabel} className="border-t border-separator pt-4">
          <ChipButtons label={formKitCopy.notice.examsAria} options={examOptions} onPick={pick} disabled={ai.pending} />
        </OptionGroup>
      </SettingsPanel>
    </div>
  );
}
