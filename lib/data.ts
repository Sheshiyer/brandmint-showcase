export const SKILLS: Record<string, { count: number; skills: string[] }> = {
  'text-strategy': {
    count: 7,
    skills: ['buyer-persona', 'product-positioning-summary', 'mds-messaging-direction', 'voice-and-tone', 'competitor-analysis', 'detailed-product-description', 'brand-name-studio'],
  },
  'visual-prompters': {
    count: 9,
    skills: ['brand-identity-prompter', 'brand-product-prompter', 'product-photography-prompter', 'fashion-editorial-prompter', 'illustration-style-prompter', 'logo-concept-architect', 'visual-identity-core', 'packaging-experience-designer', 'design-tool-router'],
  },
  'campaign-copy': {
    count: 6,
    skills: ['campaign-page-copy', 'campaign-page-builder', 'campaign-video-script', 'press-release-copy', 'campaign-orchestrator', 'short-form-hook-generator'],
  },
  'email-sequences': {
    count: 3,
    skills: ['welcome-email-sequence', 'pre-launch-email-sequence', 'launch-email-sequence'],
  },
  'brand-foundation': {
    count: 3,
    skills: ['brand-guidelines', 'packaging-experience-designer', 'unboxing-journey-guide'],
  },
  'social-growth': {
    count: 5,
    skills: ['social-content-engine', 'community-manager-brain', 'influencer-outreach-pro', 'review-response-strategist', 'update-strategy-sequencer'],
  },
  'advertising': {
    count: 5,
    skills: ['pre-launch-ads', 'live-campaign-ads', 'competitive-ads-extractor', 'niche-validator', 'affiliate-program-designer'],
  },
  'publishing': {
    count: 2,
    skills: ['wiki-doc-generator', 'markdown-to-astro-wiki'],
  },
  'visual-pipeline': {
    count: 4,
    skills: ['brand-visual-pipeline', 'visual-asset-prompt-generator', 'visual-asset-generator', 'visual-asset-integrator'],
  },
}

export const WAVES = [
  { id: 1, title: 'Foundation', desc: 'Market understanding + identity setup', skills: ['niche-validator', 'buyer-persona', 'competitor-analysis'] },
  { id: 2, title: 'Strategy', desc: 'Positioning + messaging direction', skills: ['product-description', 'positioning', 'messaging', 'voice-and-tone'] },
  { id: 3, title: 'Visual Identity', desc: 'Brand visual system + anchor assets', skills: ['visual-identity-core', '2A Bento', '2B Seal', '2C Logo'] },
  { id: 4, title: 'Products & Content', desc: 'Campaign copy + product visuals', skills: ['campaign-copy', 'video-script', 'pre-launch-ads', '3A-4B assets'] },
  { id: 5, title: 'Campaign Assets', desc: 'Email sequences + social assets', skills: ['email-sequences', '5A-8A assets', 'OG-IMAGE', 'IG-STORY'] },
  { id: 6, title: 'Distribution', desc: 'Live ads + PR + social + wiki', skills: ['live-ads', 'press-release', 'social-engine', 'influencer'] },
]

