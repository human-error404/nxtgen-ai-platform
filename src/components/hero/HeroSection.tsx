import Button from "@/components/ui/Button";
import Sphere3D from "@/components/hero/Sphere3D";
import SvgIcon from "@/components/ui/SvgIcon";

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero — Data automation that runs itself"
      className="relative overflow-hidden bg-noir pb-24 pt-40 lg:pb-32 lg:pt-48"
    >
      <Sphere3D />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-forsythia/30 bg-forsythia/10 px-4 py-1.5">
            <SvgIcon name="cube-16-solid.svg" alt="" size={14} className="text-forsythia" />
            <span className="font-mono text-xs font-medium tracking-wide text-forsythia">
              Now with autonomous pipeline repair
            </span>
          </div>

          <h1 className="font-mono text-4xl font-bold leading-[1.08] tracking-tight text-arctic sm:text-5xl lg:text-6xl">
            Data automation
            <br />
            that runs <span className="text-forsythia">itself.</span>
          </h1>

          <p className="mt-6 max-w-lg font-sans text-lg leading-relaxed text-arctic/70">
            Connect any source, automate every transformation, and ship clean data on
            autopilot. No pipelines to babysit, no 3am alerts for a schema you didn&apos;t
            change.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button variant="primary">Start free trial</Button>
            <Button variant="secondary">Watch 2-min demo</Button>
          </div>

          <p className="mt-6 font-mono text-xs text-arctic/40">
            No credit card required · 14-day trial · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
