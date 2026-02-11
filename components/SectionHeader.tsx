'use client'

import { ReactNode } from 'react'
import GradientText from './reactbits/GradientText'
import TextType from './reactbits/TextType'

interface SectionHeaderProps {
  number: string
  title: string
  subtitle?: string
  children?: ReactNode
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 relative pl-6">
      {/* Accent line */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-accent via-accent/50 to-transparent" />

      {/* Number with background */}
      <span className="inline-flex items-center justify-center w-8 h-8 
                       bg-accent/10 border border-accent/30 
                       font-mono text-xs text-accent mb-3">
        {number}
      </span>

      {/* Title with subtle text shadow */}
      <h2 className="text-3xl md:text-4xl font-light tracking-tight 
                     drop-shadow-[0_0_30px_rgba(0,204,51,0.1)]">
        <GradientText
          colors={['#00cc33', '#00e64d', '#2dd955']}
          animationSpeed={6}
          direction="horizontal"
        >
          {title}
        </GradientText>
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <div className="mt-2">
          <TextType
            text={subtitle}
            typingSpeed={35}
            showCursor={true}
            cursorCharacter="|"
            cursorClassName="text-accent"
            loop={false}
            startOnVisible={true}
            className="font-mono text-base text-secondary"
            as="p"
          />
        </div>
      )}
    </div>
  )
}
