"use client";

/**
 * Noodle-themed loader — steam particles rising from a bowl silhouette,
 * with wavy noodle lines appearing one by one.
 */

function SteamParticle({ x, delay, size = 4 }: { x: number; delay: number; size?: number }) {
  return (
    <div
      className="absolute rounded-full steam-particle"
      style={{
        left: x,
        bottom: 8,
        width: size,
        height: size,
        background: "rgba(245,230,200,0.4)",
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function NoodleWave({ y, delay, width }: { y: number; delay: number; width: number }) {
  return (
    <svg
      className="absolute noodle-step"
      style={{
        top: y,
        left: "50%",
        transform: "translateX(-50%)",
        animationDelay: `${delay}s`,
      }}
      width={width}
      height="8"
      viewBox={`0 0 ${width} 8`}
    >
      <path
        d={`M 0,4 C ${width * 0.1},0 ${width * 0.2},0 ${width * 0.3},4 C ${width * 0.4},8 ${width * 0.5},8 ${width * 0.6},4 C ${width * 0.7},0 ${width * 0.8},0 ${width * 0.9},4 L ${width},4`}
        fill="none"
        stroke="#d4a017"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

interface NoodleLoaderProps {
  variant?: "full" | "inline";
}

export default function NoodleLoader({ variant = "inline" }: NoodleLoaderProps) {
  if (variant === "full") {
    return (
      <div
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
        style={{ background: "linear-gradient(160deg, #1a0a0a 0%, #0d0a05 40%, #1a0a0a 100%)" }}
      >
        <div className="relative" style={{ width: 120, height: 60 }}>
          {/* Steam particles */}
          <SteamParticle x={20} delay={0} size={5} />
          <SteamParticle x={45} delay={0.8} size={4} />
          <SteamParticle x={70} delay={1.6} size={6} />
          <SteamParticle x={95} delay={0.4} size={4} />

          {/* Noodle waves */}
          <NoodleWave y={20} delay={0} width={80} />
          <NoodleWave y={32} delay={0.5} width={60} />
          <NoodleWave y={44} delay={1.0} width={70} />
        </div>

        <p
          className="mt-6 text-sm tracking-wider"
          style={{ color: "#a08960", fontFamily: "'Georgia', serif" }}
        >
          loading...
        </p>
      </div>
    );
  }

  // Inline variant
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative" style={{ width: 90, height: 40 }}>
        <SteamParticle x={15} delay={0} />
        <SteamParticle x={35} delay={0.6} />
        <SteamParticle x={55} delay={1.2} />
        <SteamParticle x={72} delay={0.3} />

        <NoodleWave y={12} delay={0} width={60} />
        <NoodleWave y={22} delay={0.4} width={50} />
        <NoodleWave y={32} delay={0.8} width={55} />
      </div>
    </div>
  );
}
