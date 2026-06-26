"use client";

import { useActiveIndex } from "@/hooks/useActiveIndex";
import BentoGrid from "@/components/features/BentoGrid";
import AccordionList from "@/components/features/AccordionList";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import SvgIcon from "@/components/ui/SvgIcon";
import { FEATURES_DATA } from "@/data/featuresData";

export default function FeaturesSection() {
  const { activeIndex, setActiveIndex } = useActiveIndex(0);

  return (
    <section id="features" aria-labelledby="features-heading" className="bg-noir px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <ScrollReveal as="h2" id="features-heading" className="font-mono text-2xl font-bold text-arctic sm:text-3xl">
              Five tools, one pipeline.
            </ScrollReveal>
            <ScrollReveal
              delayMs={80}
              className="mt-3 font-sans text-base text-arctic/60"
            >
              Everything you need to move, watch, and act on your data — without stitching
              together five different vendors.
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={120}>
            <Button variant="view-more" className="text-arctic border-forsythia hover:text-saffron">
              View full feature list
              <SvgIcon name="chevron-right.svg" alt="" size={14} />
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-10">
          {/*
           * Both layouts are always mounted — only CSS-toggled.
           * activeIndex lives here, above both, so hovering a bento card
           * then resizing to mobile instantly opens that same accordion panel.
           * This satisfies the Context Lock Constraint in the brief.
           */}

          {/* Desktop bento grid — CSS-hidden below md */}
          <div className="hidden md:block" aria-hidden={undefined}>
            <BentoGrid
              features={FEATURES_DATA}
              activeIndex={activeIndex}
              onHoverIndex={setActiveIndex}
            />
          </div>

          {/* Mobile accordion — CSS-hidden at md+ */}
          <div className="block md:hidden">
            <AccordionList
              features={FEATURES_DATA}
              activeIndex={activeIndex}
              onToggleIndex={setActiveIndex}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
