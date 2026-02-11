'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { HudBar } from './HudBar'
import { ASSETS } from '@/lib/data'

const GROUP_ORDER = ['Brand Identity', 'Products', 'Photography', 'Illustration', 'Narrative', 'Campaign', 'Domain']

// Extended asset data with mock fields for hover preview
interface AssetWithMeta {
  id: string
  name: string
  model: string
  cost: string
  group: string
  outputFormat: string
  seeds: number
  estimatedTime: string
  status: 'Ready' | 'Processing' | 'Queued'
}

const ASSETS_WITH_META: AssetWithMeta[] = ASSETS.map(asset => ({
  ...asset,
  outputFormat: asset.group === 'Brand Identity' ? 'PNG + SVG' : 
                asset.group === 'Products' ? 'PNG + PSD' : 
                asset.group === 'Photography' ? 'JPG + RAW' : 
                asset.group === 'Illustration' ? 'SVG + PNG' : 'PNG + JPG',
  seeds: 2,
  estimatedTime: asset.model === 'Flux 2 Pro' ? '~30s' : 
                 asset.model === 'Nano Banana' ? '~45s' : '~20s',
  status: 'Ready' as const
}))

export function AssetPipeline() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null)
  const [hoveredAsset, setHoveredAsset] = useState<string | null>(null)

  const groups = ASSETS_WITH_META.reduce((acc, asset) => {
    if (!acc[asset.group]) acc[asset.group] = []
    acc[asset.group].push(asset)
    return acc
  }, {} as Record<string, typeof ASSETS_WITH_META>)

  const orderedGroups = GROUP_ORDER.filter(g => groups[g]).map(g => [g, groups[g]] as const)

  // Filtered assets based on activeGroup
  const visibleGroups = activeGroup
    ? orderedGroups.filter(([g]) => g === activeGroup)
    : orderedGroups

  return (
    <section id="assets" className="py-28 px-6 max-w-[1200px] mx-auto card-elevated">
      <ScrollReveal>
        <SectionHeader number="04" title="Visual Asset Pipeline" subtitle="19+ production-ready assets from 3 AI models" />
      </ScrollReveal>

      <ScrollReveal>
        <HudBar
          items={[
            { value: '~$2-3', label: 'PER BRAND RUN' },
            { value: '3', label: 'AI MODELS' },
            { value: '2', label: 'SEED VARIANTS' },
          ]}
          className="mb-10"
        />
      </ScrollReveal>

      {/* Group Filter Tabs */}
      <ScrollReveal delay={0.1}>
        <div className="flex gap-2 flex-wrap mb-8">
          <motion.button
            onClick={() => setActiveGroup(null)}
            className={`font-mono text-xs uppercase tracking-wider px-3 py-1.5 border transition-all duration-200 cursor-pointer ${
              activeGroup === null
                ? 'border-accent text-accent bg-accent/5'
                : 'border-border-dim text-secondary hover:border-accent/50 hover:text-white'
            }`}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            All ({ASSETS_WITH_META.length})
          </motion.button>
          {orderedGroups.map(([group, assets], i) => (
            <motion.button
              key={group}
              onClick={() => setActiveGroup(activeGroup === group ? null : group)}
              className={`font-mono text-xs uppercase tracking-wider px-3 py-1.5 border transition-all duration-200 cursor-pointer ${
                activeGroup === group
                  ? 'border-accent text-accent bg-accent/5'
                  : 'border-border-dim text-secondary hover:border-accent/50 hover:text-white'
              }`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
            >
              {group} ({assets.length})
            </motion.button>
          ))}
        </div>
      </ScrollReveal>

      {/* Asset Grid — Full Width with panel-grid background */}
      <div className="flex flex-col gap-8 panel-grid p-6 -mx-6 rounded-sm">
        <AnimatePresence mode="wait">
          {visibleGroups.map(([group, assets]) => (
            <motion.div
              key={group}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="font-mono text-xs tracking-widest text-secondary border-b border-border-dim pb-2 mb-0 uppercase">
                {group}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-border-dim">
                {assets.map((asset, i) => (
                  <motion.div
                    key={asset.id}
                    className="bg-void p-5 font-mono hover:bg-panel transition-colors duration-200 cursor-default group relative overflow-hidden"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    onMouseEnter={() => setHoveredAsset(asset.id)}
                    onMouseLeave={() => setHoveredAsset(null)}
                  >
                    <motion.div
                      animate={{ 
                        scale: hoveredAsset === asset.id ? 1.02 : 1,
                        y: hoveredAsset === asset.id ? -4 : 0
                      }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                      <span className="text-base font-semibold text-accent block mb-1 group-hover:drop-shadow-[0_0_6px_var(--color-accent)] transition-all">{asset.id}</span>
                      <span className="text-sm text-white block mb-1">{asset.name}</span>
                      <span className="text-xs text-secondary block">{asset.model}</span>
                      <span className="text-xs text-secondary block mt-0.5">{asset.cost}</span>
                    </motion.div>
                    
                    {/* Reveal-on-hover preview section with smooth height/opacity transition */}
                    <motion.div
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: hoveredAsset === asset.id ? 'auto' : 0,
                        opacity: hoveredAsset === asset.id ? 1 : 0
                      }}
                      transition={{ 
                        duration: 0.25, 
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }}
                    >
                      <div className="mt-3 pt-3 border-t border-border-dim/50">
                        <div className="flex items-center justify-between text-[10px] text-secondary/70 font-mono">
                          <span>{asset.outputFormat}</span>
                          <span>{asset.seeds} seeds</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <motion.span 
                              className="inline-block w-1.5 h-1.5 rounded-full bg-accent/60"
                              animate={{ 
                                scale: hoveredAsset === asset.id ? [1, 1.2, 1] : 1 
                              }}
                              transition={{ 
                                duration: 1, 
                                repeat: hoveredAsset === asset.id ? Infinity : 0,
                                ease: 'easeInOut'
                              }}
                            />
                            <span className="text-[10px] text-secondary/60 uppercase tracking-wider">{asset.status}</span>
                          </div>
                          <span className="text-[10px] text-accent/70">{asset.estimatedTime}</span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Style Anchor Cascade */}
      <ScrollReveal delay={0.2}>
        <div className="mt-12 border border-border-dim p-8">
          <h4 className="font-mono text-xs text-secondary uppercase tracking-widest mb-6">Style Anchor Cascade</h4>
          <div className="flex items-center gap-6 flex-wrap">
            <motion.div
              className="border border-accent px-5 py-3 font-mono text-center xhair flex items-center gap-3"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0,255,65,0.15)' }}
              transition={{ duration: 0.2 }}
            >
              <div className="coolshape-dither shrink-0">
                <Coolshape type="flower" index={0} size={40} noise={false} />
              </div>
              <div>
                <span className="text-base text-accent font-semibold block">2A BENTO</span>
                <span className="text-[11px] text-secondary tracking-widest block mt-0.5">STYLE ANCHOR</span>
              </div>
            </motion.div>
            <svg className="flex-1 min-w-[80px] max-w-[200px] h-10" viewBox="0 0 200 40" fill="none">
              <line x1="10" y1="20" x2="190" y2="5" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="10" y1="20" x2="190" y2="20" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="10" y1="20" x2="190" y2="35" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="4 4" />
              <circle cx="190" cy="5" r="2" fill="var(--color-accent)" /><circle cx="190" cy="20" r="2" fill="var(--color-accent)" /><circle cx="190" cy="35" r="2" fill="var(--color-accent)" />
            </svg>
            <div className="font-mono text-sm">
              <p className="text-secondary py-0.5"><span className="text-accent">-&gt; </span>All Nano Banana Pro assets receive image_urls reference</p>
              <p className="text-secondary py-0.5"><span className="text-accent">-&gt; </span>Visual consistency across 19+ generated assets</p>
              <p className="text-secondary py-0.5"><span className="text-accent">-&gt; </span>Brand coherence guaranteed by anchor cascade</p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
