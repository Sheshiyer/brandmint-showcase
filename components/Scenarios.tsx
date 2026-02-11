'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { SCENARIOS } from '@/lib/data'

export function Scenarios() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section id="scenarios" className="py-20 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader number="05" title="Scenarios" subtitle="Pre-built execution profiles for every launch type" />
      </ScrollReveal>

      {/* Scenario Cards — Full Width Grid */}
      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SCENARIOS.map((s, i) => {
            const isExpanded = expandedId === s.id
            const isCustom = s.id === 'custom-hybrid'
            return (
              <motion.div
                key={s.id}
                className={`card-elevated border p-6 font-mono cursor-pointer transition-all duration-300 ${
                  isExpanded
                    ? 'border-accent bg-accent/5'
                    : 'border-border-dim hover:border-accent/40 bg-void'
                }`}
                onClick={() => setExpandedId(isExpanded ? null : s.id)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                layout
              >
                <span className="text-xs text-accent tracking-wider block mb-2">{s.id}</span>
                <h4 className="text-base font-medium mb-2 font-display">{s.title}</h4>
                <p className="text-sm text-secondary leading-relaxed mb-3">{s.desc}</p>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-2 text-xs text-secondary mb-3 pt-3 border-t border-border-dim">
                        <span><strong className="text-white">Depth:</strong> {s.depth}</span>
                        <span><strong className="text-white">Waves:</strong> {s.waves}</span>
                        <span><strong className="text-white">Skills:</strong> {s.skills}</span>
                        <span><strong className="text-white">Time:</strong> {s.time}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isCustom && (
                  <div className="h-[3px] bg-tertiary relative overflow-hidden mt-3">
                    <motion.div
                      className="h-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.fill}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 + i * 0.1 }}
                    />
                  </div>
                )}

                {isCustom && (
                  <div className="h-[3px] bg-tertiary relative overflow-hidden mt-3">
                    <div className="h-full bg-accent/20" style={{ width: '100%', background: 'repeating-linear-gradient(90deg, var(--color-accent) 0px, var(--color-accent) 4px, transparent 4px, transparent 8px)' }} />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </ScrollReveal>

      {/* Depth Legend — Horizontal Strip */}
      <ScrollReveal delay={0.2}>
        <div className="mt-8 border border-border-dim px-6 py-4 flex items-center gap-6 flex-wrap">
          <span className="font-mono text-xs text-secondary uppercase tracking-widest">Depth Levels</span>
          <div className="flex items-center gap-5">
            {['surface', 'focused', 'comprehensive', 'exhaustive'].map((depth) => (
              <div key={depth} className="flex items-center gap-2 font-mono text-xs">
                <span className={`w-2 h-2 rounded-full ${
                  depth === 'surface' ? 'bg-accent/30' :
                  depth === 'focused' ? 'bg-accent/50' :
                  depth === 'comprehensive' ? 'bg-accent/80' :
                  'bg-accent'
                }`} />
                <span className="text-secondary capitalize">{depth}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
