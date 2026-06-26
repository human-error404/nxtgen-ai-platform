import AccordionItem from "@/components/features/AccordionItem";
import type { FeatureCard } from "@/data/featuresData";

interface AccordionListProps {
  features: FeatureCard[];
  activeIndex: number;
  onToggleIndex: (index: number) => void;
}

export default function AccordionList({
  features,
  activeIndex,
  onToggleIndex,
}: AccordionListProps) {
  return (
    <div
      className="rounded-2xl bg-nocturnal/40 px-4"
      role="list"
      aria-label="Platform features"
    >
      {features.map((feature, index) => (
        <div key={feature.id} role="listitem">
          <AccordionItem
            feature={feature}
            isOpen={activeIndex === index}
            onToggle={() => onToggleIndex(activeIndex === index ? -1 : index)}
          />
        </div>
      ))}
    </div>
  );
}
