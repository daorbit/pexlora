"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Check, Pencil } from "lucide-react";
import { resultActionsCopy } from "@/content/workspace";
import { baseName, extensionOf, renameBase } from "@/lib/utils/file-name";

type ResultNameEditorProps = {
  name: string;
  onRename: (name: string) => void;
};

const iconButtonClass =
  "flex size-7 shrink-0 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-fill hover:text-foreground";

export function ResultNameEditor({ name, onRename }: ResultNameEditorProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const extension = extensionOf(name);

  const commit = (event?: FormEvent) => {
    event?.preventDefault();
    if (draft !== null) onRename(renameBase(name, draft));
    setDraft(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") setDraft(null);
  };

  if (draft === null) {
    return (
      <p className="flex min-w-0 items-center gap-1 text-[13px] text-secondary">
        <span className="shrink-0">{resultActionsCopy.savesAs}</span>
        <span translate="no" className="notranslate truncate font-medium text-foreground">
          {name}
        </span>
        <button
          type="button"
          aria-label={resultActionsCopy.rename(name)}
          onClick={() => setDraft(baseName(name))}
          className={iconButtonClass}
        >
          <Pencil className="size-3.5" aria-hidden />
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={commit} className="flex min-w-0 items-center gap-1">
      <div className="flex h-8 min-w-0 flex-1 items-center rounded-lg border border-border-strong bg-surface pr-2 focus-within:outline-2 focus-within:outline-ring">
        <input
          autoFocus
          aria-label={resultActionsCopy.nameLabel}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => commit()}
          maxLength={120}
          spellCheck={false}
          className="notranslate h-full min-w-0 flex-1 bg-transparent px-2 text-base outline-none sm:text-[13px]"
        />
        {extension && <span className="shrink-0 text-[13px] text-tertiary">.{extension}</span>}
      </div>
      <button type="submit" aria-label={resultActionsCopy.saveName} className={iconButtonClass}>
        <Check className="size-4" aria-hidden />
      </button>
    </form>
  );
}
