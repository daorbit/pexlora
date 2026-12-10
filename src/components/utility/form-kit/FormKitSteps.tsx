import { formKitCopy } from "@/content/form-kit";
import type { FormKit } from "@/hooks/useFormKit";
import { workspacePhase } from "@/lib/workspace/phase";
import { workspaceCard } from "@/components/workspace/layouts/styles";
import { StartOverButton } from "@/components/workspace/steps/StartOverButton";
import { StepsHeaderFrame } from "@/components/workspace/steps/StepsHeaderFrame";
import { WorkspaceSteps } from "@/components/workspace/steps/WorkspaceSteps";

export function FormKitSteps({ kit }: { kit: FormKit }) {
  const { rules, uploads, ready, working, startOver } = kit;
  const { steps } = formKitCopy;
  const phase = workspacePhase({
    itemCount: rules ? Math.max(uploads.length, 1) : 0,
    readyCount: uploads.length - ready.length,
    doneCount: ready.length,
    isProcessing: working,
  });

  return (
    <div className={workspaceCard}>
      <StepsHeaderFrame
        className="border-b-0"
        steps={
          <WorkspaceSteps
            phase={phase}
            fileCount={uploads.length}
            doneCount={ready.length}
            total={uploads.length}
            firstLabel={rules ? steps.rulesReady(uploads.length) : steps.notice}
            chooseLabel={steps.files}
            doneLabel={steps.done}
          />
        }
        aside={rules && <StartOverButton onClick={startOver} />}
      />
    </div>
  );
}
