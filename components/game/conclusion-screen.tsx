'use client'

import { motion } from 'framer-motion'
import { HOOK_ACCENT, SCORE_ITEMS } from './data'
import { INK, PAPER } from './illustrations'
import { ActionButton, EASE_OUT } from './ui'

const BADGES = [
  { x: 55, y: 131 },
  { x: 114, y: 47 },
  { x: 200, y: 20 },
  { x: 286, y: 47 },
  { x: 345, y: 131 },
]

const RAY_LINES = [
  'M200 80 V30', 'M246 92 L271 49', 'M278 124 L321 99', 'M290 170 H340', 'M278 216 L321 241',
  'M122 216 L79 241', 'M110 170 H60', 'M122 124 L79 99', 'M154 92 L129 49',
]

function Trophy() {
  return (
    <svg viewBox="0 0 400 320" fill="none" aria-hidden className="w-[min(78vw,360px)]">
      <g
        className="animate-[spin_40s_linear_infinite]"
        style={{ transformOrigin: '200px 170px', transformBox: 'view-box' }}
      >
        {RAY_LINES.map((d) => (
          <path key={d} d={d} stroke={HOOK_ACCENT} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        ))}
      </g>
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: EASE_OUT }}
      >
        <rect x="140" y="230" width="120" height="22" fill={PAPER} />
        <rect x="120" y="252" width="160" height="26" fill="#cfc8bb" />
        <rect x="100" y="278" width="200" height="30" fill="#9d968a" />
        <text
          x="200"
          y="246"
          textAnchor="middle"
          fontFamily="var(--font-jetbrains), monospace"
          fontWeight="800"
          fontSize="12"
          letterSpacing="3"
          fill={INK}
        >
          N°1
        </text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { delay: 0.5, duration: 0.6 },
          y: { delay: 1.1, duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <path d="M200 124 L252 152 L200 180 L148 152 Z" fill={HOOK_ACCENT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M148 152 L200 180 L200 228 L148 200 Z" fill={HOOK_ACCENT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M252 152 L200 180 L200 228 L252 200 Z" fill={HOOK_ACCENT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M148 152 L200 180 L200 228 L148 200 Z" fill={INK} opacity="0.15" />
        <path d="M252 152 L200 180 L200 228 L252 200 Z" fill={INK} opacity="0.32" />
        <path d="M174 138 L226 166" stroke={INK} strokeWidth="3" />
      </motion.g>
      {SCORE_ITEMS.map((item, i) => (
        <motion.g
          key={item.name}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9 + i * 0.1, type: 'spring', stiffness: 300, damping: 15 }}
        >
          <circle cx={BADGES[i].x} cy={BADGES[i].y} r="22" fill={item.color} stroke={INK} strokeWidth="3" />
          <text
            x={BADGES[i].x}
            y={BADGES[i].y + 7}
            textAnchor="middle"
            fontFamily="var(--font-bricolage), sans-serif"
            fontWeight="800"
            fontSize="20"
            fill={INK}
          >
            {item.name[0]}
          </text>
        </motion.g>
      ))}
    </svg>
  )
}

function Letters({ text, delay, color }: { text: string; delay: number; color?: string }) {
  return (
    <span className="flex justify-center overflow-hidden pb-[0.04em]" style={{ color }}>
      {text.split('').map((l, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '110%', rotate: 8 }}
          animate={{ y: '0%', rotate: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.85, ease: EASE_OUT }}
        >
          {l}
        </motion.span>
      ))}
    </span>
  )
}

export function ConclusionScreen({ onReplay, onNext }: { onReplay: () => void; onNext?: () => void }) {
  return (
    <section className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center md:px-12">
      <Trophy />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
      >
        Mission 001 — Statut&nbsp;: terminée
      </motion.p>
      <h2
        id="screen-title"
        tabIndex={-1}
        aria-label="Mission accomplie"
        className="mt-4 font-display text-[clamp(3rem,11vw,10rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em] outline-none"
      >
        <span aria-hidden>
          <Letters text="Mission" delay={0.5} />
          <Letters text="Accomplie" delay={0.75} color={HOOK_ACCENT} />
        </span>
      </h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.7, ease: EASE_OUT }}
        className="mt-8 max-w-xl text-balance text-lg leading-snug text-foreground/85 md:text-2xl"
      >
        Maintenant vous savez reconnaître un produit winner… avant même de le créer.
      </motion.p>
      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 flex flex-wrap justify-center gap-2"
        aria-label="Les 5 critères"
      >
        {SCORE_ITEMS.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2 border border-foreground/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em]"
          >
            <span className="size-2 rounded-full" style={{ backgroundColor: item.color }} aria-hidden />
            {item.name}
          </li>
        ))}
      </motion.ul>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        {onNext && (
          <ActionButton label="Clôturer la mission" onClick={onNext} accent={HOOK_ACCENT} delay={1.7} />
        )}
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9 }}
          onClick={onReplay}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-all hover:border-[#10b981]/70 hover:text-foreground cursor-pointer outline-none"
        >
          <span>Rejouer</span>
        </motion.button>
      </div>
    </section>
  )
}
