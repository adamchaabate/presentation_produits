'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { AnswerCard, type CardState } from './answer-card'
import type { Challenge } from './data'
import { SceneBackdrop } from './scenes'
import { ActionButton, EASE_IN_OUT, EASE_OUT, SplitWords, usePointerParallax } from './ui'

type ChallengeScreenProps = {
  challenge: Challenge
  selected: string | null
  onSelect: (id: string) => void
  onNext: () => void
}

export function ChallengeScreen({ challenge, selected, onSelect, onNext }: ChallengeScreenProps) {
  const revealed = selected !== null
  const isCorrect = selected === challenge.correct
  const count = challenge.choices.length

  function stateFor(id: string): CardState {
    if (!revealed) return 'idle'
    if (id === selected) return isCorrect ? 'picked-correct' : 'picked-wrong'
    if (id === challenge.correct) return 'missed-correct'
    return 'dimmed'
  }

  return (
    <section className="relative isolate flex min-h-dvh flex-col overflow-hidden px-5 pb-16 pt-24 md:px-12 md:pb-20 md:pt-28">
      <SceneBackdrop id={challenge.id} color={challenge.accent} />
      <BackdropWord revealed={revealed} number={challenge.number} word={challenge.criterion} color={challenge.accent} />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em]"
        >
          <span style={{ color: challenge.accent }}>Challenge {challenge.number}</span>
          <span aria-hidden className="h-px w-8 bg-foreground/30" />
          <span className="text-muted-foreground">Critère&nbsp;:</span>
          <Redacted word={challenge.criterion} revealed={revealed} color={challenge.accent} />
        </motion.div>

        <h2
          id="screen-title"
          tabIndex={-1}
          className="mt-5 max-w-4xl text-balance font-display text-[clamp(1.65rem,3.8vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] outline-none"
        >
          <SplitWords text={challenge.question} delay={0.45} />
        </h2>

        <div
          className={`mt-8 grid gap-3 sm:gap-4 md:mt-12 md:gap-5 ${
            count === 3 ? 'max-w-5xl grid-cols-3' : 'max-w-3xl grid-cols-2'
          }`}
        >
          {challenge.choices.map((choice, i) => (
            <AnswerCard
              key={choice.id}
              choice={choice}
              index={i}
              count={count}
              state={stateFor(choice.id)}
              onSelect={onSelect}
            />
          ))}
        </div>

        <AnimatePresence>
          {revealed && <RevealPanel key="reveal" challenge={challenge} isCorrect={isCorrect} onNext={onNext} />}
        </AnimatePresence>
      </div>
    </section>
  )
}

function Redacted({ word, revealed, color }: { word: string; revealed: boolean; color: string }) {
  return (
    <span className="relative inline-block">
      <span className={revealed ? 'font-bold' : 'invisible font-bold'} style={{ color }} aria-hidden={!revealed}>
        {word}
      </span>
      {!revealed && <span className="sr-only">masqué</span>}
      <motion.span
        aria-hidden
        className="absolute -inset-x-1 -inset-y-0.5 origin-right bg-foreground"
        initial={false}
        animate={{ scaleX: revealed ? 0 : 1 }}
        transition={{ duration: 0.6, delay: revealed ? 0.5 : 0, ease: EASE_IN_OUT }}
      />
    </span>
  )
}

function BackdropWord({
  revealed,
  number,
  word,
  color,
}: {
  revealed: boolean
  number: string
  word: string
  color: string
}) {
  const { x, y } = usePointerParallax(30)
  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none absolute -bottom-[0.12em] right-[-0.04em] -z-10 select-none whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.06em] opacity-30"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={revealed ? 'word' : 'number'}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className={`block ${revealed ? 'text-[clamp(5rem,19vw,19rem)]' : 'text-[clamp(10rem,34vw,30rem)]'}`}
          style={{ WebkitTextStroke: `1.5px ${color}`, color: 'transparent' }}
        >
          {revealed ? word : number}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  )
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function Highlighted({ text, tokens, color }: { text: string; tokens: string[]; color: string }) {
  const parts = text.split(new RegExp(`(${tokens.map(escapeRegExp).join('|')})`))
  return (
    <>
      {parts.map((part, i) => {
        const idx = tokens.indexOf(part)
        if (idx === 0) {
          return (
            <strong key={i} className="font-extrabold" style={{ color }}>
              {part}
            </strong>
          )
        }
        if (idx > 0) {
          return (
            <span
              key={i}
              className="mx-0.5 inline-block rounded-sm border border-foreground/25 bg-foreground/5 px-2 py-0.5 font-mono text-[0.78em] text-foreground"
            >
              {part}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

function RevealPanel({
  challenge,
  isCorrect,
  onNext,
}: {
  challenge: Challenge
  isCorrect: boolean
  onNext: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = window.setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 950)
    return () => window.clearTimeout(t)
  }, [])

  const { accent, criterion } = challenge

  return (
    <motion.div
      ref={ref}
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.55, duration: 0.3 }}
      className="relative mt-12 md:mt-16"
    >
      <motion.div
        aria-hidden
        className="h-px origin-left"
        style={{ backgroundColor: accent }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.6, duration: 0.9, ease: EASE_IN_OUT }}
      />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.25em]">
        <span style={{ color: accent }}>
          {isCorrect ? 'Verdict — bonne intuition' : 'Verdict — c\u2019était un piège'}
        </span>
        <span className="text-muted-foreground">Critère débloqué {challenge.number}/05</span>
      </div>

      <p
        className="mt-3 flex overflow-hidden font-display text-[clamp(2.75rem,10vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.05em]"
        style={{ color: accent }}
      >
        <span className="sr-only">{criterion}</span>
        {criterion.split('').map((letter, i) => (
          <motion.span
            aria-hidden
            key={i}
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ delay: 0.75 + i * 0.035, duration: 0.75, ease: EASE_OUT }}
          >
            {letter}
          </motion.span>
        ))}
      </p>

      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6, ease: EASE_OUT }}
          className="max-w-2xl text-pretty text-lg leading-snug text-foreground/85 md:text-xl"
        >
          <Highlighted text={challenge.reveal} tokens={challenge.highlights} color={accent} />
        </motion.p>
        <div>
          <ActionButton label="Suivant" onClick={onNext} accent={accent} delay={1.45} />
        </div>
      </div>
    </motion.div>
  )
}
