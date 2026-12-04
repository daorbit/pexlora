import { compressTargetIconSrc, compressTargetPath, compressTargets, type CompressTarget } from "@/config/compress-targets";
import { toolPageCopy } from "@/content/tool-pages";
import { Section } from "@/components/ui/Section";
import { LinkTile } from "@/components/tools/LinkTile";

type CompressTargetLinksSectionProps = {
  current?: string;
  targets?: CompressTarget[];
  pathOf?: (slug: string) => string;
  iconSrc?: string;
  heading?: { eyebrow: string; title: string };
  linkLabel?: (size: string) => string;
};

export function CompressTargetLinksSection({
  current,
  targets = compressTargets,
  pathOf = compressTargetPath,
  iconSrc = compressTargetIconSrc,
  heading = toolPageCopy.compressTargets,
  linkLabel = toolPageCopy.compressTargetLink,
}: CompressTargetLinksSectionProps) {
  return (
    <Section eyebrow={heading.eyebrow} title={heading.title}>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {targets.map((target) => (
          <li key={target.slug}>
            <LinkTile
              href={pathOf(target.slug)}
              iconSrc={iconSrc}
              label={linkLabel(target.label)}
              active={target.slug === current}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
