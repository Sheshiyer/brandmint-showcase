<div align="center">

<!-- Animated Logo SVG -->
<svg width="200" height="60" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#00cc33"/>
      <stop offset="100%" style="stop-color:#00e64d"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
        font-family="JetBrains Mono, monospace" font-size="32" font-weight="300" 
        fill="url(#brandGradient)" filter="url(#glow)" letter-spacing="-1">
    BRANDMINT
  </text>
</svg>

<!-- Animated Tagline -->
<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=14&duration=3000&pause=1000&color=00CC33&center=true&vCenter=true&width=500&lines=Brand+Identity+Orchestration+System;44+Specialized+Skills+%7C+9+Categories+%7C+6+Waves;Mint+Production-Ready+Assets+from+YAML" alt="Typing SVG" />

<!-- Status Badge -->
<p>
  <img src="https://img.shields.io/badge/status-active-00cc33?style=flat-square&logo=pulse&logoColor=white&labelColor=0a0a0a" alt="Status"/>
  <img src="https://img.shields.io/badge/version-4.0.0-00cc33?style=flat-square&logo=semver&logoColor=white&labelColor=0a0a0a" alt="Version"/>
  <img src="https://img.shields.io/badge/license-MIT-00cc33?style=flat-square&logo=opensourceinitiative&logoColor=white&labelColor=0a0a0a" alt="License"/>
</p>

<!-- Tech Stack -->
<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF00AA?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion"/>
</p>

<!-- Core Stats -->
<p>
  <img src="https://img.shields.io/badge/Skills-44-00cc33?style=for-the-badge&logo=checkmarx&logoColor=white&labelColor=0a0a0a" alt="44 Skills"/>
  <img src="https://img.shields.io/badge/Categories-9-00cc33?style=for-the-badge&logo=layers&logoColor=white&labelColor=0a0a0a" alt="9 Categories"/>
  <img src="https://img.shields.io/badge/Waves-6-00cc33?style=for-the-badge&logo=zap&logoColor=white&labelColor=0a0a0a" alt="6 Waves"/>
  <img src="https://img.shields.io/badge/Assets-19+-00cc33?style=for-the-badge&logo=image&logoColor=white&labelColor=0a0a0a" alt="19+ Assets"/>
</p>

<!-- Cost Highlight -->
<p>
  <img src="https://img.shields.io/badge/cost_per_run-$2--3-00cc33?style=for-the-badge&logo=dollar&logoColor=white&labelColor=0a0a0a" alt="Cost"/>
</p>

</div>

---

## 🎯 What is BrandMint?

**BrandMint** is a **Brand Identity Orchestration System** that transforms a single YAML configuration into a complete brand package. Think of it as your AI-powered brand agency in a box.

```yaml
# Input: brand-config.yaml
brand:
  name: "Your Brand"
  archetype: "Innovator"
  
# Output: 19+ production-ready assets
# - Visual identity (logos, seals, bento grids)
# - Product photography & mockups
# - Campaign copy & landing pages
# - Email sequences & social assets
# - Press releases & wiki documentation
```

---

## ✨ Key Features

<table>
<tr>
<td width="50%">

### 🧠 **44 Specialized Skills**
- **Text Strategy** — Buyer personas, positioning, voice & tone
- **Visual Prompters** — AI image generation prompts
- **Campaign Copy** — Landing pages, scripts, PR
- **Email Sequences** — Welcome, pre-launch, launch flows
- **Brand Foundation** — Guidelines, packaging, unboxing
- **Social Growth** — Content engine, community, influencers
- **Advertising** — Pre-launch & live campaign ads
- **Publishing** — Wiki docs & Astro site generation
- **Visual Pipeline** — End-to-end asset generation

</td>
<td width="50%">

### 🌊 **6-Wave Execution**
1. **Foundation** — Market understanding + identity
2. **Strategy** — Positioning + messaging direction
3. **Visual Identity** — Brand system + anchor assets
4. **Products & Content** — Campaign copy + visuals
5. **Campaign Assets** — Email + social assets
6. **Distribution** — Live ads + PR + social + wiki

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+ (for showcase site)

### Installation

```bash
# Clone the repository
git clone https://github.com/Sheshiyer/brandmint-oracle-aleph.git
cd brandmint-oracle-aleph

# Install dependencies
uv pip install -e ".[dev]"

# Install skills for Claude Code
bm install skills

# Initialize a brand
bm init --output my-brand/brand-config.yaml

# Launch the pipeline
bm launch --config my-brand/brand-config.yaml
```

### Showcase Site (This Repo)

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

---

## 🎨 Visual Asset Pipeline

