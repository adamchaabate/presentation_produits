'use client'

import { motion } from 'framer-motion'
import type { ChallengeId } from './data'
import { usePointerParallax } from './ui'

const DRAW = { initial: { pathLength: 0 }, animate: { pathLength: 1 } }

function DemandScene() {
  const blips = [
    [520, 250],
    [610, 380],
    [300, 300],
    [460, 560],
    [250, 480],
    [660, 520],
    [380, 180],
    [560, 640],
    [200, 380],
    [700, 300],
    [340, 640],
    [480, 330],
  ]
  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="absolute -right-[35%] top-[6%] w-[130%] max-w-[900px] md:-right-[6%] md:w-[62%]"
    >
      {[80, 150, 220, 290, 360].map((r, i) => (
        <motion.circle
          key={r}
          cx="400"
          cy="400"
          r={r}
          strokeDasharray={i % 2 ? '4 10' : undefined}
          {...DRAW}
          transition={{ duration: 1.8, delay: 0.2 + i * 0.12 }}
        />
      ))}
      <path d="M400 20 V780 M20 400 H780" strokeDasharray="2 10" />
      <g
        className="animate-[spin_10s_linear_infinite]"
        style={{ transformOrigin: '400px 400px', transformBox: 'view-box' }}
      >
        <path d="M400 400 L400 40 A360 360 0 0 1 654 146 Z" fill="currentColor" fillOpacity="0.14" stroke="none" />
      </g>
      {blips.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="currentColor" stroke="none" />
          {i % 3 === 0 && (
            <circle cx={x} cy={y} r="14" className="animate-ping" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          )}
        </g>
      ))}
    </svg>
  )
}

function CompetitionScene() {
  const rows = [0, 1, 2]
  const cols = Array.from({ length: 13 })
  return (
    <svg
      viewBox="0 0 1300 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="absolute bottom-[4%] left-1/2 w-[220%] -translate-x-1/2 md:w-[120%]"
    >
      {rows.map((r) =>
        cols.map((_, i) => {
          const x = i * 100 + (r % 2) * 50 - 20
          const y = 40 + r * 106
          return (
            <motion.g
              key={`${r}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (r * 13 + i) * 0.015, duration: 0.5 }}
            >
              <path d={`M${x} ${y} h80 v16 q-10 10 -20 0 q-10 10 -20 0 q-10 10 -20 0 q-10 10 -20 0 Z`} />
              <path d={`M${x + 8} ${y + 16} v46 M${x + 72} ${y + 16} v46`} />
              <path d={`M${x} ${y + 44} h80 v20 h-80 Z`} />
            </motion.g>
          )
        }),
      )}
    </svg>
  )
}

function MarginScene() {
  const notes = [
    { w: 300, x: 40 },
    { w: 236, x: 380 },
    { w: 184, x: 652 },
    { w: 142, x: 870 },
    { w: 108, x: 1044 },
    { w: 80, x: 1184 },
  ]
  return (
    <svg
      viewBox="0 0 1300 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="absolute bottom-[6%] left-1/2 w-[200%] -translate-x-1/2 md:w-[110%]"
    >
      <motion.path d="M40 60 C 400 80, 800 200, 1270 330" strokeDasharray="6 10" {...DRAW} transition={{ duration: 2 }} />
      {notes.map((n, i) => {
        const h = n.w * 0.5
        const y = 430 - h
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <rect x={n.x} y={y} width={n.w} height={h} rx="6" />
            <rect x={n.x + 10} y={y + 10} width={n.w - 20} height={h - 20} rx="3" strokeDasharray="3 6" />
            <circle cx={n.x + n.w / 2} cy={y + h / 2} r={h * 0.24} />
            <path d={`M${n.x + n.w / 2} ${y - 46} v26 m-10 -10 l10 10 l10 -10`} />
          </motion.g>
        )
      })}
    </svg>
  )
}

function TrendScene() {
  return (
    <svg
      viewBox="0 0 1200 600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="absolute inset-x-0 bottom-[2%] w-[180%] md:w-full"
    >
      {[100, 200, 300, 400, 500].map((y) => (
        <line key={y} x1="0" y1={y} x2="1200" y2={y} strokeDasharray="2 12" strokeOpacity="0.6" />
      ))}
      {[200, 400, 600, 800, 1000].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="600" strokeDasharray="2 12" strokeOpacity="0.4" />
      ))}
      <motion.path
        d="M0 430 C 200 420, 400 440, 600 428 S 1000 436, 1200 424"
        strokeWidth="3"
        {...DRAW}
        transition={{ duration: 2.2, delay: 0.3 }}
      />
      <motion.path
        d="M0 540 C 400 535, 700 520, 860 440 S 1060 200, 1190 30"
        strokeWidth="5"
        {...DRAW}
        transition={{ duration: 2.4, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.circle
        cx="1190"
        cy="30"
        r="10"
        fill="currentColor"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
      />
    </svg>
  )
}

function SupplyScene() {
  return (
    <svg
      viewBox="0 0 1200 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      className="absolute bottom-[4%] left-1/2 w-[210%] -translate-x-1/2 md:w-[115%]"
    >
      <path d="M60 420 V220 L120 160 V220 L180 160 V220 L240 160 V220 L300 220 V420 Z" />
      <path d="M300 220 V80 H336 V220 M360 220 V110 L372 96 L380 116 L390 104 V220" />
      <path d="M300 420 H420 V220 H300" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={80 + c * 52} y={250 + r * 50} width="30" height="28" />
        )),
      )}
      <path d="M318 70 c -10 -20 10 -30 0 -50" strokeDasharray="4 8" />
      <path d="M420 380 H592 M612 380 H760" />
      {[440, 480, 520, 560, 640, 680, 720].map((x) => (
        <circle key={x} cx={x} cy="392" r="10" />
      ))}
      <motion.path
        d="M592 340 L604 362 L594 378 L608 400 L598 420"
        strokeWidth="3"
        {...DRAW}
        transition={{ duration: 0.8, delay: 0.6 }}
      />
      <g transform="translate(810 250)">
        <rect x="0" y="40" width="220" height="120" rx="4" />
        <path d="M220 80 H290 L340 130 V160 H220 Z" />
        <circle cx="60" cy="168" r="24" />
        <circle cx="290" cy="168" r="24" />
        <path d="M60 70 L160 130 M160 70 L60 130" strokeWidth="4" />
      </g>
      <motion.path
        d="M0 448 L120 440 L160 452 L260 436 L300 452 L420 440 L470 454 L600 438 L660 452 L820 442 L880 454 L1200 440"
        {...DRAW}
        transition={{ duration: 2, delay: 0.3 }}
      />
    </svg>
  )
}

const SCENES: Record<ChallengeId, () => React.JSX.Element> = {
  demand: DemandScene,
  competition: CompetitionScene,
  margin: MarginScene,
  trend: TrendScene,
  supply: SupplyScene,
}

export function SceneBackdrop({ id, color }: { id: ChallengeId; color: string }) {
  const { x, y } = usePointerParallax(-16)
  const Scene = SCENES[id]
  return (
    <motion.div
      aria-hidden
      style={{ x, y, color }}
      className="pointer-events-none absolute inset-0 -z-20 opacity-[0.17] [mask-image:radial-gradient(ellipse_at_65%_60%,black_25%,transparent_78%)]"
    >
      <Scene />
    </motion.div>
  )
}
