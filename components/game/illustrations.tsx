export const INK = '#0d0c0b'
export const PAPER = '#f4efe6'

type IconProps = { className?: string }

const MOVE =
  'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-box:fill-box] origin-center'

function sparkle(x: number, y: number, s = 8) {
  const k = s * 0.28
  return `M${x} ${y - s} L${x + k} ${y - k} L${x + s} ${y} L${x + k} ${y + k} L${x} ${y + s} L${x - k} ${y + k} L${x - s} ${y} L${x - k} ${y - k} Z`
}

function Shadow({ cx = 80, cy = 146, rx = 50 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="5" fill={INK} opacity="0.16" />
}

/* ---------- DEMAND ---------- */

export function GiftBoxIcon({ className }: IconProps) {
  const dots = [
    [48, 88],
    [60, 106],
    [48, 124],
    [100, 90],
    [112, 108],
    [100, 126],
  ]
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <Shadow cy={140} />
      <rect x="36" y="72" width="88" height="64" rx="3" fill={PAPER} stroke={INK} strokeWidth="3.5" />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={INK} opacity="0.45" />
      ))}
      <rect x="72" y="72" width="16" height="64" fill={INK} />
      <g className={`${MOVE} group-hover:-translate-y-[12px] group-hover:-rotate-[8deg]`}>
        <path d="M80 56 C 64 26, 38 36, 54 55 Z" fill={INK} />
        <path d="M80 56 C 96 26, 122 36, 106 55 Z" fill={INK} />
        <rect x="30" y="54" width="100" height="20" rx="3" fill={PAPER} stroke={INK} strokeWidth="3.5" />
        <rect x="72" y="54" width="16" height="20" fill={INK} />
      </g>
      <path
        d={sparkle(26, 38, 9)}
        fill={INK}
        className={`${MOVE} scale-50 opacity-40 group-hover:scale-110 group-hover:opacity-100`}
      />
      <path
        d={sparkle(136, 30, 7)}
        fill={INK}
        className={`${MOVE} scale-50 opacity-40 delay-75 group-hover:scale-110 group-hover:opacity-100`}
      />
    </svg>
  )
}

const CROWD_HEADS = [
  { x: 22, y: 112 },
  { x: 51, y: 106 },
  { x: 80, y: 102 },
  { x: 109, y: 106 },
  { x: 138, y: 112 },
]
const CROWD_HANDS = [
  [50, 80],
  [64, 72],
  [80, 70],
  [96, 72],
  [110, 80],
]
const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const RAYS = RAY_ANGLES.map((a) => {
  const r = (a * Math.PI) / 180
  return {
    x1: Math.round((80 + Math.cos(r) * 27) * 10) / 10,
    y1: Math.round((36 + Math.sin(r) * 27) * 10) / 10,
    x2: Math.round((80 + Math.cos(r) * 35) * 10) / 10,
    y2: Math.round((36 + Math.sin(r) * 35) * 10) / 10,
  }
})

