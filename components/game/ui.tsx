'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export const EASE_OUT = [0.22, 1, 0.36, 1] as const
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const

export function usePointerParallax(strength = 20) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 50, damping: 18 })
  const sy = useSpring(y, { stiffness: 50, damping: 18 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * strength)
      y.set((e.clientY / window.innerHeight - 0.5) * strength)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y, strength])

  return { x: sx, y: sy }
}

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 16" fill="none" aria-hidden className={className}>
      <path
        d="M1 8H37M29 1.5L37.5 8L29 14.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function ReplayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path d="M18.5 2.5V7.5H13.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  )
}

export function StarGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className}>
      <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4Z" fill="currentColor" />
    </svg>
  )
}

type ActionButtonProps = {
  label: string
  onClick: () => void
  accent: string
  delay?: number
  icon?: 'arrow' | 'replay'
}

export function ActionButton({ label, onClick, accent, delay = 0, icon = 'arrow' }: ActionButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: EASE_OUT }}
      whileTap={{ scale: 0.97 }}
      className="group relative inline-flex shrink-0 items-center gap-5 overflow-hidden rounded-sm bg-paper px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink outline-none focus-visible:ring-4 focus-visible:ring-paper/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background md:px-8 md:py-5 md:text-sm"
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
        style={{ backgroundColor: accent }}
      />
      <span className="relative">{label}</span>
      {icon === 'arrow' ? (
        <span aria-hidden className="relative flex h-4 w-10 overflow-hidden">
          <ArrowGlyph className="absolute inset-0 h-4 w-10 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[120%]" />
          <ArrowGlyph className="absolute inset-0 h-4 w-10 -translate-x-[120%] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" />
        </span>
      ) : (
        <ReplayGlyph className="relative size-5 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-rotate-[360deg]" />
      )}
    </motion.button>
  )
}

function frenchSpacing(text: string) {
  return text.replace(/ ([?!:;])/g, '\u00A0$1')
}

type SplitWordsProps = {
  text: string
  delay?: number
  stagger?: number
  className?: string
}

export function SplitWords({ text, delay = 0, stagger = 0.04, className }: SplitWordsProps) {
  const words = frenchSpacing(text).split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ delay: delay + i * stagger, duration: 0.85, ease: EASE_OUT }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  )
}

export function RevealLine({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ delay, duration: 0.95, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  )
}
