// Brandmint auto-generated Typst brand template
// Brand: Brandmint

// --- Colour definitions ---
#let brand-primary = rgb("#050505")
#let brand-secondary = rgb("#0A0A0A")
#let brand-accent = rgb("#00CC33")
#let brand-support = rgb("#666666")
#let brand-signal = rgb("#00E64D")
#let brand-bg = rgb("#ffffff")

// --- Brand metadata ---
#let brand-name = "Brandmint"
#let brand-tagline = "Brand Identity Orchestration System"

// --- Page setup ---
#set page(
  paper: "a4",
  margin: (top: 2.5cm, bottom: 2.5cm, left: 2.5cm, right: 2.5cm),
  header: align(right, text(size: 8pt, fill: brand-support)[Brandmint]),
  footer: align(center, text(size: 8pt, fill: brand-support)[Brandmint]),
)

// --- Typography ---
#set text(
  font: "General Sans",
  size: 10pt,
  fill: brand-primary,
)

#show heading.where(level: 1): it => {
  set text(font: "Clash Display", size: 18pt, weight: "bold", fill: brand-primary)
  block(below: 0.8em)[
    #it.body
    #line(length: 100%, stroke: 2pt + brand-accent)
  ]
}

#show heading.where(level: 2): it => {
  set text(font: "Clash Display", size: 14pt, weight: "semibold", fill: brand-secondary)
  block(above: 1.2em, below: 0.6em, it.body)
}

#show heading.where(level: 3): it => {
  set text(font: "Clash Display", size: 12pt, weight: "semibold", fill: brand-accent)
  block(above: 1em, below: 0.4em, it.body)
}

// --- Table styling ---
#set table(
  stroke: 0.5pt + brand-support,
  inset: 8pt,
)

// --- Blockquote styling ---
#show quote: it => {
  block(
    width: 100%,
    inset: (left: 1em, y: 0.5em),
    stroke: (left: 3pt + brand-accent),
  )[
    #set text(style: "italic", fill: brand-secondary)
    #it.body
  ]
}
