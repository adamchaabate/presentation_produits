'use client'

import { motion } from 'framer-motion'
import { HOOK_ACCENT } from './data'
import { INK } from './illustrations'
import { ActionButton, EASE_OUT, RevealLine, StarGlyph } from './ui'
import { Lock } from 'lucide-react'

const WINNER_INDEX = 6

function ProductBox({ index, winner }: { index: number; winner: boolean }) {
  const failOrder = index < WINNER_INDEX ? index : index - 1
  const failDelay = 1.5 + failOrder * 0.13
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 + index * 0.05, duration: 0.5, ease: EASE_OUT }}
      className="relative isolate aspect-square"
    >
      {winner && (
        <motion.span
          className="absolute inset-[10%] -z-10 rounded-full blur-xl"
          style={{ backgroundColor: HOOK_ACCENT }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.7, 0.35] }}
          transition={{ delay: 2.8, duration: 1.4 }}
        />
      )}
      <svg viewBox="0 0 60 60" className="h-full w-full overflow-visible" aria-hidden>
        <motion.g
          initial={{ opacity: 1 }}
          animate={{ opacity: winner ? 1 : 0.18 }}
          transition={{ delay: failDelay + 0.2, duration: 0.5 }}
        >
          <path
            d="M30 8 L52 20 L30 32 L8 20 Z"
            fill={winner ? HOOK_ACCENT : '#e9e3d8'}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 20 L30 32 L30 56 L8 44 Z"
            fill={winner ? HOOK_ACCENT : '#b9b2a6'}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M52 20 L30 32 L30 56 L52 44 Z"
            fill={winner ? HOOK_ACCENT : '#8d867b'}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {winner && (
            <>
              <path d="M8 20 L30 32 L30 56 L8 44 Z" fill={INK} opacity="0.15" />
              <path d="M52 20 L30 32 L30 56 L52 44 Z" fill={INK} opacity="0.32" />
            </>
          )}
        </motion.g>
        {winner ? (
          <motion.text
            x="41"
            y="43"
            textAnchor="middle"
            fontFamily="var(--font-bricolage), sans-serif"
            fontWeight="800"
            fontSize="16"
            fill="#f4efe6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
          >
            ?
          </motion.text>
        ) : (
          <motion.path
            d="M14 14 L46 46 M46 14 L14 46"
            stroke={HOOK_ACCENT}
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: failDelay, duration: 0.3 }}
          />
        )}
      </svg>
    </motion.div>
  )
}

function FailureFigure() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.9, ease: EASE_OUT }}
      className="relative border border-foreground/15 bg-[#12100e] p-5 md:p-7"
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span>Fig. 01</span>
        <span>10 produits lancés</span>
      </div>
      <div className="mt-6 grid grid-cols-5 gap-3 md:gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductBox key={i} index={i} winner={i === WINNER_INDEX} />
        ))}
      </div>
      <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-foreground/15 pt-5">
        <span
          className="font-display text-6xl font-extrabold leading-none tracking-[-0.05em] md:text-7xl"
          style={{ color: HOOK_ACCENT }}
        >
          90&nbsp;%
        </span>
        <span className="max-w-[11rem] text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
          échouent. Un seul survit. Lequel&nbsp;?
        </span>
      </figcaption>
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 2, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -7 }}
        transition={{ delay: 1.1, type: 'spring', stiffness: 380, damping: 18 }}
        className="absolute -right-2 -top-3 border-2 bg-background px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] md:-right-4"
        style={{ borderColor: HOOK_ACCENT, color: HOOK_ACCENT }}
      >
        Confidentiel
      </motion.span>
    </motion.figure>
  )
}

function Scribble() {
  return (
    <svg
      viewBox="0 0 300 120"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
      className="pointer-events-none absolute -inset-x-[8%] -inset-y-[14%] h-[128%] w-[116%]"
    >
      <motion.path
        d="M150 10 C 60 6, 8 30, 12 64 C 16 102, 110 116, 182 108 C 262 100, 296 76, 290 46 C 284 16, 200 2, 116 16"
        stroke={HOOK_ACCENT}
        strokeWidth="3.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.2, duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}

function Ticker() {
  const items = ['π-rate', 'Demand', 'Competition', 'Margin', 'Trend', 'Supply', 'Mission 001', '90 % échouent']
  const row = [...items, ...items]
  return (
    <div aria-hidden className="relative -mx-5 mt-14 overflow-hidden border-y border-foreground/10 py-3 md:-mx-12">
      <div className="marquee flex w-max animate-[marquee_38s_linear_infinite] whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-6 pr-6">
            {item}
            <StarGlyph className="size-2.5" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function HookScreen({ onStart, onLock }: { onStart: () => void; onLock?: () => void }) {
  return (
    <section className="relative isolate flex min-h-dvh flex-col overflow-hidden px-5 pt-24 md:px-12 md:pt-32">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:text-[11px]"
          >
            <span>Dossier n°001</span>
            <span aria-hidden className="h-px w-6 bg-foreground/30" />
            <span>Stratégie Produit</span>
            <span aria-hidden className="h-px w-6 bg-foreground/30" />
            <span className="font-bold text-foreground/80">Unité &pi;-rate</span>
          </motion.p>

          <h1 id="screen-title" tabIndex={-1} className="mt-8 outline-none">
            <RevealLine delay={0.25} className="font-mono text-xs font-bold uppercase tracking-[0.35em] sm:text-sm">
              <span style={{ color: HOOK_ACCENT }}>Mission 001&nbsp;:</span>
            </RevealLine>
            <span className="mt-4 block font-display text-[clamp(2.9rem,7.4vw,6.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em]">
              <RevealLine delay={0.35}>Trouvez</RevealLine>
              <RevealLine delay={0.45}>le produit</RevealLine>
              <span className="block pb-[0.06em] pt-[0.08em]">
                <motion.span
                  className="relative inline-block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.95, ease: EASE_OUT }}
                >
                  winner
                  <Scribble />
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: EASE_OUT }}
            className="mt-8 max-w-md text-pretty text-lg leading-snug text-foreground/80 md:text-xl"
          >
            Votre mission&nbsp;: choisir <span className="font-bold text-foreground">LE</span> produit qui réussira…
            sans le voir. <span className="font-bold text-foreground">90&nbsp;% des produits échouent.</span>{' '}
            Pourquoi&nbsp;? Découvrez-le.
          </motion.p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ActionButton label="Commencer la mission" onClick={onStart} accent={HOOK_ACCENT} delay={1.15} />
            {onLock && (
              <motion.button
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.25, duration: 0.5 }}
                onClick={onLock}
                className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-all hover:border-[#10b981]/70 hover:text-foreground hover:bg-[#10b981]/10 cursor-pointer outline-none"
              >
                <Lock className="size-3.5 text-[#10b981] transition-transform group-hover:scale-110" />
                <span>Retour au sas</span>
              </motion.button>
            )}
          </div>
        </div>

        <FailureFigure />
      </div>
      <Ticker />
    </section>
  )
}
