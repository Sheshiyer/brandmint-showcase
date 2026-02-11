'use client'

import { motion } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { Terminal } from './Terminal'
import { SCANLINE_STYLE } from '@/lib/ui'

const PARTNERS = [
  { name: 'FAL.AI', role: 'Visual Gen', models: 'Nano Banana, Flux 2 Pro, Recraft', cost: '$0.04-0.08', color: '#FF6B6B' },
  { name: 'Anthropic', role: 'AI Core', models: 'Claude 3.5 Sonnet, Claude Code', cost: 'API', color: '#CC785C' },
  { name: 'OpenAI', role: 'LLM', models: 'GPT-4, GPT-4 Turbo', cost: 'API', color: '#10A37F' },
  { name: 'Vercel', role: 'Edge', models: 'Serverless, Edge Network', cost: 'Free tier', color: '#000000' },
  { name: 'GitHub', role: 'VCS', models: 'Repos, Actions, Pages', cost: 'Free', color: '#6E7681' },
  { name: 'Astro', role: 'Docs', models: 'Static Site Generation', cost: 'Open Source', color: '#FF5D01' },
]

const ECOSYSTEM_STATS = [
  { label: 'AI Models', value: '3', subtext: 'Image generation' },
  { label: 'LLM Providers', value: '2', subtext: 'Text generation' },
  { label: 'Deploy Targets', value: '5+', subtext: 'Edge networks' },
  { label: 'Cost Range', value: '$2-3', subtext: 'Per brand run' },
]

export function Partners() {
  return (
    <section id="partners" className="py-32 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader 
          number="08" 
          title="Ecosystem & Partners" 
          subtitle="Built on world-class AI and infrastructure"
        />
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] border border-border-dim">
          {/* === LEFT: Visual Panel === */}
          <div className="panel-grid lg:border-r border-border-dim p-8 lg:p-10 flex flex-col">
            {/* HUD Header */}
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-secondary mb-8">
              <span>Ecosystem Map</span>
              <span className="text-accent">v4.0.0</span>
            </div>

            {/* Visual */}
            <div className="xhair relative overflow-hidden bg-black/50 flex-1 min-h-[200px] flex flex-col items-center justify-center mb-8">
              <div className="absolute inset-0 pointer-events-none z-[5]" style={SCANLINE_STYLE} />
              
              <motion.div
                className="coolshape-dither mb-4"
                style={{ animation: 'hero-spin 20s linear infinite' }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Coolshape type="polygon" index={1} size={100} noise={false} />
              </motion.div>
              
              <span 
                className="font-mono text-xs tracking-[2px] text-accent"
                style={{ animation: 'hero-pulse 2s infinite' }}
              >
                MULTI-PROVIDER
              </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-px bg-border-dim">
              {ECOSYSTEM_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="bg-void p-4 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="font-mono text-xl text-accent font-medium">{stat.value}</div>
                  <div className="font-mono text-[10px] text-secondary uppercase tracking-widest mt-1">{stat.label}</div>
                  <div className="font-mono text-[10px] text-tertiary mt-0.5">{stat.subtext}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* === RIGHT: Partner Registry === */}
          <div className="p-8 lg:p-10 flex flex-col">
            <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-secondary mb-8">
              <span>Provider Registry</span>
              <span>6 Partners</span>
            </div>

            <Terminal title="ecosystem --list">
              <div className="font-mono text-xs space-y-0">
                <div className="grid grid-cols-12 gap-2 text-tertiary border-b border-border-dim pb-2 mb-2">
                  <span className="col-span-3">PROVIDER</span>
                  <span className="col-span-2">ROLE</span>
                  <span className="col-span-5">MODELS/SERVICES</span>
                  <span className="col-span-2 text-right">COST</span>
                </div>
                {PARTNERS.map((partner, i) => (
                  <motion.div
                    key={partner.name}
                    className="grid grid-cols-12 gap-2 py-2 border-b border-border-dim/30 last:border-0 items-center"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <span className="col-span-3 text-white flex items-center gap-2">
                      <span 
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: partner.color }}
                      />
                      {partner.name}
                    </span>
                    <span 
                      className="col-span-2 text-[10px] uppercase tracking-wider"
                      style={{ color: partner.color }}
                    >
                      {partner.role}
                    </span>
                    <span className="col-span-5 text-secondary text-[11px]">{partner.models}</span>
                    <span className="col-span-2 text-right text-tertiary text-[11px]">{partner.cost}</span>
                  </motion.div>
                ))}
              </div>
            </Terminal>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {[
                { title: 'Open Source', desc: 'MIT licensed', icon: '◈' },
                { title: 'Self Hosted', desc: 'Your infrastructure', icon: '◉' },
                { title: 'API First', desc: 'RESTful endpoints', icon: '◆' },
                { title: 'YAML Config', desc: 'IaC approach', icon: '▣' },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="border border-border-dim p-4 font-mono hover:border-accent transition-all duration-300 group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-lg">{feature.icon}</span>
                    <div>
                      <span className="text-sm text-white block">{feature.title}</span>
                      <span className="text-xs text-secondary">{feature.desc}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Integration CTA */}
      <ScrollReveal delay={0.2}>
        <div className="mt-8 border border-border-dim p-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-secondary block mb-1">
              Build With Us
            </span>
            <span className="font-mono text-sm text-white">
              Integrate your AI assistant with BrandMint
            </span>
          </div>
          <a 
            href="https://github.com/Sheshiyer/brandmint-oracle-aleph/issues"
            target="_blank"
            rel="noopener"
            className="btn-glow inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-6 py-3 bg-accent text-void font-bold hover:bg-[#00e64d] transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            Open an Issue
          </a>
        </div>
      </ScrollReveal>
    </section>
  )
}
