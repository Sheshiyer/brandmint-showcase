import { GitHubIcon } from './icons/GitHubIcon'
import { GITHUB_URL } from '@/lib/data'

export function Footer() {
  return (
    <footer className="border-t border-border-dim py-8 px-6 max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center font-mono text-[11px] text-secondary flex-wrap gap-4">
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-white">brandmint</span>
          <span>v4.0.0</span>
        </div>
        <div className="flex gap-3 flex-wrap">
          <span>MIT License</span>
          <span className="text-tertiary">|</span>
          <span>44 Skills</span>
          <span className="text-tertiary">|</span>
          <span>9 Categories</span>
          <span className="text-tertiary">|</span>
          <span>6 Waves</span>
        </div>
        <a href={GITHUB_URL} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-white transition-colors">
          <GitHubIcon className="w-4 h-4" />
          GitHub
        </a>
      </div>
    </footer>
  )
}
