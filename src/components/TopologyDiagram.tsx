// Simplified network topology for the hero. Pure CSS draw-on animation:
// lines trace in once on load (~0.5s), nodes fade in after. Under
// prefers-reduced-motion the global CSS collapses all animation to its
// final state instantly.

const INK = "#0D2036";
const PRIMARY = "#1C5582";
const HAIRLINE = "#D7DEE5";
const BRASS = "#B8841F";

function Node({
  x,
  y,
  w = 104,
  h = 44,
  label,
  sub,
  delay,
  accent,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  delay: number;
  accent?: boolean;
}) {
  return (
    <g
      style={{
        animation: "fade 0.4s ease forwards",
        animationDelay: `${delay}s`,
        opacity: 0,
      }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill="#FFFFFF"
        stroke={accent ? BRASS : PRIMARY}
        strokeWidth={accent ? 1.5 : 1}
      />
      {accent && (
        <circle cx={x + w - 10} cy={y + 10} r={3} fill={BRASS} />
      )}
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 3 : y + h / 2 + 4}
        textAnchor="middle"
        fontSize={11}
        fontWeight={600}
        fill={INK}
        fontFamily="var(--font-sans)"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fontSize={9}
          fill="#48596C"
          fontFamily="var(--font-mono)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Link({
  d,
  delay,
  dashed,
}: {
  d: string;
  delay: number;
  dashed?: boolean;
}) {
  if (dashed) {
    return (
      <path
        d={d}
        fill="none"
        stroke={PRIMARY}
        strokeWidth={1.25}
        strokeDasharray="4 4"
        style={{
          animation: "fade 0.4s ease forwards",
          animationDelay: `${delay}s`,
          opacity: 0,
        }}
      />
    );
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={PRIMARY}
      strokeWidth={1.25}
      pathLength={1}
      strokeDasharray="1"
      strokeDashoffset={1}
      className="animate-draw"
      style={{ animationDelay: `${delay}s`, opacity: 0.9 }}
    />
  );
}

export default function TopologyDiagram() {
  return (
    <svg
      viewBox="0 0 560 400"
      className="h-auto w-full"
      role="img"
      aria-label="Simplified network topology: internet feeds a firewall, which connects to a core router, two distribution switches, servers, workstations, and an IoT segment"
    >
      {/* links — drawn first */}
      <Link d="M120 210 H176" delay={0.05} />
      <Link d="M276 210 H332" delay={0.15} />
      <Link d="M432 190 C 470 190 470 160 470 160" delay={0.25} />
      <Link d="M432 230 C 470 230 470 260 470 260" delay={0.3} />
      <Link d="M470 280 V 316" delay={0.35} />
      <Link d="M362 158 C 380 140 400 130 428 128" delay={0.2} />
      <Link d="M362 262 C 380 280 400 290 428 292" delay={0.22} />
      <Link d="M326 232 C 326 285 300 305 276 322" delay={0.4} dashed />

      {/* WAN cloud */}
      <g style={{ animation: "fade 0.4s ease forwards", animationDelay: "0s", opacity: 0 }}>
        <ellipse cx={64} cy={210} rx={46} ry={34} fill="none" stroke={HAIRLINE} strokeWidth={1.25} />
        <text
          x={64}
          y={206}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill={INK}
          fontFamily="var(--font-sans)"
        >
          Internet
        </text>
        <text
          x={64}
          y={222}
          textAnchor="middle"
          fontSize={9}
          fill="#48596C"
          fontFamily="var(--font-mono)"
        >
          WAN
        </text>
      </g>

      {/* nodes */}
      <Node x={176} y={188} w={100} h={44} label="Firewall" sub="edge" delay={0.1} accent />
      <Node x={276} y={188} w={100} h={44} label="Core router" sub="OSPF" delay={0.2} />
      <Node x={380} y={136} w={104} h={44} label="Dist. switch A" sub="VLAN users" delay={0.3} />
      <Node x={380} y={248} w={104} h={44} label="Dist. switch B" sub="VLAN iot" delay={0.32} />
      <Node x={470} y={138} w={76} h={44} label="Servers" delay={0.4} />
      <Node x={470} y={238} w={76} h={44} label="Workstations" delay={0.42} />
      <Node x={470} y={316} w={76} h={44} label="IoT" delay={0.44} />

      {/* remote site dashed link to core */}
      <g style={{ animation: "fade 0.4s ease forwards", animationDelay: "0.45s", opacity: 0 }}>
        <rect x={176} y={300} width={100} height={44} rx={2} fill="#fff" stroke={PRIMARY} strokeWidth={1} strokeDasharray="3 3" />
        <text x={226} y={318} textAnchor="middle" fontSize={11} fontWeight={600} fill={INK} fontFamily="var(--font-sans)">
          Remote site
        </text>
        <text x={226} y={332} textAnchor="middle" fontSize={9} fill="#48596C" fontFamily="var(--font-mono)">
          VPN · WireGuard
        </text>
      </g>
    </svg>
  );
}
