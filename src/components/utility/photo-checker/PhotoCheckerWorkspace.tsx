"use client";

import { photoCheckerCopy } from "@/content/photo-checker";
import { useFileInput } from "@/hooks/useFileInput";
import { usePhotoChecker } from "@/hooks/usePhotoChecker";
import { FORM_KIT_ACCEPT } from "@/lib/form-kit/rules";
import { DownloadGateProvider } from "@/components/workspace/DownloadGate";
import { mobileActionBar, workspaceCard } from "@/components/workspace/layouts/styles";
import { StandaloneDropCard } from "@/components/workspace/layouts/StandaloneDropCard";
import { StartOverButton } from "@/components/workspace/steps/StartOverButton";
import { StepsHeaderFrame } from "@/components/workspace/steps/StepsHeaderFrame";
import { WorkspaceSteps } from "@/components/workspace/steps/WorkspaceSteps";
import { PhotoCheckerActions } from "@/components/utility/photo-checker/PhotoCheckerActions";
import { PhotoCheckerReport } from "@/components/utility/photo-checker/PhotoCheckerReport";
import { PhotoCheckerSettings } from "@/components/utility/photo-checker/PhotoCheckerSettings";

export function PhotoCheckerWorkspace() {
  const checker = usePhotoChecker();
  const { file, result, phase, fixing, addFiles, clear } = checker;
  const { open, inputProps, isDragging, dropProps } = useFileInput(addFiles, FORM_KIT_ACCEPT, !fixing);

  return (
    <DownloadGateProvider>
      <div {...dropProps} className="flex flex-col gap-3 text-left sm:gap-4">
        <input {...inputProps} multiple={false} />
        <div className={workspaceCard}>
          <StepsHeaderFrame
            className="border-b-0"
            steps={
              <WorkspaceSteps
                phase={phase}
                fileCount={file ? 1 : 0}
                doneCount={result ? 1 : 0}
                total={1}
                chooseLabel={photoCheckerCopy.steps.choose}
                doneLabel={photoCheckerCopy.steps.done}
              />
            }
            aside={file && <StartOverButton onClick={clear} />}
          />
        </div>
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex min-w-0 flex-col lg:min-h-105 lg:self-stretch">
            {file ? (
              <PhotoCheckerReport checker={checker} />
            ) : (
              <StandaloneDropCard
                accepts={["image"]}
                isDragging={isDragging}
                onBrowse={open}
                onFiles={addFiles}
                accept={FORM_KIT_ACCEPT}
                multiple={false}
                override={photoCheckerCopy.drop}
              />
            )}
          </div>
          <PhotoCheckerSettings checker={checker} />
        </div>
        {file && <PhotoCheckerActions checker={checker} className={mobileActionBar} />}
      </div>
    </DownloadGateProvider>
  );
}