export function CrowdIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <g className={`${MOVE} group-hover:-translate-y-[4px]`}>
        <g className={`${MOVE} duration-700 group-hover:rotate-45 group-hover:scale-110`}>
          {RAYS.map((r, i) => (
            <line key={i} {...r} stroke={INK} strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>
        <rect x="64" y="16" width="32" height="40" rx="4" fill={PAPER} stroke={INK} strokeWidth="3.5" />
        <rect x="64" y="30" width="32" height="10" fill={INK} />
      </g>
      <g className={`${MOVE} group-hover:-translate-y-[7px]`}>
        {CROWD_HEADS.map((h, i) => (
          <g key={i}>
            <line
              x1={h.x}
              y1={h.y + 12}
              x2={CROWD_HANDS[i][0]}
              y2={CROWD_HANDS[i][1]}
              stroke={INK}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx={CROWD_HANDS[i][0]} cy={CROWD_HANDS[i][1]} r="5" fill={INK} />
          </g>
        ))}
      </g>
      {CROWD_HEADS.map((h, i) => (
        <g key={i}>
          <path
            d={`M${h.x - 17} 160 Q${h.x - 17} ${h.y + 14} ${h.x} ${h.y + 14} Q${h.x + 17} ${h.y + 14} ${h.x + 17} 160 Z`}
            fill={INK}
            stroke={PAPER}
            strokeWidth="2"
          />
          <circle cx={h.x} cy={h.y} r="10" fill={INK} stroke={PAPER} strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}

function Coin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 20} ${y} v7 a20 7 0 0 0 40 0 v-7`} fill={INK} />
      <ellipse cx={x} cy={y} rx="20" ry="7" fill={PAPER} stroke={INK} strokeWidth="3" />
    </g>
  )
}

export function CoinsIcon({ className }: IconProps) {
  const stacks = [
    { x: 42, n: 3 },
    { x: 80, n: 6 },
    { x: 118, n: 4 },
  ]
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <Shadow cy={142} rx={62} />
      {stacks.map((s) =>
        Array.from({ length: s.n }).map((_, k) => {
          const y = 130 - k * 10
          const isTop = s.n === 6 && k === s.n - 1
          return isTop ? (
            <g key={`${s.x}-${k}`} className={`${MOVE} group-hover:-translate-y-[16px] group-hover:rotate-12`}>
              <Coin x={s.x} y={y} />
            </g>
          ) : (
            <Coin key={`${s.x}-${k}`} x={s.x} y={y} />
          )
        }),
      )}
      <line x1="40" y1="8" x2="40" y2="30" stroke={INK} strokeWidth="2" />
      <g className={`${MOVE} [transform-origin:50%_0%] -rotate-[8deg] group-hover:rotate-[8deg]`}>
        <path d="M22 30 H58 V62 H22 L14 46 Z" fill={INK} />
        <circle cx="22" cy="46" r="3" fill={PAPER} />
        <text
          x="40"
          y="51"
          textAnchor="middle"
          fontFamily="var(--font-jetbrains), monospace"
          fontWeight="800"
          fontSize="13"
          fill={PAPER}
        >
          €€€
        </text>
      </g>
    </svg>
  )
}

/* ---------- COMPETITION ---------- */

function Stall({ x, y, color = INK, fill = PAPER }: { x: number; y: number; color?: string; fill?: string }) {
  return (
    <g>
      <path d={`M${x + 4} ${y + 10} V${y + 32} M${x + 36} ${y + 10} V${y + 32}`} stroke={color} strokeWidth="2.5" />
      <rect x={x} y={y + 20} width="40" height="14" fill={fill} stroke={color} strokeWidth="2.5" />
      <path
        d={`M${x - 2} ${y} H${x + 42} V${y + 8} q-5.5 6 -11 0 q-5.5 6 -11 0 q-5.5 6 -11 0 q-5.5 6 -11 0 Z`}
        fill={color}
      />
      <rect x={x + 8} y={y} width="6" height="8" fill={fill} />
      <rect x={x + 25} y={y} width="6" height="8" fill={fill} />
    </g>
  )
}

export function CrowdedMarketIcon({ className }: IconProps) {
  const xs = [16, 60, 104]
  const ys = [36, 78, 120]
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <g className="group-hover:animate-[jitter_0.22s_steps(2)_infinite]">
        {ys.map((y) => xs.map((x) => <Stall key={`${x}-${y}`} x={x} y={y} />))}
      </g>
      <g className={`${MOVE} group-hover:-translate-x-[8px] group-hover:translate-y-[6px]`}>
        <path d="M152 4 C 146 16, 132 22, 116 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M124 14 L114 22 L124 30" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text
        x="8"
        y="22"
        fontFamily="var(--font-jetbrains), monospace"
        fontWeight="800"
        fontSize="13"
        fill={INK}
      >
        ×500
      </text>
    </svg>
  )
}

export function BarrierIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <g opacity="0.3">
        <Stall x={50} y={98} />
        <Stall x={94} y={98} />
      </g>
      <line x1="6" y1="142" x2="154" y2="142" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="124" y="56" width="6" height="86" fill={INK} />
      <circle cx="127" cy="46" r="18" fill={PAPER} stroke={INK} strokeWidth="4" />
      <rect x="115" y="42" width="24" height="8" fill={INK} />
      <rect x="18" y="92" width="14" height="50" rx="2" fill={INK} />
      <rect x="10" y="136" width="30" height="6" fill={INK} />
      <g
        className="-rotate-[30deg] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0"
        style={{ transformOrigin: '25px 98px', transformBox: 'view-box' }}
      >
        <rect x="22" y="92" width="100" height="12" rx="2" fill={PAPER} stroke={INK} strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${36 + i * 18} 92 h9 l-6 12 h-9 Z`} fill={INK} />
        ))}
        <circle cx="25" cy="98" r="6" fill={INK} stroke={PAPER} strokeWidth="2" />
      </g>
    </svg>
  )
}

