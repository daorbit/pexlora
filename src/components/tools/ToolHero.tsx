import type { ReactNode } from "react";
import type { Conversion } from "@/config/conversions";
import type { FileKind } from "@/config/file-formats";
import { getWorkspaceTool, type WorkspaceToolSlug } from "@/config/tools";
import type { ToolOptions } from "@/lib/image/options";
import { FavoriteButton } from "@/components/tools/FavoriteButton";
import { PageIntroHero } from "@/components/tools/PageIntroHero";
import { ToolProof } from "@/components/social-proof/ToolProof";
import { ToolWorkspace } from "@/components/workspace/ToolWorkspace";

type ToolHeroProps = {
  headline: string;
  description: string;
  tool: WorkspaceToolSlug;
  accepts?: FileKind[];
  initialOptions?: Partial<ToolOptions>;
  conversion?: Conversion;
  after?: ReactNode;
};

export function ToolHero({ tool, accepts, initialOptions, conversion, after, ...intro }: ToolHeroProps) {
  const meta = (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
      <ToolProof tool={tool} kinds={accepts} />
      <FavoriteButton toolKey={tool} name={getWorkspaceTool(tool).name} labelled />
    </div>
  );

  return (
    <PageIntroHero {...intro} meta={meta} wide>
      <ToolWorkspace tool={tool} accepts={accepts} initialOptions={initialOptions} conversion={conversion} />
      {after}
    </PageIntroHero>
  );
}
