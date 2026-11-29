"use client";

import Image from "next/image";
import { routes } from "@/config/site";
import { offerCopy } from "@/content/offers";
import { useOfferSync } from "@/hooks/useOfferSync";
import { ChristmasTreeIcon } from "@/components/icons/ChristmasTreeIcon";
import { LightString } from "@/components/offer/LightString";
import { SnowDrift } from "@/components/offer/SnowDrift";
import { Snowfall } from "@/components/offer/Snowfall";
import { TreeCluster } from "@/components/offer/TreeCluster";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Highlight } from "@/components/ui/Highlight";
import { ResponsiveLabel } from "@/components/ui/ResponsiveLabel";

export function OfferRibbon() {
  useOfferSync();

  return (
    <aside aria-label={offerCopy.region} data-nosnippet className="relative z-46 hidden offer-ribbon:block">
      <div className="theme-dark relative overflow-hidden bg-festive-pine text-foreground">
        <TreeCluster className="bottom-1.5 left-4 2xl:left-8" />
        <TreeCluster className="right-4 bottom-1.5 -scale-x-100 2xl:right-8" />
        <Snowfall className="text-foreground/70" />
        <LightString className="top-0" />

        <Container className="relative flex h-15 items-center gap-3 pt-2 pb-1.5 sm:h-20 sm:gap-5 sm:pt-2.5 lg:justify-center lg:gap-7">
          <ChristmasTreeIcon className="size-8 shrink-0 origin-bottom motion-safe:animate-sway sm:hidden" />
          <Image
            src="/christmas/snowman.svg"
            alt=""
            width={130}
            height={120}
            unoptimized
            className="h-16 w-auto shrink-0 self-end max-sm:hidden"
          />

          <div className="min-w-0 flex-1 lg:flex-none">
            <p className="text-[14px] leading-tight font-bold tracking-[-0.02em] sm:text-[18px] lg:text-[22px]">
              <ResponsiveLabel short={offerCopy.nameShort} full={offerCopy.name} /> <Highlight>{offerCopy.saving}</Highlight>{" "}
              <span className="max-sm:hidden">{offerCopy.scope}</span>
            </p>
            <p className="mt-0.5 text-[11.5px] leading-tight text-foreground/85 sm:hidden">{offerCopy.scope}</p>
            <p className="mt-1 text-[12px] leading-tight text-foreground/85 max-sm:hidden">{offerCopy.note}</p>
          </div>

          <ButtonLink href={routes.pricing} arrow className="h-8 shrink-0 px-3 text-[12.5px] sm:h-9 sm:px-4 sm:text-[13px]">
            {offerCopy.cta}
          </ButtonLink>
        </Container>
      </div>
      <SnowDrift className="absolute -bottom-px left-0 h-2.5 fill-background dark:fill-ink-hover sm:h-3.5" />
    </aside>
  );
}