| Asset | Model | Cost | Group |
|-------|-------|------|-------|
| 2A Bento Grid | Nano Banana | $0.08 | Brand Identity |
| 2B Brand Seal | Flux 2 Pro | $0.05 | Brand Identity |
| 2C Logo Emboss | Flux 2 Pro | $0.05 | Brand Identity |
| 3A Capsule Collection | Flux 2 Pro | $0.05 | Products |
| 4A Catalog Layout | Nano Banana | $0.08 | Photography |
| 5A Heritage Engraving | Recraft V3 | $0.04 | Illustration |
| OG Open Graph | Nano Banana | $0.08 | Domain |
| IG Story | Nano Banana | $0.08 | Domain |

**Total: ~$2-3 per brand run**

---

## 🎭 Execution Scenarios

<div align="center">

| Scenario | Depth | Waves | Skills | Time | Progress |
|----------|-------|-------|--------|------|----------|
| **Brand Genesis** | Surface | 1-2 | ~8 | 1-2 days | ![33%](https://progress-bar.xyz/33?width=100&color=00cc33) |
| **Crowdfunding Lean** | Focused | 1-5 | ~12 | 2-3 days | ![65%](https://progress-bar.xyz/65?width=100&color=00cc33) |
| **Crowdfunding Full** | Comprehensive | 1-6 | ~19 | 4-5 days | ![100%](https://progress-bar.xyz/100?width=100&color=00cc33) |
| **Bootstrapped DTC** | Focused | 1-5 | ~9 | 1-2 days | ![50%](https://progress-bar.xyz/50?width=100&color=00cc33) |
| **Enterprise GTM** | Exhaustive | 1-6 | ~11 | 5-7 days | ![90%](https://progress-bar.xyz/90?width=100&color=00cc33) |
| **Custom Hybrid** | Varies | Custom | You choose | Varies | ![0%](https://progress-bar.xyz/0?width=100&color=00cc33) |

</div>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    BRANDMINT PIPELINE                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  brand-config.yaml ──┐                                      │
│                      ▼                                      │
│  ┌──────────────┐  ┌────────────────┐  ┌─────────────────┐ │
│  │ Wave Planner │──│ Scenario       │──│ Skills          │ │
│  │              │  │ Recommender    │  │ Registry (44)   │ │
│  └──────────────┘  └────────────────┘  └─────────────────┘ │
│                      │                                      │
│                      ▼                                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Waves 1 → 6 (Dependency-ordered execution)           │  │
│  │ • Foundation → Strategy → Visual ID → Content       │  │
│  │   → Campaign → Distribution                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                      │                                      │
│                      ▼                                      │
│  ┌──────────────┐  ┌────────────────┐  ┌─────────────────┐ │
│  │ Hydrator     │──│ Visual Pipeline│──│ Publishing      │ │
│  │ (feedback)   │  │ (FAL.AI)       │  │ (Wiki + Astro)  │ │
│  └──────────────┘  └────────────────┘  └─────────────────┘ │
│                      │                                      │
│                      ▼                                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 19+ Production-Ready Assets                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🤖 AI Assistant Compatibility

<div align="center">

<!-- Works With Badges -->
<p>
  <img src="https://img.shields.io/badge/Works_with-OpenClaw-FF6B35?style=for-the-badge&logo=openai&logoColor=white&labelColor=1a1a1a" alt="OpenClaw"/>
  <img src="https://img.shields.io/badge/Works_with-AgentZero-7C3AED?style=for-the-badge&logo=probot&logoColor=white&labelColor=1a1a1a" alt="AgentZero"/>
  <img src="https://img.shields.io/badge/Works_with-Claude_Code-CC785C?style=for-the-badge&logo=anthropic&logoColor=white&labelColor=1a1a1a" alt="Claude Code"/>
</p>

### Compatibility Matrix

| Assistant | Status | Integration | Notes |
|-----------|--------|-------------|-------|
| <img src="https://img.shields.io/badge/Claude_Code-⭐_Primary-CC785C?style=flat-square&logo=anthropic&logoColor=white" height="24"/> | ✅ Active | Native | Recommended primary interface |
| <img src="https://img.shields.io/badge/OpenClaw-✓_Compatible-FF6B35?style=flat-square&logo=openai&logoColor=white" height="24"/> | ✅ Active | Skills API | Full skill registry support |
| <img src="https://img.shields.io/badge/AgentZero-✓_Compatible-7C3AED?style=flat-square&logo=probot&logoColor=white" height="24"/> | ✅ Active | Plugin | Wave execution plugin |
| <img src="https://img.shields.io/badge/Claude_Desktop-✓_Compatible-CC785C?style=flat-square&logo=anthropic&logoColor=white" height="24"/> | ✅ Active | MCP | Full feature support |
| <img src="https://img.shields.io/badge/GitHub_Copilot-✓_Compatible-181717?style=flat-square&logo=github&logoColor=white" height="24"/> | ✅ Active | IDE | VS Code extension ready |
| <img src="https://img.shields.io/badge/Cursor-✓_Compatible-000000?style=flat-square&logo=cursor&logoColor=white" height="24"/> | ✅ Active | Native | Built-in prompts |

</div>

<!-- Assistant Logos Row -->
<div align="center">
  
**Powered By**

<img src="https://img.shields.io/badge/-OpenClaw-FF6B35?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xMiAyTDQgN3YxMGw4IDUgOC01Vjd6bTAgMmwxLjUgMXYxbC0xLjUgMUtMMCA5bDEuNS0xIDEuNSAxem0wIDZsMS41IDF2MWwtMS41IDFMMTEgMTNsMS41LTF6Ii8+PC9zdmc+&logoColor=white" height="28"/>
<img src="https://img.shields.io/badge/-AgentZero-7C3AED?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xMiAyYTIgMiAwIDAgMC0yIDJ2MmE2IDYgMCAwIDAgMCAwdjJhMiAyIDAgMCAwIDIgMmgyYTIgMiAwIDAgMCAyLTJWNGEyIDIgMCAwIDAtMi0yaC0yem0wIDRoMnYyaC0yVjZ6bS02IDZhMiAyIDAgMCAwLTIgMnYyaDJ2LTJoMnYtMmgtMnptMTIgMGEyIDIgMCAwIDAtMiAydjJoMnYtMmgydi0yaC0yem0tNiA2YTIgMiAwIDAgMC0yIDJ2Mmgydi0yaDJ2LTJoLTJ6Ii8+PC9zdmc+&logoColor=white" height="28"/>
<img src="https://img.shields.io/badge/-Claude-CC785C?style=for-the-badge&logo=anthropic&logoColor=white" height="28"/>
<img src="https://img.shields.io/badge/-Cursor-000000?style=for-the-badge&logo=cursor&logoColor=white" height="28"/>

</div>

---

## 📊 Tech Stack

### Core Pipeline
- **Python 3.10+** — Pipeline orchestration
- **YAML** — Configuration format
- **FAL.AI** — Image generation API

### Showcase Website
- **Next.js 16** — React framework
- **React 19** — UI library
- **TypeScript 5.9** — Type safety
- **Tailwind CSS 4** — Styling
- **Framer Motion 12** — Animations
- **GSAP 3.14** — Advanced animations

---

## 📁 Project Structure

```
brandmint-showcase/
├── app/                    # Next.js app router
│   ├── page.tsx           # Main landing page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Hero.tsx           # Hero section
│   ├── HowItWorks.tsx     # Pipeline explanation
│   ├── StickyCategories.tsx # Skills showcase
│   ├── WaveTimeline.tsx   # Execution waves
│   ├── AssetPipeline.tsx  # Asset grid
│   ├── Scenarios.tsx      # Execution scenarios
│   ├── QuickStart.tsx     # Installation guide
│   ├── StatusBadge.tsx    # Status indicators
│   └── reactbits/         # Animation components
├── lib/                   # Utilities & data
│   ├── data.ts           # Skills, waves, assets data
│   ├── utils.ts          # Helper functions
│   └── dither-filter.tsx # SVG filter
├── out/                  # Build output (static)
└── README.md             # This file
```

---

## 🎨 Design System

### Colors
```css
--color-void: #050505;        /* Deep black background */
--color-accent: #00cc33;      /* Matrix green (refined) */
--color-secondary: #666666;   /* Muted text */
--color-tertiary: #333333;    /* Subtle borders */
```

### Typography
- **Display**: Clash Display
- **Body**: General Sans
- **Mono**: JetBrains Mono

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

### 🌟 Star this repo if you find it helpful!

[![GitHub stars](https://img.shields.io/github/stars/Sheshiyer/brandmint-oracle-aleph?style=social)](https://github.com/Sheshiyer/brandmint-oracle-aleph)
[![GitHub forks](https://img.shields.io/github/forks/Sheshiyer/brandmint-oracle-aleph?style=social)](https://github.com/Sheshiyer/brandmint-oracle-aleph)

---

<p>
  <sub>Built with 💚 by <a href="https://github.com/Sheshiyer">@Sheshiyer</a></sub>
</p>

<p>
  <a href="https://github.com/Sheshiyer/brandmint-oracle-aleph">
    <img src="https://img.shields.io/badge/View_on_GitHub-00cc33?style=for-the-badge&logo=github&logoColor=white" alt="View on GitHub"/>
  </a>
</p>

</div>
