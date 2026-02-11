'use client'

import { motion } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { Terminal } from './Terminal'
import { SCANLINE_STYLE } from '@/lib/ui'

const STEPS = [
  { title: 'Skills Discovery', desc: '3-source registry scan', detail: 'Scans local, remote, and community registries to build your skill graph' },
  { title: 'Hydration Pattern', desc: 'Text outputs feed visual prompts', detail: 'Each text skill output becomes input context for downstream visual generation' },
  { title: 'Asset Generation', desc: 'Nano Banana + Flux + Recraft', detail: '3 AI models selected per-asset for optimal quality-to-cost ratio' },
  { title: 'Publishing', desc: 'Wiki docs + Astro site', detail: 'Auto-generates documentation site with all brand assets integrated' },
]

const WAVES_PROGRESS = [
  { label: 'W1', name: 'Foundation', fill: 100 },
  { label: 'W2', name: 'Strategy', fill: 100 },
  { label: 'W3', name: 'Visual ID', fill: 100 },
  { label: 'W4', name: 'Content', fill: 100 },
  { label: 'W5', name: 'Campaign', fill: 85 },
  { label: 'W6', name: 'Distribute', fill: 70 },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader number="01" title="How It Works" subtitle="One YAML config in, complete brand package out" />
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] border border-border-dim">
          {/* === LEFT: Pipeline Terminal === */}
          <div className="lg:border-r border-border-dim p-8 lg:p-10 flex flex-col">
            <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-secondary mb-8">
              <span>Pipeline Architecture</span>
              <span>brandmint v4.0.0</span>
            </div>

            <Terminal title="brandmint pipeline">
              <pre>{`\
`}<span className="t-comment"># Input</span>{`
`}<span className="t-file">brand-config.yaml</span>{`
       `}<span className="t-arrow">|</span>{`
  `}<span className="t-cmd">Wave Planner</span>{` ---- `}<span className="t-cmd">Scenario Recommender</span>{`
       `}<span className="t-arrow">|</span>{`                    `}<span className="t-dim">(selects skills)</span>{`
  `}<span className="t-cmd">Waves 1 -&gt; 6</span>{`
       `}<span className="t-arrow">|</span>{`
  `}<span className="t-cmd">Skills Registry</span>{` `}<span className="t-dim">(44 skills, 9 categories)</span>{`
       `}<span className="t-arrow">|</span>{`
  `}<span className="t-cmd">Hydrator</span>{` `}<span className="t-dim">(feeds outputs back into config)</span>{`
       `}<span className="t-arrow">|</span>{`
  `}<span className="t-cmd">Visual Pipeline</span>{` `}<span className="t-dim">(FAL.AI generation)</span>{`
       `}<span className="t-arrow">|</span>{`
  `}<span className="t-cmd">Publishing</span>{` `}<span className="t-dim">(wiki + Astro site)</span>{`
       `}<span className="t-arrow">|</span>{`
`}<span className="t-accent">19+ production-ready assets</span></pre>
            </Terminal>

            {/* Interactive Step Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {STEPS.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="border border-border-dim p-4 font-mono hover:border-accent transition-all duration-300 cursor-default group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-accent shrink-0 mt-0.5 transition-transform group-hover:scale-110" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="3 9 7 13 15 5" /></svg>
                    <div>
                      <span className="text-sm text-white block mb-0.5">{item.title}</span>
                      <span className="text-xs text-secondary block">{item.desc}</span>
                      <span className="text-[11px] text-accent/70 block mt-1 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                        {item.detail}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* === RIGHT: Status Panel with Coolshape === */}
          <div className="panel-radial p-8 lg:p-10 flex flex-col">
            {/* Coolshape Viz Box */}
            <div className="xhair relative overflow-hidden bg-black flex-1 min-h-[220px] flex flex-col items-center justify-center mb-8">
              <div className="absolute inset-0 pointer-events-none z-[5]" style={SCANLINE_STYLE} />

              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  className="coolshape-dither mb-4"
                  style={{ animation: 'hero-spin 10s linear infinite' }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Coolshape type="ellipse" index={1} size={130} noise={false} />
                </motion.div>
                <span
                  className="font-mono text-xs tracking-[2px] text-accent"
                  style={{ animation: 'hero-pulse 2s infinite' }}
                >
                  PIPELINE ARCHITECTURE
                </span>
              </div>
            </div>

            {/* Wave Progress Bars */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs text-secondary uppercase tracking-widest mb-2">Wave Progression</span>
              {WAVES_PROGRESS.map((w, i) => (
                <div key={w.label} className="flex items-center gap-2.5 font-mono text-xs text-secondary">
                  <span className="w-5">{w.label}</span>
                  <div className="flex-1 h-[3px] bg-tertiary relative overflow-hidden">
                    <motion.div
                      className="h-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${w.fill}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="w-16 text-right" style={w.fill === 100 ? { color: 'var(--color-accent)' } : {}}>{w.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
