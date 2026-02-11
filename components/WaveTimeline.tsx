'use client'

import { motion } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { WAVES } from '@/lib/data'
import { SCANLINE_STYLE } from '@/lib/ui'

const MATRIX_PATTERN = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Ctext x='0' y='10' font-size='8' fill='rgba(255,255,255,0.04)' font-family='monospace'%3E010110%3C/text%3E%3Ctext x='30' y='25' font-size='8' fill='rgba(255,255,255,0.03)' font-family='monospace'%3E110010%3C/text%3E%3Ctext x='5' y='40' font-size='8' fill='rgba(255,255,255,0.04)' font-family='monospace'%3E001101%3C/text%3E%3Ctext x='25' y='55' font-size='8' fill='rgba(255,255,255,0.03)' font-family='monospace'%3E100110%3C/text%3E%3C/svg%3E")`,
  backgroundRepeat: 'repeat' as const,
}

export function WaveTimeline() {
  return (
    <section id="waves" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader number="03" title="Wave Execution" subtitle="Dependency-ordered skill execution in 6 waves" />
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-border-dim">
          {/* === LEFT: Log Panel === */}
          <div className="lg:border-r border-border-dim p-8 lg:p-10 flex flex-col justify-between">
            {/* HUD Header */}
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-secondary mb-10">
              <span>Wave Execution Protocol</span>
              <span>Pipeline: v4.0.0</span>
            </div>

            {/* Terminal Output */}
            <div className="font-mono text-[11px] leading-[1.8] space-y-0.5 mb-10 flex-1">
              {WAVES.map((wave, i) => {
                const isLast = i === WAVES.length - 1
                return (
                  <motion.div
                    key={wave.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.4 }}
                  >
                    <div className={isLast ? 'text-accent' : 'text-white'}>
                      <span className="text-tertiary mr-2">{'>'}</span>
                      <span className="font-bold">Wave {wave.id}:</span>{' '}
                      <span>{wave.title}</span>
                    </div>
                    <div className="text-secondary pl-5 text-[10px]">
                      {wave.desc}
                      <span className="text-tertiary ml-2">[{wave.skills.length} skills]</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Progress Section */}
            <div className="mt-auto">
              <div className="flex justify-between items-end font-mono text-[10px] uppercase text-secondary mb-2">
                <span>Pipeline Load</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.3 }}
                >
                  100%
                </motion.span>
              </div>
              <div className="h-[3px] bg-tertiary relative overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-accent"
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-tertiary">
                <span>WAVE_SYNC_OK</span>
                <span>PIPELINE_ACTIVE</span>
              </div>
            </div>
          </div>

          {/* === RIGHT: Status Panel === */}
          <div className="panel-clean p-8 lg:p-10 flex flex-col">
            {/* Neural Viz Box */}
            <div className="xhair relative overflow-hidden bg-black flex-1 min-h-[280px] flex flex-col items-center justify-center mb-8">
              {/* Scan-lines */}
              <div className="absolute inset-0 pointer-events-none z-[5]" style={SCANLINE_STYLE} />

              {/* Matrix bg pattern */}
              <div className="absolute inset-0 pointer-events-none" style={MATRIX_PATTERN} />

              {/* Spinning Coolshape */}
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  className="coolshape-dither mb-4"
                  style={{ animation: 'hero-spin 10s linear infinite' }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Coolshape type="polygon" index={1} size={130} noise={false} />
                </motion.div>
                <span
                  className="font-mono text-[10px] tracking-[2px] text-accent"
                  style={{ animation: 'hero-pulse 2s infinite' }}
                >
                  EXECUTING PIPELINE
                </span>
              </div>
            </div>

            {/* Check Grid (3x2) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {WAVES.map((wave, i) => (
                <motion.div
                  key={wave.id}
                  className="border border-border-dim p-4 font-mono"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                >
                  <span className="text-[10px] text-secondary uppercase block mb-2 tracking-wider">{wave.title}</span>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white">{wave.skills.length} skills</span>
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-accent"
                      style={{ boxShadow: '0 0 8px var(--color-accent)' }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 + i * 0.12, duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