/* ---------- MARGIN ---------- */

export function PriceCutIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <Shadow cy={146} rx={46} />
      <g className={`${MOVE} -rotate-[8deg] group-hover:rotate-[4deg] group-hover:translate-y-[10px]`}>
        <path
          d="M12 46 H94 L120 80 L94 114 H12 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="80" r="5.5" fill={INK} />
        <text
          x="54"
          y="89"
          textAnchor="middle"
          fontFamily="var(--font-jetbrains), monospace"
          fontWeight="800"
          fontSize="26"
          fill={INK}
        >
          -50%
        </text>
        <line x1="20" y1="104" x2="90" y2="104" stroke={INK} strokeWidth="2" strokeDasharray="4 4" />
      </g>
      <g className={`${MOVE} group-hover:translate-y-[12px]`}>
        <path d="M144 14 V112" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path
          d="M128 98 L144 116 L160 98"
          stroke={INK}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="30" cy="132" r="5" fill={INK} className={`${MOVE} group-hover:translate-y-[6px]`} />
      <circle cx="52" cy="138" r="4" fill={INK} className={`${MOVE} delay-75 group-hover:translate-y-[8px]`} />
    </svg>
  )
}

export function VaultCoinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <path
        d="M80 14 L132 32 V78 C132 110 110 132 80 146 C50 132 28 110 28 78 V32 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M80 26 L120 40 V78 C120 102 104 120 80 132" stroke={INK} strokeWidth="2" opacity="0.25" />
      <g className={`${MOVE} group-hover:scale-110 group-hover:-rotate-[10deg]`}>
        <circle cx="80" cy="82" r="30" fill={INK} />
        <circle cx="80" cy="82" r="22" stroke={PAPER} strokeWidth="2" strokeDasharray="3 4" />
        <text
          x="80"
          y="94"
          textAnchor="middle"
          fontFamily="var(--font-bricolage), sans-serif"
          fontWeight="800"
          fontSize="34"
          fill={PAPER}
        >
          €
        </text>
      </g>
      <path
        d={sparkle(24, 26, 8)}
        fill={INK}
        className={`${MOVE} scale-50 opacity-40 group-hover:scale-110 group-hover:opacity-100`}
      />
      <path
        d={sparkle(140, 130, 7)}
        fill={INK}
        className={`${MOVE} scale-50 opacity-40 delay-75 group-hover:scale-110 group-hover:opacity-100`}
      />
    </svg>
  )
}

/* ---------- TREND ---------- */

function ChartFrame() {
  return (
    <>
      {[48, 76, 104].map((y) => (
        <line key={y} x1="24" y1={y} x2="146" y2={y} stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" opacity="0.35" />
      ))}
      <path d="M22 18 V132 H148" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

export function FlatLineIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <ChartFrame />
      <g className={`${MOVE} group-hover:translate-y-[-3px]`}>
        <path
          d="M26 92 L46 88 L66 93 L86 88 L106 92 L126 87 L142 90"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="142" cy="90" r="6" fill={INK} stroke={PAPER} strokeWidth="2.5" />
      </g>
      <text
        x="148"
        y="152"
        textAnchor="end"
        fontFamily="var(--font-jetbrains), monospace"
        fontWeight="800"
        fontSize="11"
        fill={INK}
      >
        5 ANS
      </text>
    </svg>
  )
}

