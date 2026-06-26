import BentoCard from "@/components/features/BentoCard";
import type { FeatureCard } from "@/data/featuresData";

interface BentoGridProps {
  features: FeatureCard[];
  activeIndex: number;
  onHoverIndex: (index: number) => void;
}

export default function BentoGrid({ features, activeIndex, onHoverIndex }: BentoGridProps) {
  return (
    <div
      role="list"
      aria-label="Platform features"
      className="grid grid-cols-2 gap-4 lg:grid-cols-3"
    >
      {features.map((feature, index) => (
        <div
          key={feature.id}
          role="listitem"
          className={index === 0 ? "col-span-2 lg:col-span-1" : ""}
        >
          <BentoCard
            feature={feature}
            isActive={activeIndex === index}
            onHover={() => onHoverIndex(index)}
            index={index}
          />
        </div>
      ))}
    </div>
  );
}
