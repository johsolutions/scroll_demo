# Build Your Own Live AI-Built Portfolio (1-Prompt Guide)

Use **either prompt below** in any AI coding tool (**Antigravity, Cursor, Claude Code, Windsurf, Codex, Copilot**, etc.) to turn **`https://github.com/johsolutions/scroll_demo.git`** into your own fully personalized, scroll-animated portfolio in minutes.

---

## Option 1: Zero-Typing Interactive Prompt (Just Copy & Paste!)

> Best if you don't want to fill anything out upfront — just paste this exact prompt, and the AI will ask you 5 quick questions and build your portfolio automatically.

```text
Clone https://github.com/johsolutions/scroll_demo.git and turn this autonomous live-building scroll portfolio into MY personal/brand portfolio.

Before writing any code, ask me these 5 short questions (I can also reply by just pasting my resume, LinkedIn, or bio):
1. My Name / Brand Name & Role (e.g., Full-Stack Developer, Video Editor, Design Studio, Founder)
2. Whether this is a solo personal portfolio ("I / my") or an agency/team portfolio ("we / our")
3. My preferred accent color on the pitch-black canvas (e.g., Crimson Red, Electric Cyan, Emerald Green, Royal Gold, Violet — or keep the default Glowing Crimson)
4. My top 3 services/skills and 2–4 featured projects (or ask me to let you craft strong showcase entries for my niche)
5. My contact email, social/WhatsApp/booking links, and whether I have a logo/photo file to use

Once I answer, execute everything automatically:
1. Clone https://github.com/johsolutions/scroll_demo.git into a clean project folder and run `npm install`.
2. STRICTLY PRESERVE the entire 18→28 autonomous AI-agent scroll-building engine (`src/engine/BuilderContext.tsx`, `src/engine/BuildLayer.tsx`, `src/engine/AgentCanvasOverlay.tsx`, `src/engine/ControlPill.tsx`, `src/engine/soundEngine.ts`), all 60fps canvas Figma wireframe animations, live typing, Auto-Scroll Tour, and every `BuildLayer` / `BuildSurface` / `BuildText` wrapper with unique `id`, `section`, and `order` props.
3. Replace 100% of the branding, copy, metrics, services, projects, workflow stages, comparison table, about story, quote, contact form, email copy handler, footer, HTML `<title>` & meta description, and the splash-screen emblem/text (`src/engine/AgentCanvasOverlay.tsx`) with MY details.
4. If I did not provide a logo image, replace all `/assets/joh-logo-white.png` `<img>` tags with a crisp, modern custom SVG or typographic wordmark of my brand/name. Update `src/components/StudioVisuals.tsx` and project showcase visuals so they fit my niche with zero leftover "Joh Solutions" references anywhere (verify via a codebase search).
5. If I chose a custom accent color, update the accent palette cleanly across `src/index.css`, `public/favicon.svg`, `src/components/*`, and `src/engine/*` (including `AGENT_PALETTE`, wireframe strokes, badges, and glows) while keeping the `#000000` OLED pitch-black canvas and smooth animations intact.
6. Run `npm run build` to confirm zero TypeScript/build errors, then start `npm run dev` so I can preview my live portfolio immediately.
```

---

## Option 2: 1-Shot Direct Prompt (Fill 6 Lines OR Paste Your Resume)

> Best if you want your portfolio built in a single message without back-and-forth questions. Just edit the `MY DETAILS` section at the bottom (or delete it and paste your Resume / LinkedIn profile) and send!

```text
Clone https://github.com/johsolutions/scroll_demo.git and customize it into MY live AI-built scroll portfolio using the details below.

### ENGINEERING RULES (MUST FOLLOW)
1. Clone `https://github.com/johsolutions/scroll_demo.git` and install dependencies (`npm install`).
2. Keep the entire autonomous 18→28 AI-agent scroll-building engine (`src/engine/*`) intact — do NOT break the canvas Figma drafting boxes, live typing carets, media paint sweeps, Auto-Scroll Tour, sound engine, or `BuildLayer` / `BuildSurface` / `BuildText` wrappers (keep unique `id`, `section`, and `order` props).
3. Update ALL user-facing content to match MY details across:
   - `index.html` & `public/favicon.svg`
   - `src/data/portfolioData.ts`
   - `src/components/Navbar.tsx`, `HeroSection.tsx`, `ServicesSection.tsx`, `WorkSection.tsx`, `SystemsSection.tsx`, `AboutSection.tsx`, `ContactSection.tsx`, `StudioVisuals.tsx`
   - `src/engine/AgentCanvasOverlay.tsx` (update splash screen logo/emblem and `"<MY BRAND> // INITIALIZING SWARM"` text) and `AGENT_NAMES` in `src/engine/BuilderContext.tsx`
4. Brand & Visual Hygiene:
   - If I didn't provide a logo image file, replace every `/assets/joh-logo-white.png` with a sleek custom SVG monogram or crisp typographic brand wordmark for me.
   - Update `src/components/StudioVisuals.tsx` domains, KPI badges, and visuals (generate or create clean niche-matched project previews if needed).
   - Search the entire project at the end to ensure ZERO leftover "Joh Solutions", "Team Joh", or `hello@johsolutions.com` text remains visible anywhere.
5. Theme Color:
   - Keep the pure `#000000` OLED pitch-black background. If I specified a different accent color below, smoothly re-theme all crimson accent hex tokens (`#D4193C`, `#F42449`, `#8F001A`, `#540012`, `#2B010B`, `#FF6B7A`, `#FFE7EA`) across `src/index.css`, `src/components/*`, `src/engine/*`, and `public/favicon.svg`.
6. Run `npm run build` to verify zero TypeScript or Vite errors, then run `npm run dev` and share the local preview URL.

### MY DETAILS (Fill these in — OR delete this list and paste your Resume / LinkedIn bio!)
- Name / Brand Name: [e.g., Arjun Nair / PixelForge Studio]
- Mode: [Personal ("I / my") OR Agency ("we / our")]
- Role / Headline Niche: [e.g., Full-Stack Developer & AI Engineer]
- Accent Color: [e.g., Keep Glowing Crimson OR Electric Blue / Emerald Green / Gold / Purple]
- Top 3 Skills / Services: [e.g., Web Apps, UI/UX Design, AI Automation]
- Featured Projects (2–4): [Project names + 1-line result each, or write "Generate strong realistic projects for my niche"]
- About Me (2 lines): [Short bio / story]
- Contact & Links: [Email, WhatsApp/Phone, LinkedIn/GitHub/Instagram]
- Logo / Photo (optional): [Path or "Create a clean minimal monogram/wordmark for me"]
```
