interface HudItem {
  value: string
  label: string
}

interface HudBarProps {
  items: HudItem[]
  className?: string
}

export function HudBar({ items, className = '' }: HudBarProps) {
  return (
    <div className={`inline-flex items-center border border-border font-mono ${className}`}>
      {items.map((item, i) => (
        <div key={i} className="flex items-center">
          {i > 0 && <div className="w-px h-9 bg-border" />}
          <div className="px-5 py-3 text-center">
            <span className="text-xl font-semibold text-accent block">{item.value}</span>
            <span className="text-xs tracking-widest text-secondary block mt-0.5">{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
