'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coolshape } from 'coolshapes-react'
import { SKILLS, CATEGORY_SHAPES } from '@/lib/data'
import { SectionHeader } from './SectionHeader'
import { ScrollReveal } from './ScrollReveal'

const SCANLINE_STYLE = {
  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.015) 2px, rgba(0,255,65,0.015) 4px)',
}

const NOISE_STYLE = {
  backgroundImage: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAJElEQVQYV2P4z8DwHwYZGBj+M/x/xsDAwPAfxmFgYPj/HwYBACVhCJlVmMQRAAAAAElFTkSuQmCC")',
  backgroundRepeat: 'repeat' as const,
}

const PANEL_BG = 'radial-gradient(ellipse at center, #051a05 0%, #000 70%)'

export function StickyCategories() {
  const categories = Object.entries(SKILLS)
  const [activeIndex, setActiveIndex] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    cardRefs.current.forEach((card, index) => {
      if (!card) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(index)
          }
        },
        {
          rootMargin: '-40% 0px -40% 0px',
          threshold: 0,
        }
      )

      observer.observe(card)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  const activeKey = categories[activeIndex][0]
  const activeData = categories[activeIndex][1]
  const activeShape = CATEGORY_SHAPES[activeKey]

  return (
    <section id="categories" className="relative">
      {/* Section Header */}
      <div className="py-16 px-6 max-w-[1200px] mx-auto">
        <ScrollReveal>
          <SectionHeader number="02" title="Skill Categories" subtitle="44 specialized skills across 9 categories" />
        </ScrollReveal>
      </div>

      {/* === DESKTOP: Sticky Scroll Layout === */}
      <div className="hidden lg:grid grid-cols-[3fr_2fr] max-w-[1200px] mx-auto">
        {/* LEFT COLUMN: Scrolling cards */}
        <div className="relative">
          {categories.map(([key, data], index) => {
            const shape = CATEGORY_SHAPES[key]
            return (
              <div
                key={key}
                ref={(el) => { cardRefs.current[index] = el }}
                className="min-h-screen flex items-center px-8 lg:px-16 py-16 border-b border-border-dim"
              >
                <div className="max-w-[560px]">
                  {/* Number */}
                  <span className="font-mono text-6xl text-accent/15 font-extralight leading-none block mb-4 category-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* Key identifier */}
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent block mb-2">
                    {key}
                  </span>

                  {/* Title */}
                  <h3 className="text-3xl font-light tracking-tight mb-3">
                    {shape?.label ?? key}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-sm text-secondary leading-relaxed mb-4">
                    {shape?.description ?? ''}
                  </p>

                  {/* Skill count */}
                  <div className="font-mono text-[10px] text-secondary tracking-widest uppercase mb-6">
                    {data.count} skills
                  </div>

                  {/* Skill list */}
                  <ul className="font-mono text-xs">
                    {data.skills.map((skill) => (
                      <li key={skill} className="py-1.5 border-b border-border-dim text-secondary">
                        <span className="text-accent mr-1.5">{'>'}</span>{skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* RIGHT COLUMN: Sticky shape panel */}
        <div
          className="panel-radial sticky top-0 h-screen border-l border-border-dim flex flex-col items-center justify-center relative overflow-hidden"
        >
          {/* Scanlines */}
          <div className="absolute inset-0 pointer-events-none z-10" style={SCANLINE_STYLE} />

          {/* Noise */}
          <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.08]" style={NOISE_STYLE} />

          {/* Top badge */}
          <div className="absolute top-6 left-6 z-20">
            <span className="font-mono text-[10px] tracking-widest text-accent border border-accent/30 px-2 py-1 bg-void/60">
              CATEGORY: {String(activeIndex + 1).padStart(2, '0')}/{String(categories.length).padStart(2, '0')}
            </span>
          </div>

          {/* Animated Shape */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              className="coolshape-dither relative z-0 shape-glow"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <Coolshape
                type={activeShape?.type as 'star'}
                index={activeShape?.index ?? 0}
                size={280}
                noise={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Bottom readouts */}
          <div className="absolute bottom-6 right-6 z-20 font-mono text-[10px] text-right space-y-1">
            <div className="text-secondary">TYPE: <span className="text-accent uppercase">{activeShape?.type}</span></div>
            <div className="text-secondary">SKILLS: <span className="text-accent">{activeData.count}</span></div>
            <div className="text-secondary">INDEX: <span className="text-accent">{activeIndex + 1}/9</span></div>
          </div>

          {/* Progress dots */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
            {categories.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'bg-accent scale-125' : 'bg-tertiary'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* === MOBILE: Stacked Layout === */}
      <div className="lg:hidden px-6 max-w-[1200px] mx-auto">
        {categories.map(([key, data], index) => {
          const shape = CATEGORY_SHAPES[key]
          return (
            <ScrollReveal key={key}>
              <div className="mb-12">
                {/* Shape banner */}
                <div
                  className="panel-radial coolshape-dither flex justify-center py-10 border border-border-dim border-b-0"
                >
                  <Coolshape type={shape?.type as 'star'} index={shape?.index ?? 0} size={160} noise={false} />
                </div>

                {/* Card */}
                <div className="border border-border-dim p-6">
                  <span className="font-mono text-4xl text-accent/15 font-extralight block mb-2 category-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent block mb-1">
                    {key}
                  </span>
                  <h3 className="text-2xl font-light tracking-tight mb-2">{shape?.label ?? key}</h3>
                  <p className="font-mono text-xs text-secondary leading-relaxed mb-3">{shape?.description ?? ''}</p>
                  <span className="font-mono text-[10px] text-secondary tracking-widest uppercase block mb-4">{data.count} skills</span>
                  <ul className="font-mono text-xs">
                    {data.skills.map((skill) => (
                      <li key={skill} className="py-1 border-b border-border-dim text-secondary">
                        <span className="text-accent mr-1">{'>'}</span>{skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