export function RocketLineIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <ChartFrame />
      <path d="M26 122 L50 118 L70 112 L90 98 L106 76 L118 52 L126 30 V132 H26 Z" fill={INK} opacity="0.12" />
      <path
        d="M26 122 L50 118 L70 112 L90 98 L106 76 L118 52 L126 30"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M115 39 L126 30 L128.5 44" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g className={`${MOVE} scale-75 opacity-60 group-hover:scale-125 group-hover:opacity-100`}>
        <path
          d="M134 22 L142 12 M138 32 L150 30 M126 18 L126 6"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      <text
        x="148"
        y="152"
        textAnchor="end"
        fontFamily="var(--font-jetbrains), monospace"
        fontWeight="800"
        fontSize="11"
        fill={INK}
      >
        3 MOIS
      </text>
    </svg>
  )
}

/* ---------- SUPPLY ---------- */

export function GemIcon({ className }: IconProps) {
  const rays = [
    'M80 16 V4',
    'M44 28 L36 18',
    'M116 28 L124 18',
    'M26 56 L14 52',
    'M134 56 L146 52',
  ]
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <g className={`${MOVE} opacity-50 group-hover:scale-110 group-hover:opacity-100`}>
        {rays.map((d) => (
          <path key={d} d={d} stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        ))}
      </g>
      <g className={`${MOVE} group-hover:-translate-y-[10px]`}>
        <path
          d="M54 34 L106 34 L122 52 L80 108 L38 52 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M38 52 H122 M54 34 L66 52 L80 108 L94 52 L106 34 M66 52 L80 34 L94 52"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M66 52 L80 108 L94 52 Z" fill={INK} opacity="0.12" />
      </g>
      <rect x="44" y="122" width="72" height="8" fill={PAPER} stroke={INK} strokeWidth="3" />
      <rect x="36" y="130" width="88" height="16" fill={INK} />
      <text
        x="80"
        y="142"
        textAnchor="middle"
        fontFamily="var(--font-jetbrains), monospace"
        fontWeight="800"
        fontSize="9"
        fill={PAPER}
        letterSpacing="2"
      >
        PARFAIT
      </text>
    </svg>
  )
}

export function BrokenChainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <g transform="rotate(-14 80 80)">
        <g className={`${MOVE} group-hover:-translate-x-[8px] group-hover:-rotate-[8deg]`}>
          <rect x="8" y="66" width="50" height="28" rx="14" stroke={INK} strokeWidth="8" />
          <rect x="46" y="75" width="26" height="10" rx="5" fill={INK} />
        </g>
        <g className={`${MOVE} group-hover:translate-x-[8px] group-hover:rotate-[8deg]`}>
          <rect x="88" y="75" width="26" height="10" rx="5" fill={INK} />
          <rect x="102" y="66" width="50" height="28" rx="14" stroke={INK} strokeWidth="8" />
        </g>
        <path
          d="M86 46 L72 76 L82 78 L74 112 L94 70 L84 68 L92 46 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className={`${MOVE} group-hover:scale-110`}
        />
      </g>
      <g className={`${MOVE} opacity-70 group-hover:translate-y-[6px] group-hover:opacity-100`}>
        <path d="M56 126 l6 -3.5 l6 3.5 v7 l-6 3.5 l-6 -3.5 Z" fill={INK} />
        <path d="M98 134 l5 -3 l5 3 v6 l-5 3 l-5 -3 Z" fill={INK} />
      </g>
      <path d="M62 34 L56 26 M100 36 L106 28 M80 30 V20" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function TruckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={className}>
      <path d="M4 70 H20 M0 86 H16 M6 102 H22" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="14" y1="126" x2="154" y2="126" stroke={INK} strokeWidth="2" strokeDasharray="6 6" opacity="0.5" />
      <g className={`${MOVE} group-hover:translate-x-[8px]`}>
        <rect x="24" y="52" width="78" height="56" rx="3" fill={PAPER} stroke={INK} strokeWidth="3.5" />
        <rect x="48" y="66" width="30" height="26" stroke={INK} strokeWidth="3" />
        <path d="M48 76 H78 M63 66 V76" stroke={INK} strokeWidth="3" />
        <path
          d="M102 68 H126 L146 90 V108 H102 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M108 74 H124 L136 88 H108 Z" fill={INK} />
        <circle cx="46" cy="110" r="12" fill={INK} />
        <circle cx="46" cy="110" r="4" fill={PAPER} />
        <circle cx="124" cy="110" r="12" fill={INK} />
        <circle cx="124" cy="110" r="4" fill={PAPER} />
      </g>
    </svg>
  )
}
