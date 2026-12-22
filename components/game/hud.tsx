'use client'

import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import Image from 'next/image'

function LogoMark({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        className="relative size-8 overflow-hidden rounded-full border border-foreground/20 bg-black/60 p-0.5 shadow-sm transition-colors duration-500 md:size-10"
        style={{ borderColor: accent }}
        whileHover={{ scale: 1.08, rotate: 6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <Image
          src="/logo-pi-rate-transparent.png"
          alt="π-rate Logo"
          width={40}
          height={40}
          className="h-full w-full object-contain"
          priority
        />
      </motion.div>
      <span
        className="pointer-events-none absolute inset-0 rounded-full blur-md opacity-25 transition-colors duration-500"
        style={{ backgroundColor: accent }}
      />
    </div>
  )
}

function SkipGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3">
      <path d="M3 3L8 8L3 13M8 3L13 8L8 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  )
}

function progressLabel(screen: number, total: number) {
  if (screen === 0) return 'Briefing'
  if (screen <= 5) return `Mission ${screen}/5`
  if (screen === total - 3) return 'Débrief'
  if (screen === total - 2) return 'Bilan'
  return 'Clôture'
}

type HudProps = {
  screen: number
  total: number
  accent: string
  onSkip: () => void
  onLock?: () => void
}

export function Hud({ screen, total, accent, onSkip, onLock }: HudProps) {
  const filled = Math.min(screen, 5)
  const canSkip = screen < total - 1
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-linear-to-b from-background via-background/80 to-transparent">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-12 md:py-6">
        <div className="flex items-center gap-3">
          <LogoMark accent={accent} />
          <div className="flex flex-col">
            <span className="font-display text-sm font-black tracking-wider text-foreground sm:text-base">
              &pi;-RATE
            </span>
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              The Game of Business
            </span>
          </div>
          {onLock && (
            <button
              type="button"
              onClick={onLock}
              title="Retourner au sas / Verrouiller"
              className="ml-1 sm:ml-2 flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-all hover:border-[#10b981]/70 hover:text-[#f2ede4] hover:shadow-[0_0_12px_rgba(16,185,129,0.2)] cursor-pointer outline-none"
            >
              <Lock className="size-3 text-[#10b981]" />
              <span className="hidden sm:inline">Sas</span>
            </button>
          )}
        </div>
        <div className="flex items-center gap-4 md:gap-7">
          <div className="flex items-center gap-3" aria-live="polite">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:text-[11px]">
              {progressLabel(screen, total)}
            </span>
            <div className="flex gap-1" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="relative h-[3px] w-4 overflow-hidden bg-foreground/15 md:w-6">
                  <motion.span
                    className="absolute inset-0 origin-left"
                    initial={false}
                    animate={{ scaleX: i < filled ? 1 : 0, backgroundColor: accent }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  />
                </span>
              ))}
            </div>
          </div>
          {canSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="group flex items-center gap-1.5 rounded-sm font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-foreground/40 md:text-[11px]"
            >
              Passer
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                <SkipGlyph />
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
