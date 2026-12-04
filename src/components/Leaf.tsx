// Botanical leaf illustration (pure SVG) used as decoration, like the reference design.
type Tone = "green" | "deep" | "sage" | "tan" | "brown";

const tones: Record<Tone, { a: string; b: string; vein: string }> = {
  green: { a: "#4f8a5f", b: "#2c5f43", vein: "#9cc79a" },
  deep: { a: "#3a6f50", b: "#1f4a35", vein: "#7fb08a" },
  sage: { a: "#8cb377", b: "#5f8a52", vein: "#cfe3bd" },
  tan: { a: "#e2c29c", b: "#b48863", vein: "#f6e5cf" },
  brown: { a: "#9a6a4b", b: "#6b4330", vein: "#d9b496" },
};

let uid = 0;

export function Leaf({
  tone = "green",
  className = "",
  style,
  veins = 7,
}: {
  tone?: Tone;
  className?: string;
  style?: React.CSSProperties;
  veins?: number;
}) {
  const c = tones[tone];
  const id = `leaf-${tone}-${uid++}`;
  // Leaf body from (60,4) tip to (60,236) base, width ~100
  const body = "M60 4C98 40 116 92 108 140c-7 42-28 72-48 92-20-20-41-50-48-92C4 92 22 40 60 4Z";
  const veinPaths = Array.from({ length: veins }, (_, i) => {
    const y = 48 + i * (150 / veins);
    const spread = 34 - Math.abs(i - veins / 2) * 3;
    return `M60 ${y + 18}Q${60 - spread * 0.55} ${y + 6} ${60 - spread} ${y - 6}M60 ${y + 18}Q${60 + spread * 0.55} ${y + 6} ${60 + spread} ${y - 6}`;
  }).join("");

  return (
    <svg viewBox="0 0 120 260" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a} />
          <stop offset="1" stopColor={c.b} />
        </linearGradient>
        <filter id={`${id}-s`} x="-30%" y="-10%" width="160%" height="130%">
          <feDropShadow dx="6" dy="10" stdDeviation="7" floodColor="#0b1d14" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter={`url(#${id}-s)`}>
        <path d={body} fill={`url(#${id})`} />
        <path d="M60 12V250" stroke={c.vein} strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" />
        <path d={veinPaths} stroke={c.vein} strokeOpacity="0.55" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** A cluster of leaves for section corners. */
export function LeafCluster({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden>
      <Leaf tone="deep" className="sway-slow absolute left-[10%] top-[6%] w-[34%] -rotate-[28deg]" />
      <Leaf tone="green" className="sway absolute left-[38%] top-0 w-[30%] rotate-[14deg]" />
      <Leaf tone="sage" className="sway-slow absolute right-[2%] top-[18%] w-[28%] rotate-[38deg]" />
      <Leaf tone="tan" className="sway absolute left-[24%] top-[34%] w-[40%] -rotate-[52deg]" />
    </div>
  );
}
