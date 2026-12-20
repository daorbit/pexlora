"use client";

import dynamic from "next/dynamic";
import type { WorkspaceController } from "@/hooks/useWorkspaceController";
import { NextSteps } from "@/components/workspace/NextSteps";

const RatePrompt = dynamic(() => import("@/components/reviews/RatePrompt").then((module) => module.RatePrompt));

export function ResultExtras({ controller }: { controller: WorkspaceController }) {
  const { queue, results, tool } = controller;
  if (queue.isProcessing || !results.length) return null;

  return (
    <>
      <RatePrompt key={tool} tool={tool} />
      <NextSteps current={tool} results={results} />
    </>
  );
}
