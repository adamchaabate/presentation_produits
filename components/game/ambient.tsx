'use client'

import { motion } from 'framer-motion'
import { usePointerParallax } from './ui'

function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const rand = seeded(7)
const PARTICLES = Array.from({ length: 26 }, () => ({
  left: Math.round(rand() * 1000) / 10,
  top: Math.round(rand() * 1000) / 10,
  size: Math.round((1 + rand() * 2.4) * 10) / 10,
  dur: Math.round(10 + rand() * 14),
  delay: -Math.round(rand() * 20),
  dx: Math.round((rand() - 0.5) * 60),
  o: Math.round((0.15 + rand() * 0.45) * 100) / 100,
}))

export function Ambient({ accent }: { accent: string }) {
  const { x, y } = usePointerParallax(40)
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -top-[35vh] left-1/2 h-[75vh] w-[80vw] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ x, y }}
        animate={{ backgroundColor: accent, opacity: 0.1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 mx-auto grid max-w-6xl grid-cols-4 px-5 md:grid-cols-6 md:px-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`border-l border-foreground/[0.04] last:border-r ${i > 3 ? 'hidden md:block' : ''}`}
          />
        ))}
      </div>
      <div className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={
              {
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                '--dur': `${p.dur}s`,
                '--delay': `${p.delay}s`,
                '--dx': `${p.dx}px`,
                '--o': p.o,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <CropMarks />
    </div>
  )
}

function CropMarks() {
  const base = 'absolute size-3 border-foreground/25'
  return (
    <>
      <span className={`${base} left-2 top-2 border-l border-t`} />
      <span className={`${base} right-2 top-2 border-r border-t`} />
      <span className={`${base} bottom-2 left-2 border-b border-l`} />
      <span className={`${base} bottom-2 right-2 border-b border-r`} />
    </>
  )
}

export function Grain() {
  return <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60] overflow-hidden" />
}