export const ASSETS = [
  { id: '2A', name: 'Bento Grid', model: 'Nano Banana', cost: '$0.08', group: 'Brand Identity' },
  { id: '2B', name: 'Brand Seal', model: 'Flux 2 Pro', cost: '$0.05', group: 'Brand Identity' },
  { id: '2C', name: 'Logo Emboss', model: 'Flux 2 Pro', cost: '$0.05', group: 'Brand Identity' },
  { id: '3A', name: 'Capsule Collection', model: 'Flux 2 Pro', cost: '$0.05', group: 'Products' },
  { id: '3B', name: 'Hero Product', model: 'Flux 2 Pro', cost: '$0.05', group: 'Products' },
  { id: '3C', name: 'Essence Vial', model: 'Flux 2 Pro', cost: '$0.05', group: 'Products' },
  { id: '4A', name: 'Catalog Layout', model: 'Nano Banana', cost: '$0.08', group: 'Photography' },
  { id: '4B', name: 'Flatlay', model: 'Flux 2 Pro', cost: '$0.05', group: 'Photography' },
  { id: '5A', name: 'Heritage Engraving', model: 'Recraft V3', cost: '$0.04', group: 'Illustration' },
  { id: '5B', name: 'Campaign Grid', model: 'Nano Banana', cost: '$0.08', group: 'Illustration' },
  { id: '5C', name: 'Art Panel', model: 'Recraft V3', cost: '$0.04', group: 'Illustration' },
  { id: '7A', name: 'Contact Sheet', model: 'Nano Banana', cost: '$0.08', group: 'Narrative' },
  { id: '8A', name: 'Seeker Poster', model: 'Nano Banana', cost: '$0.08', group: 'Campaign' },
  { id: 'OG', name: 'Open Graph', model: 'Nano Banana', cost: '$0.08', group: 'Domain' },
  { id: 'IG', name: 'IG Story', model: 'Nano Banana', cost: '$0.08', group: 'Domain' },
  { id: 'HDR', name: 'Email Hero', model: 'Nano Banana', cost: '$0.08', group: 'Domain' },
]

export const SCENARIOS = [
  { id: 'brand-genesis', title: 'Brand Genesis', desc: 'Foundation-building for pre-launch brands with minimal budget', depth: 'surface', waves: '1-2', skills: '~8', time: '1-2 days', fill: 33 },
  { id: 'crowdfunding-lean', title: 'Crowdfunding Lean', desc: 'Essential brand + campaign assets for lean crowdfunding launch', depth: 'focused', waves: '1-5', skills: '~12', time: '2-3 days', fill: 65 },
  { id: 'crowdfunding-full', title: 'Crowdfunding Full', desc: 'Complete campaign with all visual assets, copy, and distribution', depth: 'comprehensive', waves: '1-6', skills: '~19', time: '4-5 days', fill: 100 },
  { id: 'bootstrapped-dtc', title: 'Bootstrapped DTC', desc: 'Direct-to-consumer brand setup with essential positioning', depth: 'focused', waves: '1-5', skills: '~9', time: '1-2 days', fill: 50 },
  { id: 'enterprise-gtm', title: 'Enterprise GTM', desc: 'Full go-to-market with press, influencer, and ad campaigns', depth: 'exhaustive', waves: '1-6', skills: '~11', time: '5-7 days', fill: 90 },
  { id: 'custom-hybrid', title: 'Custom Hybrid', desc: 'Pick your own skills and waves for a tailored execution', depth: 'varies', waves: 'custom', skills: 'you choose', time: 'varies', fill: 0 },
]

export const CATEGORY_SHAPES: Record<string, { type: string; index: number; label: string; description: string }> = {
  'text-strategy':    { type: 'rectangle', index: 0, label: 'Text Strategy',    description: 'Market research, buyer personas, brand voice, and positioning' },
  'visual-prompters': { type: 'star',      index: 0, label: 'Visual Prompters', description: 'AI image generation prompts for brand identity and products' },
  'campaign-copy':    { type: 'triangle',  index: 0, label: 'Campaign Copy',    description: 'Landing pages, video scripts, press releases, and hooks' },
  'email-sequences':  { type: 'ellipse',   index: 0, label: 'Email Sequences',  description: 'Welcome, pre-launch, and launch email automation flows' },
  'brand-foundation': { type: 'polygon',   index: 0, label: 'Brand Foundation', description: 'Brand guidelines, packaging design, and unboxing journeys' },
  'social-growth':    { type: 'flower',    index: 0, label: 'Social Growth',    description: 'Content engine, community management, and influencer outreach' },
  'advertising':      { type: 'moon',      index: 0, label: 'Advertising',      description: 'Pre-launch ads, live campaign ads, and competitive extraction' },
  'publishing':       { type: 'misc',      index: 0, label: 'Publishing',       description: 'Wiki documentation and Astro site generation' },
  'visual-pipeline':  { type: 'wheel',     index: 0, label: 'Visual Pipeline',  description: 'End-to-end asset generation, prompting, and integration' },
}

export const GITHUB_URL = 'https://github.com/Sheshiyer/brandmint-oracle-aleph.git'
