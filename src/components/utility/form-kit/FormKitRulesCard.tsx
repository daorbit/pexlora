"use client";

import { Pencil } from "lucide-react";
import { formKitCopy } from "@/content/form-kit";
import type { FormKit } from "@/hooks/useFormKit";
import { cn } from "@/lib/utils/cn";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { workspaceCard } from "@/components/workspace/layouts/styles";
import { FormKitDeclaration } from "@/components/utility/form-kit/FormKitDeclaration";
import { FormKitRuleHeader, FormKitRuleRow } from "@/components/utility/form-kit/FormKitRuleRow";

export function FormKitRulesCard({ kit }: { kit: FormKit }) {
  const { rules, uploads, source, updateRule } = kit;
  if (!rules || !source) return null;
  const { rules: copy } = formKitCopy;
  const fromExam = source.kind === "exam";

  return (
    <section className={cn(workspaceCard, "flex flex-col gap-3 p-4 motion-safe:animate-fade-up sm:p-5")}>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">{fromExam ? copy.presetTitle(source.exam.label) : copy.title(uploads.length)}</h2>
        {uploads.length > 0 && (
          <Badge>
            <Pencil className="size-3" aria-hidden />
            {copy.editable}
          </Badge>
        )}
      </header>
      {uploads.length ? (
        <>
          <FormKitRuleHeader />
          {uploads.map((rule) => (
            <FormKitRuleRow key={rule.id} rule={rule} onChange={(patch) => updateRule(rule.id, patch)} />
          ))}
          <p className="border-t border-separator pt-3 text-[13px] text-secondary">{fromExam ? copy.presetCheck : copy.check}</p>
        </>
      ) : (
        <Alert message={copy.empty} />
      )}
      {rules.declarationText && <FormKitDeclaration text={rules.declarationText} />}
    </section>
  );
}
