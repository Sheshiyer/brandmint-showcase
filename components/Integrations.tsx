'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'

const INTEGRATIONS = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    status: 'primary',
    description: 'Recommended primary interface with native skill registry support',
    features: ['44 Skills', 'Native API', 'Wave Execution'],
    color: '#CC785C',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
      </svg>
    ),
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    status: 'compatible',
    description: 'Full skill registry support with advanced automation capabilities',
    features: ['Skills API', 'Automation', 'Extensible'],
    color: '#FF6B35',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5l6 3.75-6 3.75-6-3.75 6-3.75zM5 9.5l6 3.75v6.5L5 16v-6.5zm8 10.25v-6.5l6-3.75V16l-6 3.75z"/>
      </svg>
    ),
  },
  {
    id: 'agentzero',
    name: 'AgentZero',
    status: 'compatible',
    description: 'Wave execution plugin for complex multi-step brand workflows',
    features: ['Plugin System', 'Wave Execution', 'Workflows'],
    color: '#7C3AED',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2a2 2 0 00-2 2v2a6 6 0 000 0v2a2 2 0 002 2h2a2 2 0 002-2V4a2 2 0 00-2-2h-2zm0 4h2v2h-2V6zM6 8a2 2 0 00-2 2v2h2v-2h2V8H6zm12 0a2 2 0 00-2 2v2h2v-2h2V8h-2zM6 14a2 2 0 00-2 2v2h2v-2h2v-2H6zm12 0a2 2 0 00-2 2v2h2v-2h2v-2h-2z"/>
      </svg>
    ),
  },
  {
    id: 'claude-desktop',
    name: 'Claude Desktop',
    status: 'compatible',
    description: 'Full feature support via Model Context Protocol (MCP)',
    features: ['MCP Support', 'Full Features', 'Desktop App'],
    color: '#CC785C',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM4 5h16v11H4V5z"/>
      </svg>
    ),
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    status: 'compatible',
    description: 'IDE integration with VS Code extension ready',
    features: ['IDE Ready', 'VS Code', 'Inline Help'],
    color: '#6E7681',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    status: 'compatible',
    description: 'Native support with built-in prompts and workflows',
    features: ['Native', 'Built-in', 'Prompts'],
    color: '#000000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M3 3h18v18H3V3zm16 16V5H5v14h14zM7 7h4v4H7V7zm0 6h4v4H7v-4zm6-6h4v4h-4V7zm0 6h4v4h-4v-4z"/>
      </svg>
    ),
  },
]

export function Integrations() {
  return (
    <section id="integrations" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader 
          number="07" 
          title="AI Assistant Integrations" 
          subtitle="Works seamlessly with your favorite AI coding assistants"
        />
      </ScrollReveal>

      {/* Works With Badges */}
      <ScrollReveal delay={0.1}>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['OpenClaw', 'AgentZero', 'Claude Code'].map((name, i) => (
            <motion.div
              key={name}
              className="px-5 py-2.5 border border-border-dim font-mono text-xs uppercase tracking-widest"
              style={{ 
                borderColor: INTEGRATIONS[i]?.color || '#00cc33',
                color: INTEGRATIONS[i]?.color || '#00cc33',
                background: `${INTEGRATIONS[i]?.color}10` || 'transparent'
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              Works with {name}
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Integration Cards Grid */}
      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTEGRATIONS.map((integration, i) => (
            <motion.div
              key={integration.id}
              className="group relative border border-border-dim p-6 hover:border-accent/40 transition-all duration-300 bg-void"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ y: -4 }}
            >
              {/* Status indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                {integration.status === 'primary' ? (
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: integration.color }}>
                    ⭐ Primary
                  </span>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                    ✓ Compatible
                  </span>
                )}
              </div>

              {/* Icon */}
              <div 
                className="mb-4 transition-transform group-hover:scale-110 duration-300"
                style={{ color: integration.color }}
              >
                {integration.icon}
              </div>

              {/* Name */}
              <h3 className="text-lg font-light mb-2">{integration.name}</h3>

              {/* Description */}
              <p className="font-mono text-xs text-secondary leading-relaxed mb-4">
                {integration.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {integration.features.map((feature) => (
                  <span 
                    key={feature}
                    className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border"
                    style={{ 
                      borderColor: `${integration.color}30`,
                      color: integration.color
                    }}
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${integration.color}08 0%, transparent 70%)`
                }}
              />
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Compatibility Matrix Summary */}
      <ScrollReveal delay={0.3}>
        <div className="mt-12 border border-border-dim p-6">
          <h4 className="font-mono text-xs uppercase tracking-widest text-secondary mb-4">
            Compatibility Matrix
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 font-mono text-xs">
            {INTEGRATIONS.map((integration) => (
              <div key={integration.id} className="flex items-center gap-2">
                <span 
                  className="w-2 h-2 rounded-full"
                  style={{ 
                    backgroundColor: integration.color,
                    boxShadow: `0 0 8px ${integration.color}50`
                  }}
                />
                <span className="text-secondary">{integration.name}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
