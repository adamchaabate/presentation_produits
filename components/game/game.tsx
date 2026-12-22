'use client'

import { AnimatePresence, MotionConfig, motion, type Variants } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Ambient, Grain } from './ambient'
import { ChallengeScreen } from './challenge-screen'
import { ConclusionScreen } from './conclusion-screen'
import { CHALLENGES, SCREEN_ACCENTS, SCREEN_LABELS, TOTAL_SCREENS } from './data'
import { HookScreen } from './hook-screen'
import { Hud } from './hud'
import { ScorecardScreen } from './scorecard-screen'
import { EASE_IN_OUT, EASE_OUT } from './ui'
import { MissionDoorScreen } from '@/components/mission-door-screen'
import { ClosingDoorScreen } from '@/components/closing-door-screen'

const screenVariants: Variants = {
  enter: { opacity: 0, y: 28, filter: 'blur(10px)' },
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: EASE_OUT, delay: 0.25 },
  },
  exit: { opacity: 0, y: -18, filter: 'blur(8px)', transition: { duration: 0.35, ease: 'easeIn' } },
}

function Curtain({ color, label }: { color: string; label: string }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 flex items-end p-6 md:p-12"
      style={{ backgroundColor: color }}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 100%)'] }}
      transition={{ duration: 1.15, times: [0, 0.42, 1], ease: [EASE_IN_OUT, EASE_IN_OUT] }}
    >
      <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-ink">{label}</span>
    </motion.div>
  )
}

export function Game() {
  const [hasEntered, setHasEntered] = useState(false)
  const [screen, setScreen] = useState(0)
  const [round, setRound] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const hasNavigated = useRef(false)

  const accent = SCREEN_ACCENTS[screen]

  const next = useCallback(() => {
    hasNavigated.current = true
    setScreen((s) => Math.min(s + 1, TOTAL_SCREENS - 1))
  }, [])

  const replay = useCallback(() => {
    hasNavigated.current = true
    setAnswers({})
    setRound((r) => r + 1)
    setScreen(0)
  }, [])

  const restartAll = useCallback(() => {
    hasNavigated.current = true
    setAnswers({})
    setRound((r) => r + 1)
    setScreen(0)
    setHasEntered(false)
  }, [])

  useEffect(() => {
    if (!hasNavigated.current) return
    const scrollTimer = window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 420)
    const focusTimer = window.setTimeout(() => {
      document.getElementById('screen-title')?.focus({ preventScroll: true })
    }, 800)
    return () => {
      window.clearTimeout(scrollTimer)
      window.clearTimeout(focusTimer)
    }
  }, [screen, round])

  function renderScreen() {
    if (screen === 0) return <HookScreen onStart={next} onLock={() => setHasEntered(false)} />
    if (screen <= CHALLENGES.length) {
      const challenge = CHALLENGES[screen - 1]
      return (
        <ChallengeScreen
          challenge={challenge}
          selected={answers[challenge.id] ?? null}
          onSelect={(id) => setAnswers((a) => ({ ...a, [challenge.id]: id }))}
          onNext={next}
        />
      )
    }
    if (screen === TOTAL_SCREENS - 3) return <ScorecardScreen onNext={next} />
    if (screen === TOTAL_SCREENS - 2) return <ConclusionScreen onNext={next} onReplay={replay} />
    return <ClosingDoorScreen onReplay={restartAll} />
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <motion.div
            key="door-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)', transition: { duration: 0.5, ease: 'easeIn' } }}
          >
            <MissionDoorScreen onUnlock={() => setHasEntered(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="game-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.7, ease: EASE_OUT } }}
            className="relative min-h-dvh"
            style={{ '--world': accent } as React.CSSProperties}
          >
            <Ambient accent={accent} />
            {screen < TOTAL_SCREENS - 1 && (
              <Hud screen={screen} total={TOTAL_SCREENS} accent={accent} onSkip={next} onLock={() => setHasEntered(false)} />
            )}
            <main className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${round}-${screen}`}
                  variants={screenVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {renderScreen()}
                </motion.div>
              </AnimatePresence>
            </main>
            {(screen > 0 || round > 0) && screen < TOTAL_SCREENS - 1 && (
              <Curtain key={`curtain-${round}-${screen}`} color={accent} label={SCREEN_LABELS[screen]} />
            )}
            <Grain />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
