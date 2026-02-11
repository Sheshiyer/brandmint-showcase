'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'

const PARTNERS = [
  {
    name: 'FAL.AI',
    role: 'Visual Generation',
    description: 'Nano Banana, Flux 2 Pro, Recraft V3',
    color: '#FF6B6B',
  },
  {
    name: 'Anthropic',
    role: 'AI Intelligence',
    description: 'Claude 3.5 Sonnet, Claude Code',
    color: '#CC785C',
  },
  {
    name: 'OpenAI',
    role: 'Language Models',
    description: 'GPT-4, GPT-4 Turbo integration',
    color: '#10A37F',
  },
  {
    name: 'Vercel',
    role: 'Deployment',
    description: 'Edge network, serverless functions',
    color: '#000000',
  },
  {
    name: 'GitHub',
    role: 'Version Control',
    description: 'Repository hosting, Actions CI/CD',
    color: '#6E7681',
  },
  {
    name: 'Astro',
    role: 'Documentation',
    description: 'Static site generation for wiki',
    color: '#FF5D01',
  },
]

const FEATURES = [
  {
    title: 'Open Source',
    description: 'MIT licensed, community driven',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
      </svg>
    ),
  },
  {
    title: 'Self Hosted',
    description: 'Run on your own infrastructure',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    title: 'API First',
    description: 'RESTful API for all operations',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'YAML Config',
    description: 'Infrastructure as code approach',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
]

export function Partners() {
  return (
    <section id="partners" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader 
          number="09" 
          title="Ecosystem & Partners" 
          subtitle="Built on top of world-class AI and infrastructure"
        />
      </ScrollReveal>

      {/* Partner Grid */}
      <ScrollReveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {PARTNERS.map((partner, i) => (
            <motion.div
              key={partner.name}
              className="group border border-border-dim p-6 hover:border-accent/30 transition-all duration-300 bg-void relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Partner color accent */}
              <div 
                className="absolute top-0 left-0 w-full h-1 opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: partner.color }}
              />

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-light mb-1">{partner.name}</h3>
                  <span 
                    className="font-mono text-xs uppercase tracking-wider"
                    style={{ color: partner.color }}
                  >
                    {partner.role}
                  </span>
                </div>
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ 
                    backgroundColor: partner.color,
                    boxShadow: `0 0 8px ${partner.color}`
                  }}
                />
              </div>

              <p className="font-mono text-xs text-secondary leading-relaxed">
                {partner.description}
              </p>

              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 100% 100%, ${partner.color} 0%, transparent 70%)`
                }}
              />
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Features Strip */}
      <ScrollReveal delay={0.2}>
        <div className="border border-border-dim p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex items-start gap-3 group"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="text-accent group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-mono text-sm text-white mb-1">{feature.title}</h4>
                  <p className="font-mono text-xs text-secondary">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal delay={0.3}>
        <div className="mt-8 text-center">
          <p className="font-mono text-xs text-secondary mb-4">
            Want to integrate with BrandMint?
          </p>
          <a 
            href="https://github.com/Sheshiyer/brandmint-oracle-aleph/issues"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-void transition-all"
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
