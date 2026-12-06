import { SearchX } from "lucide-react";
import type { HubItem } from "@/config/tool-hub";
import { feedbackCopy } from "@/content/feedback";
import { hubSearchCopy } from "@/content/tool-finder";
import { Button, buttonClasses } from "@/components/ui/Button";
import { FeedbackButton } from "@/components/user-feedback/FeedbackButton";
import { HubTileList } from "@/components/home/HubTileList";

type HubSearchResultsProps = { query: string; results: HubItem[]; onClear: () => void };

export function HubSearchResults({ query, results, onClear }: HubSearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center motion-safe:animate-fade-up">
        <span className="flex size-14 items-center justify-center rounded-full bg-fill text-secondary">
          <SearchX className="size-6" aria-hidden />
        </span>
        <div className="flex max-w-sm flex-col gap-1.5">
          <p className="text-[15px] font-semibold">
            <span translate="no" className="notranslate break-all">
              {hubSearchCopy.noResults(query.trim())}
            </span>
          </p>
          <p className="text-[13px] leading-relaxed text-secondary">{hubSearchCopy.noResultsHint}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <FeedbackButton
            kind="tool"
            message={feedbackCopy.requestToolPrefill(query.trim())}
            label={feedbackCopy.requestTool}
            className={buttonClasses({ variant: "primary", size: "md" })}
          />
          <Button variant="secondary" size="md" onClick={onClear}>
            {hubSearchCopy.clear}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <p aria-live="polite" className="text-[13px] text-secondary">{hubSearchCopy.results(results.length)}</p>
      <HubTileList items={results} label={hubSearchCopy.label} />
    </div>
  );
}
