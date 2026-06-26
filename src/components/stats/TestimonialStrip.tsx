"use client";

import { useState } from "react";
import SvgIcon from "@/components/ui/SvgIcon";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We cut our data engineering headcount needs in half. Pipelines that took a sprint to build now take an afternoon.",
    name: "Priya Raman",
    role: "Head of Data, Loopframe",
  },
  {
    quote:
      "The first tool where I trust the automation enough to not check it every morning. That alone paid for itself.",
    name: "Marcus Webb",
    role: "CTO, Hallway Labs",
  },
  {
    quote:
      "Migrating off three separate ETL tools into one workflow builder was the best infra decision we made this year.",
    name: "Sofia Lindqvist",
    role: "VP Engineering, Kindlewave",
  },
];

export default function TestimonialStrip() {
  const [index, setIndex] = useState(0);
  const testimonial = TESTIMONIALS[index];

  const goPrev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section
      className="bg-nocturnal px-6 py-16 lg:px-8"
      aria-label="Customer testimonials"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-mono text-2xl font-medium leading-relaxed text-arctic sm:text-[26px]">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <p className="mt-6 font-sans text-sm text-arctic/60">
          <span className="font-semibold text-arctic">{testimonial.name}</span> &middot;{" "}
          {testimonial.role}
        </p>

        <div className="mt-8 flex items-center gap-4">
          <button
            aria-label="Previous testimonial"
            onClick={goPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-arctic/15 text-arctic/70 transition-colors duration-hover ease-out-hover hover:border-forsythia/50 hover:text-forsythia"
          >
            <SvgIcon name="chevron-left.svg" alt="" size={16} />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-hover ease-out-hover ${
                  i === index ? "w-6 bg-forsythia" : "w-1.5 bg-arctic/25"
                }`}
              />
            ))}
          </div>

          <button
            aria-label="Next testimonial"
            onClick={goNext}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-arctic/15 text-arctic/70 transition-colors duration-hover ease-out-hover hover:border-forsythia/50 hover:text-forsythia"
          >
            <SvgIcon name="chevron-right.svg" alt="" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
