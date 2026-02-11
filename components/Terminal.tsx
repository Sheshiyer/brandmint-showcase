import { ReactNode } from 'react'

interface TerminalProps {
  title: string
  children: ReactNode
  className?: string
}

export function Terminal({ title, children, className = '' }: TerminalProps) {
  return (
    <div className={`border border-border-dim bg-white/[0.02] overflow-hidden xhair ${className}`}>
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border-dim bg-white/[0.02]">
        <span className="w-2 h-2 rounded-full bg-tertiary" />
        <span className="w-2 h-2 rounded-full bg-tertiary" />
        <span className="w-2 h-2 rounded-full bg-tertiary" />
        <span className="ml-2.5 font-mono text-[10px] text-secondary uppercase tracking-widest">{title}</span>
      </div>
      <div className="p-6 font-mono text-xs leading-[2] text-secondary overflow-x-auto">
        {children}
      </div>
    </div>
  )
}
