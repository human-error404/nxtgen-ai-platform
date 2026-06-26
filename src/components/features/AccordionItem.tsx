import SvgIcon from "@/components/ui/SvgIcon";
import type { FeatureCard } from "@/data/featuresData";

interface AccordionItemProps {
  feature: FeatureCard;
  isOpen: boolean;
  onToggle: () => void;
}

export default function AccordionItem({ feature, isOpen, onToggle }: AccordionItemProps) {
  const panelId = `feature-panel-${feature.id}`;
  const btnId = `feature-btn-${feature.id}`;

  return (
    <div className="border-b border-arctic/10 last:border-b-0">
      <button
        id={btnId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forsythia/15 text-forsythia">
            <SvgIcon name={feature.icon} alt="" size={18} />
          </div>
          <span className="font-mono text-sm font-semibold text-arctic">{feature.title}</span>
        </div>
        <SvgIcon
          name="chevron-down.svg"
          alt=""
          size={16}
          className={`shrink-0 text-arctic/60 transition-transform duration-layout ease-layout ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        className={`overflow-hidden transition-all duration-layout ease-layout ${
          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="pb-4 pl-12 pr-2 font-sans text-sm leading-relaxed text-arctic/60">
          {feature.description}
        </p>
        <div className="ml-12 mb-4 inline-flex items-center rounded-lg bg-noir/40 px-3 py-2 font-mono text-xs text-forsythia">
          {feature.diagramLabel}
        </div>
      </div>
    </div>
  );
}
