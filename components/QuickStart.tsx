'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { Terminal } from './Terminal'
import { GitHubIcon } from './icons/GitHubIcon'
import { GITHUB_URL } from '@/lib/data'

const ASSISTANTS = [
  { name: 'Claude Code', status: 'primary' },
  { name: 'Claude Desktop', status: 'active' },
  { name: 'Copilot', status: 'active' },
  { name: 'Cursor', status: 'active' },
]

export function QuickStart() {
  return (
    <section id="quickstart" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader number="06" title="Quick Start" />
      </ScrollReveal>

      {/* HUD Header Strip */}
      <ScrollReveal>
        <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-secondary mb-6">
          <span>Installation Protocol</span>
          <span>Runtime: Python 3.10+</span>
        </div>
      </ScrollReveal>

      {/* Terminal — Full Width */}
      <ScrollReveal delay={0.1}>
        <Terminal title="install + launch">
          <pre>{`\
`}<span className="t-comment"># Clone the repo</span>{`
`}<span className="t-prompt">$</span>{` `}<span className="t-cmd">git clone https://github.com/Sheshiyer/brandmint-oracle-aleph.git</span>{`
`}<span className="t-prompt">$</span>{` `}<span className="t-cmd">cd brandmint && uv pip install -e &quot;.[dev]&quot;</span>{`

`}<span className="t-comment"># Install skills for Claude Code</span>{`
`}<span className="t-prompt">$</span>{` `}<span className="t-cmd">bm install skills</span>{`

`}<span className="t-comment"># Initialize a brand</span>{`
`}<span className="t-prompt">$</span>{` `}<span className="t-cmd">bm init --output my-brand/brand-config.yaml</span>{`

`}<span className="t-comment"># Launch the pipeline</span>{`
`}<span className="t-prompt">$</span>{` `}<span className="t-cmd">bm launch --config my-brand/brand-config.yaml</span>{`

`}<span className="t-accent"># 44 skills. 19+ assets. ~$2-3. Done.</span></pre>
        </Terminal>
      </ScrollReveal>

      {/* Badges */}
      <ScrollReveal delay={0.15}>
        <div className="flex gap-2 flex-wrap mt-8">
          {[
            { label: 'Python 3.10+', accent: true },
            { label: 'MIT License', accent: false },
            { label: 'v4.0.0', accent: true },
          ].map((badge, i) => (
            <motion.span
              key={badge.label}
              className={`font-mono text-xs border px-3 py-1.5 tracking-wider ${
                badge.accent ? 'border-accent text-accent' : 'border-border text-white'
              }`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.3 }}
            >
              {badge.label}
            </motion.span>
          ))}
        </div>
      </ScrollReveal>

      {/* CTA + Description + Assistants */}
      <ScrollReveal delay={0.2}>
        <div className="card-elevated mt-10 border border-border-dim p-8">
          <div className="flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Left: CTA + Description */}
            <div className="flex-1">
              <h3 className="text-2xl font-light mb-3">Start Building</h3>
              <p className="font-mono text-sm text-secondary leading-relaxed mb-6">
                Open source. MIT licensed. Works with Claude Code, Claude Desktop, GitHub Copilot, and Cursor IDE.
              </p>

              <motion.a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener"
                className="btn-glow inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest px-7 py-3.5 bg-accent text-void font-bold hover:bg-[#00e64d] transition-colors"
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(0,255,65,0.2)' }}
                transition={{ duration: 0.2 }}
              >
                <GitHubIcon className="w-4 h-4" />
                View on GitHub
              </motion.a>
            </div>

            {/* Right: AI Assistants Grid */}
            <div className="lg:w-[280px]">
              <span className="font-mono text-xs text-secondary uppercase tracking-widest block mb-3">AI Assistant Ready</span>
              <div className="grid grid-cols-2 gap-2">
                {ASSISTANTS.map((a, i) => (
                  <motion.div
                    key={a.name}
                    className="font-mono text-xs text-secondary border border-border-dim px-3 py-2.5 flex items-center justify-between hover:border-accent/40 transition-colors"
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12, duration: 0.3 }}
                  >
                    <span>{a.name}</span>
                    <motion.span
                      className={`w-1.5 h-1.5 rounded-full ${a.status === 'primary' ? 'bg-accent' : 'bg-accent/50'}`}
                      style={a.status === 'primary' ? { boxShadow: '0 0 6px var(--color-accent)' } : {}}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + i * 0.12, duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
