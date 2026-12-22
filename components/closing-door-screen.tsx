'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { Lock, RotateCcw } from 'lucide-react'

interface ClosingDoorScreenProps {
  onReplay: () => void
}

export function ClosingDoorScreen({ onReplay }: ClosingDoorScreenProps) {
  const [isClosed, setIsClosed] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsClosed(true)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-[#070a08] text-[#f2ede4] select-none flex flex-col justify-between">
      {/* Background cyber / matrix atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14),transparent_65%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="grain pointer-events-none absolute inset-0 overflow-hidden opacity-60" />

      {/* FULL-SCREEN BLAST DOORS SLAMMING SHUT (LEFT & RIGHT) */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isClosed ? '0%' : '-100%' }}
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
        initial={{ x: '100%' }}
        animate={{ x: isClosed ? '0%' : '100%' }}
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

      {/* FLASH LINE WHEN DOORS SLAM SHUT */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: isClosed ? [0, 1, 0] : 0, scaleY: isClosed ? [0, 1, 1] : 0 }}
        transition={{ delay: 1.25, duration: 0.6 }}
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-25 w-1 bg-gradient-to-b from-transparent via-[#34d399] to-transparent shadow-[0_0_30px_#10b981]"
      />

      {/* TOP HEADER: MERCI POUR VOTRE ATTENTION */}
      <motion.header
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: isClosed ? 1 : 0, y: isClosed ? 0 : -25 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="relative z-30 flex flex-col items-center justify-center pt-8 md:pt-12 pb-4 px-4 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#10b981]/40 bg-[#070a08]/80 px-4 py-1.5 backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="size-2 rounded-full bg-[#10b981] animate-pulse" />
          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.35em] text-[#34d399]">
            MISSION 001 // SESSION CLÔTURÉE
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[-0.04em] text-[#f2ede4] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] max-w-4xl">
          MERCI POUR VOTRE <span className="text-[#10b981] drop-shadow-[0_0_30px_rgba(16,185,129,0.6)]">ATTENTION</span>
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

      {/* CENTER SEALED VAULT LOCK */}
      <div className="relative z-30 flex flex-1 items-center justify-center py-6 px-4">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: isClosed ? [0.85, 1.05, 1] : 0.85, opacity: isClosed ? 1 : 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative flex items-center justify-center"
        >
          {/* Rotating compass/matrix rings */}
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

          {/* Core Sealed Access Disc */}
          <div className="relative flex flex-col items-center justify-center size-52 sm:size-64 md:size-72 rounded-full border-2 border-[#10b981]/60 bg-[#090d0b]/95 p-4 shadow-[0_0_50px_rgba(16,185,129,0.25),inset_0_0_35px_rgba(0,0,0,0.9)] backdrop-blur-md">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-full bg-radial from-[#10b981]/25 via-transparent to-transparent opacity-80" />

            {/* Pirate Logo in the center */}
            <div className="relative z-10 size-24 sm:size-28 md:size-32 drop-shadow-[0_0_24px_rgba(16,185,129,0.45)]">
              <Image
                src="/logo-pi-rate-transparent.png"
                alt="Pirates Emblem"
                width={128}
                height={128}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            {/* Sealed status */}
            <div className="relative z-10 mt-2 flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-[#10b981]">
                <Lock className="size-4 text-[#10b981]" />
                <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#f2ede4]">
                  SAS SCELLÉ
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#10b981]/70">
                [ MISSION ACCOMPLIE ]
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FOOTER: Replay action & terminal code */}
      <motion.footer
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: isClosed ? 1 : 0, y: isClosed ? 0 : 15 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="relative z-30 pb-8 flex flex-col items-center gap-3 text-center px-4"
      >
        <button
          type="button"
          onClick={onReplay}
          className="group inline-flex items-center gap-2.5 rounded-full border border-[#10b981]/50 bg-[#090d0b]/90 px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-[#f2ede4] backdrop-blur-md transition-all hover:border-[#10b981] hover:bg-[#10b981]/15 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] cursor-pointer outline-none"
        >
          <RotateCcw className="size-3.5 text-[#10b981] transition-transform group-hover:-rotate-90 duration-300" />
          <span>Recommencer la présentation</span>
        </button>

        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#8d867b]">
          SYNDICATE TERMINAL // CODE: <span className="text-[#34d399] font-bold">π-RATE-001</span>
        </p>
      </motion.footer>
    </div>
  )
}
