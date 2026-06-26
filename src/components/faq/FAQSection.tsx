"use client";

import { useState } from "react";
import SvgIcon from "@/components/ui/SvgIcon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FAQ_DATA } from "@/data/faqData";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-arctic px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal as="h2" id="faq-heading" className="text-center font-mono text-2xl font-bold text-noir sm:text-3xl">
          Questions, answered.
        </ScrollReveal>

        <ScrollReveal delayMs={100} className="mt-10">
          <div className="divide-y divide-noir/10">
            {FAQ_DATA.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-btn-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-mono text-base font-medium text-noir">
                      {item.question}
                    </span>
                    <SvgIcon
                      name="chevron-down.svg"
                      alt=""
                      size={16}
                      className={`shrink-0 text-noir/50 transition-transform duration-layout ease-layout ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className={`overflow-hidden transition-all duration-layout ease-layout ${
                      isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="pb-4 pr-8 font-sans text-sm leading-relaxed text-noir/60">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
