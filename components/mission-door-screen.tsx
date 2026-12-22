'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { Fingerprint, Unlock } from 'lucide-react'

interface MissionDoorScreenProps {
  onUnlock?: () => void
}

export function MissionDoorScreen({ onUnlock }: MissionDoorScreenProps) {
  const [isUnlocking, setIsUnlocking] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const unlock = () => {
    if (isUnlocking || isOpen) return
    setIsUnlocking(true)
    window.setTimeout(() => {
      setIsOpen(true)
      window.setTimeout(() => {
        onUnlock?.()
      }, reduceMotion ? 100 : 1200)
    }, reduceMotion ? 0 : 500)
  }

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-[#070a08] text-[#f2ede4] select-none flex flex-col justify-between">
      {/* Background cyber / matrix atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14),transparent_65%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="grain pointer-events-none absolute inset-0 overflow-hidden opacity-60" />

      {/* FULL-SCREEN BLAST DOORS (LEFT & RIGHT) */}
      <motion.div
        animate={{ x: isOpen ? '-100%' : '0%' }}
        transition={{ duration: reduceMotion ? 0 : 1.3, ease: [0.77, 0, 0.175, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r-2 border-[#10b981]/40 bg-[#0d120f] shadow-[inset_-30px_0_70px_rgba(0,0,0,0.9),15px_0_50px_rgba(0,0,0,0.6)]"
      >
        {/* Left door industrial textures & metallic lines */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_48%,rgba(16,185,129,0.04)_49%,transparent_50%)] [background-size:24px_24px]" />
        
        {/* Bolts along the seam */}
        <div className="absolute inset-y-0 right-4 flex flex-col justify-around py-10 opacity-50">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="size-2.5 rounded-full border border-[#10b981]/50 bg-[#070a08] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]" />
          ))}
        </div>

        {/* Vertical laser accent line */}
        <div className="absolute right-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-[#10b981]/30 to-transparent" />
        
        {/* Hydraulic accent bracket */}
        <div className="absolute top-1/2 -translate-y-1/2 right-6 h-72 w-2 rounded-l-md bg-gradient-to-b from-[#10b981]/50 via-[#f59e0b]/50 to-[#10b981]/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
      </motion.div>

      <motion.div
        animate={{ x: isOpen ? '100%' : '0%' }}
        transition={{ duration: reduceMotion ? 0 : 1.3, ease: [0.77, 0, 0.175, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l-2 border-[#10b981]/40 bg-[#0d120f] shadow-[inset_30px_0_70px_rgba(0,0,0,0.9),-15px_0_50px_rgba(0,0,0,0.6)]"
      >
        {/* Right door industrial textures & metallic lines */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(16,185,129,0.04)_49%,transparent_50%)] [background-size:24px_24px]" />
        
        {/* Bolts along the seam */}
        <div className="absolute inset-y-0 left-4 flex flex-col justify-around py-10 opacity-50">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="size-2.5 rounded-full border border-[#10b981]/50 bg-[#070a08] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]" />
          ))}
        </div>

        {/* Vertical laser accent line */}
        <div className="absolute left-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-[#10b981]/30 to-transparent" />
        
        {/* Hydraulic accent bracket */}
        <div className="absolute top-1/2 -translate-y-1/2 left-6 h-72 w-2 rounded-r-md bg-gradient-to-b from-[#10b981]/50 via-[#f59e0b]/50 to-[#10b981]/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
      </motion.div>

      {/* TOP HEADER: Cleanly placed on top, never overlapping! */}
      <motion.header
        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -30 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-30 flex flex-col items-center justify-center pt-8 md:pt-12 pb-4 px-4 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#10b981]/40 bg-[#070a08]/80 px-4 py-1.5 backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="size-2 rounded-full bg-[#10b981] animate-pulse" />
          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.35em] text-[#34d399]">
            CLASSIFIED ACCESS // PROTOCOL 001
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[-0.04em] text-[#f2ede4] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
          MISSION IMPOSSIBLE <span className="text-[#10b981] drop-shadow-[0_0_30px_rgba(16,185,129,0.6)]">001</span>
        </h1>

        <div className="mt-3 flex items-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#f59e0b]/60" />
          <p className="font-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.45em] text-[#f59e0b] drop-shadow-[0_0_12px_rgba(245,158,11,0.4)] flex items-center gap-1.5">
            <span className="font-serif italic font-black text-lg sm:text-xl text-[#10b981] drop-shadow-[0_0_10px_rgba(16,185,129,0.7)]">π</span>
            <span>-RATES</span>
          </p>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#f59e0b]/60" />
        </div>
      </motion.header>

      {/* CENTER VAULT LOCK MECHANISM */}
      <div className="relative z-30 flex flex-1 items-center justify-center py-6 px-4">
        <motion.div
          animate={{
            scale: isUnlocking ? [1, 1.05, 0.95] : 1,
            opacity: isOpen ? 0 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center justify-center"
        >
          {/* Rotating compass/matrix rings matching the logo */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            className="pointer-events-none absolute size-72 sm:size-96 md:size-[420px] rounded-full border border-[#10b981]/25"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
            className="pointer-events-none absolute size-64 sm:size-80 md:size-[360px] rounded-full border border-dashed border-[#f59e0b]/30"
          />
          <div className="pointer-events-none absolute size-56 sm:size-72 md:size-[310px] rounded-full border border-[#10b981]/20 shadow-[0_0_60px_rgba(16,185,129,0.2)]" />

          {/* Core Access Disc with the Pi-rate Logo */}
          <motion.button
            type="button"
            onClick={unlock}
            disabled={isUnlocking}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Déverrouiller la mission"
            className="group relative flex flex-col items-center justify-center size-52 sm:size-64 md:size-72 rounded-full border-2 border-[#10b981]/60 bg-[#090d0b]/95 p-4 shadow-[0_0_50px_rgba(16,185,129,0.25),inset_0_0_35px_rgba(0,0,0,0.9)] backdrop-blur-md cursor-pointer outline-none transition-all duration-300 hover:border-[#10b981] hover:shadow-[0_0_80px_rgba(16,185,129,0.5)]"
          >
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-full bg-radial from-[#10b981]/25 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

            {/* Pirate Logo in the center */}
            <div className="relative z-10 size-24 sm:size-28 md:size-32 transition-transform duration-500 group-hover:scale-108 drop-shadow-[0_0_24px_rgba(16,185,129,0.45)]">
              <Image
                src="/logo-pi-rate-transparent.png"
                alt="Pirates Emblem"
                width={128}
                height={128}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            {/* Interaction hint */}
            <div className="relative z-10 mt-2 flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-[#10b981]">
                {isUnlocking ? (
                  <Unlock className="size-4 animate-pulse text-[#34d399]" />
                ) : (
                  <Fingerprint className="size-4 text-[#10b981] transition-transform group-hover:scale-110" />
                )}
                <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#f2ede4]">
                  {isUnlocking ? 'ACCÈS EN COURS...' : 'OUVRIR'}
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#10b981]/70 group-hover:text-[#10b981] transition-colors">
                [ SCAN DIGITAL ]
              </span>
            </div>

            {/* Scanning laser beam animation */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <motion.div
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                className="h-12 w-full bg-gradient-to-b from-transparent via-[#10b981]/25 to-transparent"
              />
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* FOOTER */}
      <motion.footer
        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 20 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-30 pb-6 text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#8d867b]">
          SYNDICATE TERMINAL // CODE: <span className="text-[#34d399] font-bold">PI-RATE-001</span>
        </p>
      </motion.footer>
    </div>
  )
}
