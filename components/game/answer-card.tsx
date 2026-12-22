'use client'

import { motion, useSpring } from 'framer-motion'
import { useRef } from 'react'
import type { Choice } from './data'

export type CardState = 'idle' | 'picked-correct' | 'picked-wrong' | 'missed-correct' | 'dimmed'

const STAMP: Partial<Record<CardState, string>> = {
  'picked-correct': 'Winner',
  'picked-wrong': 'Piège',
  'missed-correct': 'Bonne réponse',
}

const SHADOW = {
  none: '0px 0px 0px 0px rgba(242,237,228,0)',
  hover: '10px 14px 0px 0px rgba(242,237,228,0.92)',
  picked: '8px 10px 0px 0px rgba(242,237,228,0.92)',
  ring: '0px 0px 0px 4px rgba(242,237,228,0.9)',
}

type AnswerCardProps = {
  choice: Choice
  index: number
  count: number
  state: CardState
  onSelect: (id: string) => void
}

export function AnswerCard({ choice, index, count, state, onSelect }: AnswerCardProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const rotateX = useSpring(0, { stiffness: 220, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 20 })

  const interactive = state === 'idle'
  const picked = state === 'picked-correct' || state === 'picked-wrong'
  const dimmed = state === 'dimmed'
  const stamp = STAMP[state]
  const Icon = choice.Icon

  function handleMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!interactive || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 16)
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 16)
  }

  function resetTilt() {
    rotateX.set(0)
    rotateY.set(0)
  }

  const shadow = picked ? SHADOW.picked : state === 'missed-correct' ? SHADOW.ring : SHADOW.none
  const aspect = count === 3 ? 'aspect-[5/8] sm:aspect-[3/4] lg:aspect-square' : 'aspect-[3/4] lg:aspect-square'

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, rotate: (index - (count - 1) / 2) * 6 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 0.75 + index * 0.09, type: 'spring', stiffness: 110, damping: 15 }}
      className="[perspective:1000px]"
    >
      <motion.button
        ref={ref}
        type="button"
        disabled={!interactive}
        aria-pressed={picked}
        aria-label={`${choice.letter}. ${choice.label}${stamp ? ` — ${stamp}` : ''}`}
        onClick={() => {
          resetTilt()
          onSelect(choice.id)
        }}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, backgroundColor: choice.color }}
        initial={{ boxShadow: SHADOW.none }}
        animate={{
          opacity: dimmed ? 0.22 : 1,
          scale: picked ? 1.02 : dimmed ? 0.95 : 1,
          y: picked ? -6 : 0,
          boxShadow: shadow,
          filter: dimmed ? 'grayscale(0.8)' : 'grayscale(0)',
        }}
        whileHover={interactive ? { y: -10, boxShadow: SHADOW.hover } : undefined}
        whileTap={interactive ? { scale: 0.95 } : undefined}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className={`group relative flex w-full ${aspect} flex-col overflow-hidden rounded-md p-2.5 text-left text-ink outline-none focus-visible:ring-4 focus-visible:ring-paper/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:cursor-default sm:p-4 lg:p-5`}
      >
        <span aria-hidden className="pointer-events-none absolute inset-1.5 rounded-[4px] border border-ink/15" />
        <span className="relative flex items-start justify-between gap-2">
          <span className="font-mono text-[11px] font-bold sm:text-sm">{choice.letter}</span>
          <span className="hidden text-right font-mono text-[9px] uppercase tracking-[0.2em] opacity-70 sm:block">
            {choice.caption}
          </span>
        </span>
        <span className="relative flex min-h-0 flex-1 items-center justify-center py-2">
          <Icon className="h-full max-h-[230px] w-full" />
        </span>
        <span className="relative font-display text-[13px] font-extrabold uppercase leading-[0.95] tracking-[-0.01em] sm:text-lg lg:text-2xl">
          {choice.label}
        </span>

        {stamp && (
          <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.span
              initial={{ scale: 2.6, opacity: 0, rotate: -28 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 18,
                delay: state === 'missed-correct' ? 0.45 : 0.12,
              }}
              className={`whitespace-nowrap border-[3px] border-ink px-2 py-1 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] sm:text-sm ${
                state === 'picked-wrong' ? 'bg-paper text-ink' : 'bg-ink text-paper'
              }`}
            >
              {stamp}
            </motion.span>
          </span>
        )}
      </motion.button>
    </motion.div>
  )
}
