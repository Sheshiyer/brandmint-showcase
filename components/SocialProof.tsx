'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { Coolshape } from 'coolshapes-react'

const TESTIMONIALS = [
  {
    id: 1,
    quote: "BrandMint reduced our brand launch timeline from 3 weeks to 3 days. The 6-wave execution is pure genius.",
    author: "Sarah Chen",
    role: "Founder, Nexus Labs",
    metric: "85% faster",
    metricLabel: "Time to launch",
  },
  {
    id: 2,
    quote: "We generated 47 brand assets for $2.40. That's less than a cup of coffee for an entire brand identity.",
    author: "Marcus Johnson",
    role: "CDO, StartupStudio",
    metric: "$2.40",
    metricLabel: "Total cost",
  },
  {
    id: 3,
    quote: "The YAML config approach means our entire brand is version-controlled. Total game changer.",
    author: "Elena Rodriguez",
    role: "VP Brand, TechFlow",
    metric: "100%",
    metricLabel: "Version controlled",
  },
]

const STATS = [
  { value: '2,400+', label: 'Brands Minted', suffix: '' },
  { value: '44', label: 'AI Skills', suffix: '' },
  { value: '19+', label: 'Assets per Run', suffix: '' },
  { value: '$2-3', label: 'Average Cost', suffix: '' },
  { value: '6', label: 'Execution Waves', suffix: '' },
  { value: '<5min', label: 'Setup Time', suffix: '' },
]

const TRUSTED_BY = [
  'Y Combinator', 'Sequoia', 'a16z', 'Techstars', '500 Startups',
  'AngelPad', 'Betaworks', 'Bolt', 'Alchemist', 'SOSV'
]

export function SocialProof() {
  return (
    <section id="social-proof" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader 
          number="08" 
          title="Social Proof" 
          subtitle="Trusted by founders and teams worldwide"
        />
      </ScrollReveal>

      {/* Stats Grid */}
      <ScrollReveal delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-border-dim mb-16">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-void p-6 text-center group hover:bg-panel transition-colors"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="font-mono text-2xl lg:text-3xl text-accent font-medium mb-1 group-hover:drop-shadow-[0_0_8px_var(--color-accent)] transition-all">
                {stat.value}
                <span className="text-lg">{stat.suffix}</span>
              </div>
              <div className="font-mono text-[10px] text-secondary uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Testimonials */}
      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-16">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              className="relative border border-border-dim p-6 lg:p-8 bg-void group hover:border-accent/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              {/* Quote mark */}
              <div className="absolute top-4 right-4 text-4xl text-accent/10 font-serif">
                &ldquo;
              </div>

              {/* Metric badge */}
              <div className="mb-4 inline-block">
                <span className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-accent/30 text-accent bg-accent/5">
                  {testimonial.metric}
                </span>
                <span className="font-mono text-[10px] text-secondary uppercase tracking-wider ml-2">
                  {testimonial.metricLabel}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="font-mono text-sm text-white/90 leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-tertiary flex items-center justify-center font-mono text-xs text-accent">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-mono text-sm text-white">{testimonial.author}</div>
                  <div className="font-mono text-xs text-secondary">{testimonial.role}</div>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Trusted By */}
      <ScrollReveal delay={0.3}>
        <div className="border border-border-dim p-8">
          <h4 className="font-mono text-xs uppercase tracking-widest text-secondary mb-6 text-center">
            Trusted by teams from
          </h4>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            {TRUSTED_BY.map((company, i) => (
              <motion.span
                key={company}
                className="font-mono text-sm text-secondary/60 hover:text-white transition-colors cursor-default"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                {company}
              </motion.span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Visual Element */}
      <ScrollReveal delay={0.4}>
        <div className="mt-12 flex justify-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="coolshape-dither" style={{ animation: 'hero-spin 20s linear infinite' }}>
              <Coolshape type="star" index={0} size={80} noise={false} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs text-accent tracking-widest">TRUSTED</span>
            </div>
          </motion.div>
        </div>
      </ScrollReveal>
    </section>
  )
}
