"use client";

import { formKitCopy } from "@/content/form-kit";
import { useFormKit } from "@/hooks/useFormKit";
import { UpsellAlert } from "@/components/ui/UpsellAlert";
import { DownloadGateProvider } from "@/components/workspace/DownloadGate";
import { FormKitNoticeCard } from "@/components/utility/form-kit/FormKitNoticeCard";
import { FormKitRulesCard } from "@/components/utility/form-kit/FormKitRulesCard";
import { FormKitSaveBar } from "@/components/utility/form-kit/FormKitSaveBar";
import { FormKitSlotCard } from "@/components/utility/form-kit/FormKitSlotCard";
import { FormKitSteps } from "@/components/utility/form-kit/FormKitSteps";

export function FormKitWorkspace() {
  const kit = useFormKit();
  const { rules, uploads, slots, fileNotice } = kit;

  return (
    <DownloadGateProvider>
      <div className="flex flex-col gap-3 text-left sm:gap-4">
        <FormKitSteps kit={kit} />
        {rules ? (
          <>
            <FormKitRulesCard kit={kit} />
            {uploads.length > 0 && (
              <section aria-label={formKitCopy.slots.title} className="flex flex-col gap-3">
                <div className="flex flex-col gap-0.5 px-1">
                  <h2 className="text-base font-semibold">{formKitCopy.slots.title}</h2>
                  <p className="text-[13px] text-secondary">{formKitCopy.slots.hint}</p>
                </div>
                <UpsellAlert message={fileNotice?.message ?? null} upsell={fileNotice?.upsell ?? null} />
                <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
                  {uploads.map((rule) => (
                    <FormKitSlotCard
                      key={rule.id}
                      rule={rule}
                      slot={slots[rule.id]}
                      onFile={(file) => kit.setFile(rule, file)}
                      onRemove={() => kit.removeFile(rule.id)}
                    />
                  ))}
                </div>
              </section>
            )}
            <FormKitSaveBar kit={kit} />
          </>
        ) : (
          <FormKitNoticeCard kit={kit} />
        )}
      </div>
    </DownloadGateProvider>
  );
}
