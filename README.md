# Joh Solutions — Live AI-Built Scroll Portfolio (`scroll_demo`)

An interactive **autonomous scroll-building portfolio** built with **React 19 + TypeScript + Tailwind CSS v4 + Vite**. As visitors scroll, an autonomous swarm of **18 → 28 multiplayer AI agent cursors** drafts Figma-style wireframes, highlights & types copy live at 60fps with zero layout shift, sweeps color into media frames, and guides visitors with an optional **Auto-Scroll Tour** and Web Audio feedback.

---

## Build Your Own Portfolio in 1 Prompt

Anyone can turn this repo into their own personalized portfolio (for a developer, designer, agency, freelancer, creator, or founder) using **just this GitHub link + 1 copy-paste prompt** in any AI coding tool (**Antigravity, Cursor, Claude Code, Windsurf, Codex, Copilot**, etc.).

👉 Open **[PROMPT.md](./PROMPT.md)** to copy either:
1. **Zero-Typing Interactive Prompt** — paste it as-is; the AI asks you 5 quick questions and builds everything automatically.
2. **1-Shot Custom / Resume Prompt** — fill in 6 quick lines (or paste your Resume / LinkedIn bio) and build in one shot.

---

## Quick Start (Local Development)

```bash
git clone https://github.com/johsolutions/scroll_demo.git my-portfolio
cd my-portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Tip: Open with `?tour=1` (e.g., `http://localhost:5173/?tour=1`) to launch the cinematic Auto-Scroll Tour automatically.

---

## Key Features

- **Autonomous 18 → 28 Agent Swarm Engine** (`src/engine/BuilderContext.tsx`, `src/engine/AgentCanvasOverlay.tsx`): 60fps HTML5 Canvas multiplayer cursors with crosshairs, dimension pills, pointer trails, I-beam typing carets, and an interactive cursor spotlight.
- **Zero-CLS Live Layer Drafting** (`src/engine/BuildLayer.tsx`): `BuildLayer`, `BuildSurface`, and `BuildText` components keep layout heights locked while elements draft, clone-select, type, and paint on scroll.
- **Floating Telemetry & Tour Control Pill** (`src/engine/ControlPill.tsx`): Live layer counter, Tour auto-scroll toggle, `1x / 2x / 3x` build speed, Web Audio sound effects toggle (`src/engine/soundEngine.ts`), Pause, Replay, and Instant Reveal (`Go live`).
- **Auto-Scrolling Website Preview Frames** (`src/components/StudioVisuals.tsx`): Browser-framed scrolling previews (pause on hover) and cinematic Ken Burns showcase cards, plus an interactive Case Study quick-inspect modal.

---

## Architecture & AI Customization Map

> **Note for AI Coding Agents cloning this repository:**
> Keep the scroll-building engine logic in `src/engine/*` intact and preserve every `BuildLayer`, `BuildSurface`, and `BuildText` wrapper (with unique `id`, `section`, and `order` props) so the live-building animation continues working seamlessly across all sections.

| Area | Files | What to Customize |
| :--- | :--- | :--- |
| **Page Metadata** | `index.html`, `public/favicon.svg` | `<title>`, meta description, selection highlight color, favicon gradient |
| **Primary Data** | `src/data/portfolioData.ts` | `NAV_LINKS`, `HERO_METRICS`, `SERVICES`, `CASE_STUDIES`, `PIPELINE_STAGES`, `COMPARISON_ROWS`, `SQUAD_PILLARS`, `SERVICE_OPTIONS` |
| **Navigation** | `src/components/Navbar.tsx` | Brand logo (or clean text/SVG wordmark), primary CTA |
| **Hero Section** | `src/components/HeroSection.tsx` | Backdrop wordmark, script intro, brand stamp, status pill, 3-line headline, lead copy, `HERO_TAGS`, CTA buttons, right-side monolith card & 3 mini chips |
| **Services / Skills** | `src/components/ServicesSection.tsx` | Section index label, pill badge, heading, lead copy |
| **Projects / Work** | `src/components/WorkSection.tsx` | Section index label, heading, `FILTERS` + filter logic, `STUDY_VISUALS` map, modal architecture label & CTA |
| **Process / Loop** | `src/components/SystemsSection.tsx` | Section index label, heading, lead, `STAGE_PREVIEWS`, comparison title & badge |
| **About Section** | `src/components/AboutSection.tsx` | Section index label, heading, story paragraphs, quote + signature |
| **Contact & Footer** | `src/components/ContactSection.tsx` | Heading, email + copy handler, secondary contact card, form labels/placeholders, confirmation code prefix, footer branding |
| **Visual Showcases** | `src/components/StudioVisuals.tsx`, `public/assets/*` | `VISUAL_MAP` images, domains, KPI badges, and custom images/mockups |
| **Splash & Agents** | `src/engine/AgentCanvasOverlay.tsx`, `src/engine/BuilderContext.tsx` | Splash screen logo + `"<BRAND> // INITIALIZING SWARM"` text; optionally update `AGENT_NAMES` and `AGENT_PALETTE` to match your theme |
| **Theme & Colors** | `src/index.css`, `src/engine/*`, `src/components/*` | Accent color tokens (`#D4193C`, `#F42449`, `#8F001A`, `#540012`, `#2B010B`, `#FF6B7A`, `#FFE7EA`) while keeping the pure `#000000` OLED dark canvas and keyframes intact |

---

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **HTML5 Canvas** + **Web Audio API** (zero external animation libraries)
