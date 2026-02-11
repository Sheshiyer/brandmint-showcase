'use client'

import { useState } from 'react'
import { MintLeaf } from './icons/MintLeaf'
import { GitHubIcon } from './icons/GitHubIcon'
import { GITHUB_URL } from '@/lib/data'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-void/90 backdrop-blur-xl border-b border-border-dim">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-14">
        <a href="#hero" className="flex items-center gap-2.5">
          <MintLeaf className="w-6 h-6 text-accent" />
          <span className="font-mono text-sm font-bold tracking-wider">brandmint</span>
        </a>
        <div className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-14 left-0 right-0 bg-void/95 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none border-b md:border-0 border-border-dim p-6 md:p-0 gap-4 md:gap-6 items-start md:items-center font-mono text-[10px] uppercase tracking-widest text-secondary`}>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="hover:text-white transition-colors">How It Works</a>
          <a href="#categories" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Skills</a>
          <a href="#waves" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Waves</a>
          <a href="#assets" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Assets</a>
          <a href="#scenarios" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Scenarios</a>
          <a href="#quickstart" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Quick Start</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener" className="flex items-center gap-1.5 text-white hover:text-accent transition-colors">
            <GitHubIcon className="w-4 h-4" />
            GitHub
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Toggle menu">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>
    </nav>
  )
}
