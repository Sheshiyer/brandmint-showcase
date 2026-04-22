// Brandmint — Executive One-Pager
// Single-page brand summary

#import "brand-template.typ": *

#set page(
  paper: "a4",
  margin: (top: 1.5cm, bottom: 1.5cm, left: 2cm, right: 2cm),
  header: none,
  footer: align(center, text(size: 7pt, fill: brand-support)[Brandmint — Brand Summary | 2026-03-03]),
)

#set text(size: 9pt)

// --- Header ---
#align(center)[
  #text(size: 22pt, weight: "bold", fill: brand-primary)[Brandmint]
  #h(0.5em)
  #text(size: 10pt, fill: brand-accent)[Brand Identity Orchestration System]
]

#line(length: 100%, stroke: 1.5pt + brand-accent)
#v(0.3cm)

// --- Two-column layout ---
#grid(
  columns: (1fr, 1fr),
  gutter: 1.5em,

  // Left column
  [
    == Positioning
    For technical founders and indie hackers who need a complete, production-ready brand identity, Brandmint is the only AI-powered brand orchestration system that generates strategy, visuals, design tokens, and publishing deliverables from a single YAML config — delivering agency-quality output at 1/1000th the cost in minutes instead of months.

    == Target Audience
    An underserved audience segment.

    == Product
    A compelling product offering.

    
  ],

  // Right column
  [
    == Market Opportunity
    A growing market with clear demand.

    

    == Brand Identity
    *Archetype:* The Architect \ 
    *Voice:* {'identity': 'A senior engineer who also has taste — the person in the startup who quietly makes everything look good because they care about craft, not because they went to design school', 'peer_reference': 'The friend who reviews your brand before ProductHunt launch and gives you the real feedback, not the polite feedback', 'archetype': 'The Architect — systems thinker, builder of infrastructure, precision-oriented', 'communication_style': 'Writes like a well-crafted README: clear, structured, scannable, no fluff'} \ 
    

    == Strategy
    A focused go-to-market approach.
  ],
)

#v(0.3cm)
#line(length: 100%, stroke: 0.5pt + brand-support)
#v(0.2cm)

// --- Bottom CTA row ---
#grid(
  columns: (1fr, 1fr, 1fr),
  gutter: 1em,
  align(center)[
    #text(size: 8pt, fill: brand-support)[*Next Step*]
    #v(0.2em)
    #text(size: 9pt)[Connect with us]
  ],
  align(center)[
    #text(size: 8pt, fill: brand-support)[*Timeline*]
    #v(0.2em)
    #text(size: 9pt)[Launch-ready]
  ],
  align(center)[
    #text(size: 8pt, fill: brand-support)[*Contact*]
    #v(0.2em)
    #text(size: 9pt)[Brandmint]
  ],
)