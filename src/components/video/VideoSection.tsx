import ScrollReveal from "@/components/ui/ScrollReveal";

export default function VideoSection() {
  return (
    <section
      className="bg-arctic px-6 py-20 lg:px-8"
      aria-labelledby="video-heading"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal as="h2" id="video-heading" className="text-center font-mono text-2xl font-bold text-noir sm:text-3xl">
          See it move data in real time
        </ScrollReveal>
        <ScrollReveal
          delayMs={80}
          className="mx-auto mt-3 max-w-xl text-center font-sans text-base text-noir/60"
        >
          A two-minute walkthrough of a pipeline going from source to dashboard, live.
        </ScrollReveal>

        <ScrollReveal delayMs={140} className="mt-10">
          <div className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-noir">
            {/* Gradient poster — swap for a real poster image / <video> when asset available */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, #172B36 0%, #114C5A 55%, #172B36 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-noir/0 transition-colors duration-hover ease-out-hover group-hover:bg-noir/30"
              aria-hidden="true"
            />

            {/* Play button overlay */}
            <button
              className="absolute inset-0 flex items-center justify-center"
              aria-label="Play product demo video"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-forsythia/90 shadow-xl transition-transform duration-hover ease-out-hover group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="#172B36"
                  className="ml-1"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>

            <span
              className="absolute bottom-4 left-4 font-mono text-xs text-arctic/60 pointer-events-none"
              aria-hidden="true"
            >
              02:14
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
