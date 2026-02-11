export function MintLeaf({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C8 6 4 10 4 14a8 8 0 0016 0c0-4-4-8-8-12z" />
      <path d="M12 2c0 6-2 10-2 14" opacity="0.5" />
      <path d="M12 2c0 6 2 10 2 14" opacity="0.5" />
    </svg>
  )
}
