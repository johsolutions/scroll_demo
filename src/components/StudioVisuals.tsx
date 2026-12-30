import React from 'react';
import { Globe, Sparkles } from 'lucide-react';

export type VisualVariant =
  | 'web-funnel'
  | 'meta-ads'
  | 'ai-agents'
  | 'aura-clinic'
  | 'growth-stack'
  | 'studio-devices';

interface VisualConfig {
  src: string;
  alt: string;
  domain: string;
  badge: string;
  mode: 'scroll' | 'kenburns';
  scrollDuration?: string;
  scrollDelay?: string;
}

const VISUAL_MAP: Record<VisualVariant, VisualConfig> = {
  'web-funnel': {
    src: '/assets/project-velora-site.jpg',
    alt: 'Velora D2C Luxury Storefront Landing Page',
    domain: 'velora.store',
    badge: '4.8x ROAS · 0.65s LCP',
    mode: 'scroll',
    scrollDuration: '14s',
    scrollDelay: '0s',
  },
  'meta-ads': {
    src: '/assets/project-meta-ads.jpg',
    alt: 'Meta Ads Scaling Lab Dashboard and Creative Reels',
    domain: 'ads.johsolutions.com',
    badge: '4.8x ROAS · CAPI 9.4/10',
    mode: 'kenburns',
  },
  'ai-agents': {
    src: '/assets/project-apex-ai.jpg',
    alt: 'Apex Realty Luxury Website and 24/7 WhatsApp AI Concierge',
    domain: 'apexrealty.ai',
    badge: '1.8s AI REPLY · 24/7',
    mode: 'scroll',
    scrollDuration: '15.5s',
    scrollDelay: '-2.5s',
  },
  'aura-clinic': {
    src: '/assets/project-aura-site.jpg',
    alt: 'Aura Aesthetic Clinic Landing Page and Booking Funnel',
    domain: 'auraclinic.co',
    badge: '420+ BOOKINGS / MO',
    mode: 'scroll',
    scrollDuration: '14.5s',
    scrollDelay: '-5s',
  },
  'growth-stack': {
    src: '/assets/project-kinetix-site.jpg',
    alt: 'Kinetix B2B Enterprise Flagship SaaS Website',
    domain: 'kinetix.io',
    badge: '$180K+ PIPELINE / QTR',
    mode: 'scroll',
    scrollDuration: '16s',
    scrollDelay: '-7s',
  },
  'studio-devices': {
    src: '/assets/studio-devices-showcase.jpg',
    alt: 'Joh Solutions Multi-Device Conversion Web and AI Agent Ecosystem',
    domain: 'studio.johsolutions.com',
    badge: 'WEB · ADS · 24/7 AI',
    mode: 'kenburns',
  },
};

/**
 * High-craft interactive browser & studio showcase frames displaying real generated
 * landing page & campaign visuals with smooth 60fps auto-scrolling website previews.
 */
export const StudioVisual: React.FC<{ variant: VisualVariant; compact?: boolean }> = ({
  variant,
  compact = false,
}) => {
  const cfg = VISUAL_MAP[variant] ?? VISUAL_MAP['web-funnel'];
  const viewportHeightClass = compact ? 'joh-vp-compact' : 'joh-vp-large';

  if (cfg.mode === 'scroll') {
    return (
      <div className="relative w-full overflow-hidden rounded-xl border border-white/12 bg-[#050203] shadow-[0_18px_42px_rgba(0,0,0,0.92)] transition-colors duration-300 group-hover:border-[#D4193C]/65">
        {/* Sleek macOS Browser Window Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0A0305] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D4193C]" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/80 px-2.5 py-0.5 font-mono-tech text-[9px] text-[#A1A1AA]">
            <Globe className="h-2.5 w-2.5 text-[#F42449]" />
            <span className="truncate max-w-[130px] sm:max-w-[180px]">{cfg.domain}</span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#D4193C]/50 bg-[#2B010B] px-2 py-0.5 font-mono-tech text-[8px] font-bold uppercase tracking-wider text-[#F42449]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F42449] joh-live-dot" />
            SCROLLING
          </span>
        </div>

        {/* Live Scrolling Full-Page Website Viewport */}
        <div
          className={`relative ${viewportHeightClass} w-full overflow-hidden bg-black`}
          style={
            {
              '--scroll-dur': cfg.scrollDuration ?? '14s',
            } as React.CSSProperties
          }
        >
          <img
            src={cfg.src}
            alt={cfg.alt}
            loading="lazy"
            className="joh-site-scroll block w-full h-auto select-none"
            style={{ animationDelay: cfg.scrollDelay ?? '0s' }}
          />

          {/* Subtle top/bottom cinema vignette */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/55 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
            aria-hidden="true"
          />

          {/* Live animated scrollbar track on right edge */}
          <div
            className="pointer-events-none absolute top-2.5 right-2 bottom-2.5 w-1 rounded-full bg-white/10 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="joh-scroll-thumb w-full h-[26%] rounded-full bg-gradient-to-b from-[#F42449] to-[#D4193C] shadow-[0_0_8px_rgba(212,25,60,0.9)]"
              style={{ animationDelay: cfg.scrollDelay ?? '0s' }}
            />
          </div>

          {/* Floating Bottom KPI Badge & Hover Hint */}
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4193C]/60 bg-black/82 px-2.5 py-1 font-mono-tech text-[9px] font-bold text-white backdrop-blur-md shadow-[0_0_16px_rgba(212,25,60,0.35)]">
              <Sparkles className="h-2.5 w-2.5 text-[#F42449]" />
              <span>{cfg.badge}</span>
            </span>
            <span className="rounded-full border border-white/12 bg-black/75 px-2 py-0.5 font-mono-tech text-[8px] text-[#A1A1AA] opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-md">
              PAUSED ON HOVER
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Landscape Cinematic Showcase Mode ('meta-ads' | 'studio-devices')
  const landscapeHeight = compact ? 'h-[249px] xl:h-[294px]' : 'h-[294px] sm:h-[340px] xl:h-[380px]';
  return (
    <div
      className={`relative ${landscapeHeight} w-full overflow-hidden rounded-xl border border-white/12 bg-black shadow-[0_18px_42px_rgba(0,0,0,0.92)] transition-colors duration-300 group-hover:border-[#D4193C]/65`}
    >
      <img
        src={cfg.src}
        alt={cfg.alt}
        loading="lazy"
        className="joh-media-kenburns h-full w-full object-cover object-center select-none"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4193C]/60 bg-black/84 px-2.5 py-1 font-mono-tech text-[9px] font-bold text-white backdrop-blur-md shadow-[0_0_16px_rgba(212,25,60,0.38)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F42449] joh-live-dot" />
          <span>{cfg.badge}</span>
        </span>
        <span className="rounded-full border border-white/12 bg-black/80 px-2.5 py-0.5 font-mono-tech text-[8.5px] text-[#A1A1AA] backdrop-blur-md">
          {cfg.domain}
        </span>
      </div>
    </div>
  );
};
