'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { SCORE_ITEMS, SCORECARD_ACCENT, type ScoreItem } from './data'
import { ActionButton, EASE_OUT, SplitWords } from './ui'

function Meter({ open }: { open: boolean }) {
  return (
    <span className="flex items-end gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((k) => (
        <motion.span
          key={k}
          className="h-3 w-1 origin-bottom bg-ink"
          initial={false}
          animate={{ scaleY: open ? 1 : 0.15 }}
          transition={{ delay: open ? 0.35 + k * 0.06 : 0, duration: 0.3 }}
        />
      ))}
    </span>
  )
}

function FlipCard({
  item,
  index,
  open,
  onToggle,
}: {
  item: ScoreItem
  index: number
  open: boolean
  onToggle: () => void
}) {
  const Icon = item.Icon
  const num = `0${index + 1}`
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.08, duration: 0.6, ease: EASE_OUT }}
      className={`[perspective:1200px] ${
        index === 4 ? 'col-span-2 w-[calc(50%-0.375rem)] justify-self-center sm:col-span-1 sm:w-full' : ''
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={open}
        aria-label={open ? `${item.name} : ${item.def}` : `Révéler le critère ${num}`}
        className="group relative block aspect-[3/4] w-full rounded-md text-left outline-none focus-visible:ring-4 focus-visible:ring-paper/60 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: open ? 180 : 0 }}
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 80, damping: 13 }}
        >
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-md border border-foreground/15 bg-[#151311] p-3 transition-colors [backface-visibility:hidden] group-hover:border-foreground/40 sm:p-4"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(242,237,228,0.03) 0 1px, transparent 1px 10px)',
            }}
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Critère</span>
              <span>{num}/05</span>
            </div>
            <span
              className="font-display text-[clamp(4rem,9vw,7rem)] font-extrabold leading-none tracking-[-0.06em]"
              style={{ WebkitTextStroke: `1.5px ${item.color}`, color: 'transparent' }}
            >
              {num}
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full" style={{ backgroundColor: item.color }} />
                <span className="relative size-2 rounded-full" style={{ backgroundColor: item.color }} />
              </span>
              Retourner
            </span>
          </div>

          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-md p-3 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-4"
            style={{ backgroundColor: item.color }}
          >
            <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
              <span>{num}</span>
              <Meter open={open} />
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center py-2">
              <Icon className="h-full max-h-[150px] w-full" />
            </div>
            <p className="font-display text-base font-extrabold uppercase leading-none tracking-tight sm:text-xl">
              {item.name}
            </p>
            <p className="mt-1.5 text-xs leading-snug sm:text-sm">{item.def}</p>
          </div>
        </motion.div>
      </button>
    </motion.div>
  )
}

export function ScorecardScreen({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState<boolean[]>(() => SCORE_ITEMS.map(() => false))
  const count = open.filter(Boolean).length
  const all = count === SCORE_ITEMS.length

  function toggle(i: number) {
    setOpen((prev) => prev.map((v, k) => (k === i ? !v : v)))
  }

  return (
    <section className="relative isolate flex min-h-dvh flex-col px-5 pb-16 pt-24 md:px-12 md:pb-20 md:pt-28">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
        >
          Débrief — Dossier 001
        </motion.p>

        <h2 id="screen-title" tabIndex={-1} className="mt-5 font-display uppercase outline-none">
          <span className="block text-[clamp(1.25rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-muted-foreground">
            <SplitWords text="Récapitulez :" delay={0.35} />
          </span>
          <span className="mt-1 block text-[clamp(2.5rem,8vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.05em]">
            <SplitWords text="Les 5 critères" delay={0.45} stagger={0.07} />
          </span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Touchez chaque carte pour la retourner — <span className="text-foreground">{count}/5</span>
          </p>
          {!all && (
            <button
              type="button"
              onClick={() => setOpen(SCORE_ITEMS.map(() => true))}
              className="rounded-sm font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground underline decoration-dotted underline-offset-4 outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
            >
              Tout révéler
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {SCORE_ITEMS.map((item, i) => (
            <FlipCard key={item.name} item={item} index={i} open={open[i]} onToggle={() => toggle(i)} />
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: all ? 1 : 0.45 }}
            transition={{ duration: 0.6, delay: all ? 0.4 : 1 }}
          >
            <p className="max-w-3xl text-balance font-display text-xl font-semibold leading-snug md:text-3xl">
              Un produit winner score haut sur les 5 critères. Si un critère est faible, le produit n&apos;est pas
              winner. <span className="font-extrabold">C&apos;est ça, la méthode.</span>
            </p>
            <div className="mt-5 flex h-1.5 max-w-sm gap-1" aria-hidden>
              {SCORE_ITEMS.map((item, i) => (
                <motion.span
                  key={item.name}
                  className="h-full flex-1 origin-left"
                  style={{ backgroundColor: item.color }}
                  initial={false}
                  animate={{ scaleX: open[i] ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                />
              ))}
            </div>
          </motion.div>
          <div>
            <ActionButton label="Suivant" onClick={onNext} accent={SCORECARD_ACCENT} delay={1.2} />
          </div>
        </div>
      </div>
    </section>
  )
}
