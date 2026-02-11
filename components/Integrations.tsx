'use client'

import { motion } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { Terminal } from './Terminal'
import { StatusBadge } from './StatusBadge'
import { SCANLINE_STYLE } from '@/lib/ui'

const INTEGRATIONS = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    status: 'primary' as const,
    description: 'Native skill registry support',
    features: ['44 Skills', 'Native API', 'Wave Execution'],
    color: '#CC785C',
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    status: 'active' as const,
    description: 'Skills API automation',
    features: ['Skills API', 'Automation', 'Extensible'],
    color: '#FF6B35',
  },
  {
    id: 'agentzero',
    name: 'AgentZero',
    status: 'active' as const,
    description: 'Wave execution plugin',
    features: ['Plugin System', 'Workflows', 'Multi-step'],
    color: '#7C3AED',
  },
  {
    id: 'claude-desktop',
    name: 'Claude Desktop',
    status: 'active' as const,
    description: 'MCP full feature support',
    features: ['MCP Support', 'Desktop', 'Full Features'],
    color: '#CC785C',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    status: 'active' as const,
    description: 'IDE integration ready',
    features: ['IDE Ready', 'VS Code', 'Inline'],
    color: '#6E7681',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    status: 'active' as const,
    description: 'Native prompt support',
    features: ['Native', 'Built-in', 'Prompts'],
    color: '#000000',
  },
]

const COMPATIBILITY_DATA = [
  { assistant: 'Claude Code', status: 'primary', integration: 'Native', version: 'v4.0' },
  { assistant: 'OpenClaw', status: 'active', integration: 'Skills API', version: 'v2.1' },
  { assistant: 'AgentZero', status: 'active', integration: 'Plugin', version: 'v1.5' },
  { assistant: 'Claude Desktop', status: 'active', integration: 'MCP', version: 'v3.5' },
  { assistant: 'GitHub Copilot', status: 'active', integration: 'IDE', version: 'v1.0' },
  { assistant: 'Cursor', status: 'active', integration: 'Native', version: 'v0.9' },
]

export function Integrations() {
  return (
    <section id="integrations" className="py-32 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader 
          number="07" 
          title="AI Assistant Integrations" 
          subtitle="Works seamlessly with your favorite AI coding assistants"
        />
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] border border-border-dim">
          {/* === LEFT: Integration Terminal === */}
          <div className="lg:border-r border-border-dim p-8 lg:p-10 flex flex-col">
            <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-secondary mb-8">
              <span>Integration Registry</span>
              <span>6 Assistants</span>
            </div>

            <Terminal title="compatibility matrix">
              <div className="font-mono text-xs">
                <div className="grid grid-cols-4 gap-4 text-tertiary border-b border-border-dim pb-2 mb-2">
                  <span>ASSISTANT</span>
                  <span>STATUS</span>
                  <span>TYPE</span>
                  <span>VERSION</span>
                </div>
                {COMPATIBILITY_DATA.map((row, i) => (
                  <motion.div
                    key={row.assistant}
                    className="grid grid-cols-4 gap-4 py-2 border-b border-border-dim/50 last:border-0"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <span className={row.status === 'primary' ? 'text-accent' : 'text-white'}>
                      {row.status === 'primary' ? '⭐ ' : '> '}{row.assistant}
                    </span>
                    <span className={row.status === 'primary' ? 'text-accent' : 'text-secondary'}>
                      {row.status}
                    </span>
                    <span className="text-secondary">{row.integration}</span>
                    <span className="text-tertiary">{row.version}</span>
                  </motion.div>
                ))}
              </div>
            </Terminal>

            {/* Integration Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {INTEGRATIONS.slice(0, 4).map((item, i) => (
                <motion.div
                  key={item.id}
                  className="border border-border-dim p-4 font-mono hover:border-accent transition-all duration-300 cursor-default group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <span 
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ 
                        backgroundColor: item.color,
                        boxShadow: `0 0 8px ${item.color}`
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-white">{item.name}</span>
                        {item.status === 'primary' && (
                          <span className="text-[10px] text-accent uppercase">Primary</span>
                        )}
                      </div>
                      <span className="text-xs text-secondary block">{item.description}</span>
                      <div className="flex gap-1.5 mt-2">
                        {item.features.slice(0, 2).map((f) => (
                          <span key={f} className="text-[10px] text-tertiary uppercase tracking-wider">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* === RIGHT: Status Panel === */}
          <div className="panel-radial p-8 lg:p-10 flex flex-col">
            {/* HUD Header */}
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-secondary mb-8">
              <span>System Status</span>
              <StatusBadge status="active" size="sm" />
            </div>

            {/* Visual Panel */}
            <div className="xhair relative overflow-hidden bg-black flex-1 min-h-[200px] flex flex-col items-center justify-center mb-8">
              <div className="absolute inset-0 pointer-events-none z-[5]" style={SCANLINE_STYLE} />
              
              <motion.div
                className="coolshape-dither mb-4"
                style={{ animation: 'hero-spin 15s linear infinite' }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Coolshape type="wheel" index={0} size={120} noise={false} />
              </motion.div>
              
              <span 
                className="font-mono text-xs tracking-[2px] text-accent"
                style={{ animation: 'hero-pulse 2s infinite' }}
              >
                INTEGRATIONS ACTIVE
              </span>
            </div>

            {/* Status List */}
            <div className="space-y-3">
              <span className="font-mono text-xs text-secondary uppercase tracking-widest block mb-3">
                Connection Status
              </span>
              {INTEGRATIONS.slice(0, 4).map((integration, i) => (
                <motion.div
                  key={integration.id}
                  className="flex items-center justify-between font-mono text-xs"
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <span className="text-secondary">{integration.name}</span>
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ 
                        backgroundColor: integration.color,
                        boxShadow: `0 0 6px ${integration.color}`
                      }}
                    />
                    <span className="text-[10px] uppercase text-accent">OK</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Protocol Info */}
            <div className="mt-auto pt-6 border-t border-border-dim">
              <div className="font-mono text-[10px] text-secondary space-y-1">
                <div className="flex justify-between">
                  <span>PROTOCOL</span>
                  <span className="text-accent">MCP v1.0</span>
                </div>
                <div className="flex justify-between">
                  <span>LATENCY</span>
                  <span className="text-accent">&lt;50ms</span>
                </div>
                <div className="flex justify-between">
                  <span>UPTIME</span>
                  <span className="text-accent">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Works With Banner */}
      <ScrollReveal delay={0.2}>
        <div className="mt-8 border border-border-dim p-6 flex items-center justify-between flex-wrap gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-secondary">
            Certified Compatible
          </span>
          <div className="flex gap-4 flex-wrap">
            {['OpenClaw', 'AgentZero', 'Claude Code', 'Cursor'].map((name) => (
              <span key={name} className="font-mono text-xs text-accent flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
