export function TextStrategyIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="10" y="6" width="28" height="36" rx="2" />
      <line x1="16" y1="14" x2="32" y2="14" /><line x1="16" y1="20" x2="28" y2="20" />
      <line x1="16" y1="26" x2="30" y2="26" /><line x1="16" y1="32" x2="24" y2="32" />
    </svg>
  )
}

export function VisualPromptersIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="4" />
      <line x1="24" y1="8" x2="24" y2="12" /><line x1="24" y1="36" x2="24" y2="40" />
      <line x1="8" y1="24" x2="12" y2="24" /><line x1="36" y1="24" x2="40" y2="24" />
    </svg>
  )
}

export function CampaignCopyIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 28l12-16h8l12 16" />
      <path d="M20 12l-2-4h12l-2 4" />
      <path d="M34 28c4 0 6 2 6 4v4H8v-4c0-2 2-4 6-4" />
    </svg>
  )
}

export function EmailSequencesIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="16" width="36" height="22" rx="2" />
      <polyline points="6 18 24 30 42 18" />
      <rect x="10" y="12" width="28" height="4" rx="1" opacity="0.3" />
      <rect x="14" y="8" width="20" height="4" rx="1" opacity="0.15" />
    </svg>
  )
}

export function BrandFoundationIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M24 4L6 16v16c0 6 8 10 18 12 10-2 18-6 18-12V16L24 4z" />
      <polyline points="18 24 22 28 30 20" />
    </svg>
  )
}

export function SocialGrowthIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="8 36 16 28 24 32 32 20 40 12" />
      <polyline points="32 12 40 12 40 20" />
      <line x1="8" y1="40" x2="40" y2="40" opacity="0.3" />
    </svg>
  )
}

export function AdvertisingIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="16" /><circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="4" />
      <line x1="36" y1="12" x2="28" y2="20" />
      <polyline points="32 12 36 12 36 16" />
    </svg>
  )
}

export function PublishingIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 8c6 0 10 2 18 2s12-2 18-2v30c-6 0-10 2-18 2s-12-2-18-2V8z" />
      <line x1="24" y1="10" x2="24" y2="38" />
    </svg>
  )
}

export function VisualPipelineIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="24" r="5" /><circle cx="24" cy="12" r="5" /><circle cx="24" cy="36" r="5" /><circle cx="38" cy="24" r="5" />
      <line x1="15" y1="22" x2="19" y2="14" /><line x1="15" y1="26" x2="19" y2="34" />
      <line x1="29" y1="14" x2="33" y2="22" /><line x1="29" y1="34" x2="33" y2="26" />
    </svg>
  )
}

export const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'text-strategy': TextStrategyIcon,
  'visual-prompters': VisualPromptersIcon,
  'campaign-copy': CampaignCopyIcon,
  'email-sequences': EmailSequencesIcon,
  'brand-foundation': BrandFoundationIcon,
  'social-growth': SocialGrowthIcon,
  'advertising': AdvertisingIcon,
  'publishing': PublishingIcon,
  'visual-pipeline': VisualPipelineIcon,
}
