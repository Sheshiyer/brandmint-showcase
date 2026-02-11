'use client'

import { Coolshape } from 'coolshapes-react'
import { GitHubIcon } from './icons/GitHubIcon'
import { GITHUB_URL } from '@/lib/data'
import GradientText from './reactbits/GradientText'
import ScrollRevealText from './reactbits/ScrollRevealText'
import { StatusBadge } from './StatusBadge'

const LOG_ENTRIES = [
  { time: '00:00', text: 'Initializing brandmint pipeline...' },
  { time: '00:01', text: 'Loading 44 skills across 9 categories' },
  { time: '00:02', text: 'Hydrating brand config from YAML' },
  { time: '00:03', text: 'Running Wave 1 — Foundation' },
  { time: '00:04', text: 'Generating visual assets via FAL.AI' },
  { time: '00:05', text: 'Publishing to distribution channels' },
  { time: '00:06', text: 'Pipeline complete — 19+ assets minted', highlight: true as const },
]

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col">
      {/* HUD Header */}
      <div className="border-b border-border-dim px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-widest uppercase">
        <span className="text-secondary">brandmint OS</span>
        <span className="text-secondary border border-border px-2 py-0.5">v4.0.0</span>
        <StatusBadge status="active" size="sm" />
      </div>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[3fr_2fr]">
        {/* Left Panel */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24">
          <ScrollRevealText
            containerClassName="block mb-4"
            textClassName="font-mono text-xs text-secondary tracking-[0.3em] uppercase"
            enableBlur={true}
            blurStrength={3}
            baseOpacity={0.05}
            baseRotation={2}
          >
            Brand Orchestration System
          </ScrollRevealText>

          <h1 className="text-[clamp(4rem,10vw,8rem)] font-extralight tracking-tighter leading-[0.85] uppercase mb-8">
            <GradientText
              colors={['#00cc33', '#00e64d', '#2dd955']}
              animationSpeed={5}
              direction="horizontal"
            >
              brand
            </GradientText>
            <br />
            <GradientText
              colors={['#009926', '#00cc33', '#00e64d']}
              animationSpeed={7}
              direction="horizontal"
            >
              mint
            </GradientText>
          </h1>

          {/* Log Container */}
          <div className="xhair bg-panel p-4 mb-8 max-w-[520px]">
            <div className="font-mono text-[11px] space-y-1">
              {LOG_ENTRIES.map((entry) => (
                <div key={entry.time} className={entry.highlight ? 'text-accent' : 'text-secondary'}>
                  <span className="text-tertiary mr-2">[{entry.time}]</span>
                  <span className="text-accent mr-1">{'>'}</span>
                  {entry.text}
                </div>
              ))}
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-4 gap-px bg-border-dim mb-8 max-w-[520px]">
            {[
              { value: '44', label: 'Skills' },
              { value: '9', label: 'Categories' },
              { value: '6', label: 'Waves' },
              { value: '19+', label: 'Assets' },
            ].map((spec) => (
              <div key={spec.label} className="card-elevated bg-void py-4 text-center">
                <div className="font-mono text-2xl text-accent font-medium">{spec.value}</div>
                <div className="font-mono text-[10px] text-secondary tracking-widest uppercase mt-1">{spec.label}</div>
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex gap-3 flex-wrap max-w-[520px]">
            <a
              href="#quickstart"
              className="btn-glow font-mono text-xs uppercase tracking-widest px-7 py-3.5 bg-accent text-void font-bold hover:bg-[#00e64d] transition-colors"
            >
              Get Started
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener"
              className="font-mono text-xs uppercase tracking-widest px-7 py-3.5 border border-border text-white hover:border-white hover:bg-white/[0.03] transition-all inline-flex items-center gap-2"
            >
              <GitHubIcon className="w-4 h-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Right Panel — Atmospheric Viz (Desktop) */}
        <div className="panel-radial relative overflow-hidden border-l border-border-dim hidden lg:flex items-center justify-center">
          {/* Scan-lines */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.015) 2px, rgba(0,255,65,0.015) 4px)',
            }}
          />

          {/* Glitch noise */}
          <div
            className="absolute inset-0 pointer-events-none z-10 opacity-[0.08]"
            style={{
              backgroundImage: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAJElEQVQYV2P4z8DwHwYZGBj+M/x/xsDAwPAfxmFgYPj/HwYBACVhCJlVmMQRAAAAAElFTkSuQmCC")',
              backgroundRepeat: 'repeat',
            }}
          />

          {/* Coolshape — dithered */}
          <div className="coolshape-dither relative z-0" style={{ animation: 'hero-spin 60s linear infinite' }}>
            <Coolshape type="star" index={0} size={320} noise={false} />
          </div>

          {/* Overlay UI */}
          <div className="absolute top-6 left-6 z-20">
            <StatusBadge status="active" size="sm" />
          </div>

          <div className="absolute bottom-6 right-6 z-20 font-mono text-[10px] text-right space-y-1">
            <div className="text-secondary">SKILLS: <span className="text-accent">44</span></div>
            <div className="text-secondary">WAVES: <span className="text-accent">6</span></div>
            <div className="text-secondary">COST: <span className="text-accent">~$2-3</span></div>
          </div>
        </div>

        {/* Mobile right panel fallback */}
        <div className="panel-radial lg:hidden relative overflow-hidden h-[50vh] flex items-center justify-center">
          <div className="coolshape-dither" style={{ animation: 'hero-spin 60s linear infinite' }}>
            <Coolshape type="star" index={0} size={200} noise={false} />
          </div>
        </div>
      </div>
    </section>
  )
}
