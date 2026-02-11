'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeader } from './SectionHeader'
import { SKILLS } from '@/lib/data'
import { CATEGORY_ICONS } from './icons/CategoryIcons'

export function Categories() {
  const categories = Object.entries(SKILLS)

  return (
    <section id="categories" className="py-24 px-6 max-w-[1200px] mx-auto">
      <ScrollReveal>
        <SectionHeader number="02" title="Skill Categories" subtitle="44 specialized skills across 9 categories" />
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border-dim">
          {categories.map(([key, data]) => {
            const Icon = CATEGORY_ICONS[key]
            return (
              <motion.div
                key={key}
                className="relative overflow-hidden bg-void p-8 flex flex-col items-center text-center min-h-[200px] justify-center cursor-crosshair group"
                whileHover={{ backgroundColor: '#0a0a0a' }}
              >
                {Icon && <Icon className="w-10 h-10 text-secondary group-hover:text-accent transition-colors mb-4" />}
                <h3 className="font-mono text-xs tracking-widest uppercase mb-1.5">{key}</h3>
                <span className="font-mono text-[10px] text-secondary">{data.count} skills</span>

                <motion.div
                  className="absolute inset-0 bg-void/[0.96] p-6 flex flex-col justify-center font-mono text-xs overflow-y-auto"
                  initial={{ opacity: 0, y: 8 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ul>
                    {data.skills.map((skill) => (
                      <li key={skill} className="py-1 text-secondary border-b border-border-dim">
                        <span className="text-accent">{'> '}</span>{skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  )
}
