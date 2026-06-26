export default function Sphere3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-8%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 md:right-[2%] lg:h-[620px] lg:w-[620px]"
    >
      {/* Outer glow halo */}
      <div className="absolute inset-0 animate-pulse-glow rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,200,1,0.18),transparent_70%)]" />

      {/* Core sphere body — layered radial gradients fake volumetric lighting */}
      <div
        className="absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #FFC801 0%, #FF9932 28%, #114C5A 62%, #172B36 100%)",
          boxShadow:
            "inset -30px -30px 80px rgba(23,43,54,0.7), inset 20px 20px 60px rgba(255,200,1,0.25), 0 0 90px rgba(255,153,50,0.25)",
        }}
      />

      {/* Orbiting ring 1 */}
      <div className="absolute inset-0 animate-spin-slow [transform-style:preserve-3d]">
        <div
          className="absolute inset-[6%] rounded-full border border-forsythia/30"
          style={{ transform: "rotateX(72deg)" }}
        />
      </div>

      {/* Orbiting ring 2, counter-rotating */}
      <div className="absolute inset-0 animate-spin-reverse-slow [transform-style:preserve-3d]">
        <div
          className="absolute inset-[2%] rounded-full border border-mint/25"
          style={{ transform: "rotateX(72deg) rotateY(20deg)" }}
        />
      </div>

      {/* Specular highlight */}
      <div className="absolute left-[22%] top-[18%] h-[18%] w-[18%] rounded-full bg-arctic/40 blur-md" />
    </div>
  );
}
