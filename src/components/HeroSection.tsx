import React from 'react';
import { ArrowRight, Bot, Compass, Globe, Megaphone, Sparkles } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { useBuilder } from '../engine/BuilderContext';

const HERO_TAGS = [
  { icon: Globe, label: 'Digital Marketing Sites' },
  { icon: Megaphone, label: 'Meta Ads Scaling' },
  { icon: Bot, label: 'Autonomous AI Agents' },
];

export const HeroSection: React.FC = () => {
  const { activateSection, toggleTour } = useBuilder();

  const scrollTo = (sectionId: string) => {
    activateSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      data-section-id="hero"
      className="relative min-h-screen w-full overflow-hidden pt-24 pb-24 sm:pt-28 flex items-center bg-black"
    >
      {/* Pure Pitch-Black Stage with Bright Glowing Crimson Corner Flares */}
      <div className="pointer-events-none absolute inset-0 joh-aurora-backdrop" aria-hidden="true" />

      {/* Giant Architectural Outlined PORTFOLIO Backdrop Wordmark — spans edge-to-edge full screen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-14 sm:top-16 z-[1] flex justify-center overflow-hidden px-2"
        aria-hidden="true"
      >
        <BuildLayer
          id="hero-outline-backdrop"
          section="hero"
          order={1}
          kind="outline"
          className="w-full text-center"
        >
          <div className="portfolio-outline-text text-[clamp(5.6rem,18.2vw,20.5rem)] uppercase opacity-85">
            PORTFOLIO
          </div>
        </BuildLayer>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* LEFT 7 COLUMNS */}
          <div className="md:col-span-7 flex flex-col items-start">
            {/* Editorial Script Intro + Clean Glowing Crimson Brand Stamp + Obsidian Telemetry Pill */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col items-start">
                <BuildText
                  id="hero-script-intro"
                  section="hero"
                  order={2}
                  as="span"
                  text="Hello, we're"
                  className="font-script text-2xl sm:text-[26px] leading-none text-white -mb-0.5 pl-0.5"
                />
                <BuildLayer
                  id="hero-brand-stamp"
                  section="hero"
                  order={3}
                  kind="brand"
                  fillTint="rgba(212, 25, 60, 0.92)"
                >
                  <div className="joh-brand-block inline-flex items-center rounded-[5px] px-3.5 py-1">
                    <span className="font-display text-2xl sm:text-[28px] font-extrabold tracking-[0.04em] leading-none text-white">
                      JOH SOLUTIONS.
                    </span>
                  </div>
                </BuildLayer>
              </div>

              <BuildLayer id="hero-pill" section="hero" order={4} kind="box" className="self-end pb-0.5">
                <div className="joh-gloss-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#F42449] joh-live-dot" />
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E4E4E7]">
                    Creative Digital & AI Studio
                  </span>
                </div>
              </BuildLayer>
            </div>

            <div className="mt-6 space-y-0.5">
              <BuildText
                id="hero-h1-line1"
                section="hero"
                order={5}
                as="h1"
                text="Websites that sell."
                className="joh-glaze-heading text-[clamp(2.7rem,5.4vw,5.45rem)] font-bold leading-[1.02] tracking-[-0.035em]"
              />
              <BuildText
                id="hero-h1-line2"
                section="hero"
                order={6}
                as="div"
                text="Ads that scale."
                className="text-[clamp(2.7rem,5.4vw,5.45rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F4F4F5]"
              />
              <BuildText
                id="hero-h1-line3"
                section="hero"
                order={7}
                as="div"
                text="AI that never sleeps."
                className="joh-glaze-accent text-[clamp(2.7rem,5.4vw,5.45rem)] font-bold leading-[1.02] tracking-[-0.035em]"
              />
            </div>

            <div className="mt-6 max-w-2xl">
              <BuildText
                id="hero-lead"
                section="hero"
                order={8}
                as="p"
                text="Team Joh engineers conversion-focused digital marketing websites, scientific Meta Ads campaigns, and 24/7 autonomous AI agents on WhatsApp, Instagram & Web — built as one compounding revenue system."
                className="text-[15px] sm:text-[17px] xl:text-[19px] leading-relaxed text-[#A1A1AA] font-normal"
              />
            </div>

            {/* Individual Pitch-Black Specialty Tag Pills with Glowing Crimson Icons */}
            <div className="mt-5 flex flex-wrap gap-2">
              {HERO_TAGS.map(({ icon: Icon, label }, idx) => (
                <BuildSurface
                  key={label}
                  id={`hero-tag-${idx}`}
                  section="hero"
                  order={9 + idx}
                  layoutClassName="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white"
                  surfaceClassName="joh-gloss-pill backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-[#F42449] drop-shadow-[0_0_8px_rgba(212,25,60,0.9)] shrink-0 transition-opacity duration-200 [[data-surface-done=false]_&]:opacity-0" />
                  <BuildText
                    id={`hero-tag-txt-${idx}`}
                    section="hero"
                    order={12 + idx}
                    as="span"
                    text={label}
                    cloneFromText={idx > 0 ? 'Meta Ads Scaling' : undefined}
                    className="text-xs font-medium text-[#F4F4F5] whitespace-nowrap"
                  />
                </BuildSurface>
              ))}
            </div>

            {/* Primary Bright Glowing Crimson & Secondary Pitch-Black CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <BuildLayer
                id="hero-cta-main"
                section="hero"
                order={15}
                kind="brand"
                fillTint="rgba(212, 25, 60, 0.92)"
              >
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="joh-gloss-cta group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition-all cursor-pointer"
                >
                  <span>Book a Growth Audit</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </BuildLayer>

              <BuildLayer id="hero-cta-tour" section="hero" order={16} kind="box">
                <button
                  type="button"
                  onClick={toggleTour}
                  className="joh-gloss-pill inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all cursor-pointer"
                >
                  <Compass className="h-4 w-4 text-[#F42449]" />
                  <span>Auto-Scroll Tour</span>
                </button>
              </BuildLayer>
            </div>

            {/* Individual Architectural Metric Tiles */}
            <div className="mt-9 w-full max-w-2xl pt-4 grid grid-cols-3 gap-8">
              {HERO_METRICS.map((item, idx) => (
                <BuildSurface
                  key={item.label}
                  id={`hero-metric-${idx}`}
                  section="hero"
                  order={17 + idx}
                  layoutClassName="pt-3.5"
                  surfaceClassName="border-t border-white/14"
                >
                  <BuildText
                    id={`hero-metric-val-${idx}`}
                    section="hero"
                    order={20 + idx}
                    as="div"
                    text={item.value}
                    cloneFromText={idx > 0 ? HERO_METRICS[0].value : undefined}
                    className={`text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight ${
                      item.highlight ? 'joh-glaze-metric' : 'text-white'
                    }`}
                  />
                  <BuildText
                    id={`hero-metric-lbl-${idx}`}
                    section="hero"
                    order={23 + idx}
                    as="div"
                    text={item.label}
                    cloneFromText={idx > 0 ? HERO_METRICS[0].label : undefined}
                    className="mt-1 text-xs sm:text-[13px] text-[#71717A] font-medium"
                  />
                </BuildSurface>
              ))}
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Sleek Obsidian Card with Focused Glowing Crimson Core */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <BuildSurface
              id="hero-logo-monolith"
              section="hero"
              order={4}
              fillTint="rgba(143, 0, 26, 0.85)"
              layoutClassName="group relative aspect-[4/4.5] w-full max-w-[460px] xl:max-w-[560px] overflow-hidden rounded-[26px] p-6 sm:p-7 flex flex-col justify-between"
              surfaceClassName="joh-logo-stage"
              surfaceBackdrop={
                <>
                  {/* Focused deep glowing crimson spotlight behind the centerpiece logo */}
                  <div className="absolute top-[22%] left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(244,36,73,0.68)_0%,rgba(212,25,60,0.42)_38%,transparent_72%)] blur-2xl joh-aurora-orb" />
                  <div
                    className="absolute -bottom-16 -right-12 h-56 w-56 rounded-full bg-[#8F001A]/55 blur-3xl joh-aurora-orb"
                    style={{ animationDelay: '-3.5s' }}
                  />
                  <div
                    className="absolute inset-0 opacity-16"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,25,60,0.08) 1px, transparent 1px)',
                      backgroundSize: '40px 40px',
                    }}
                  />
                </>
              }
            >
              {/* Top Glass Telemetry Row — Crisp single-line badges */}
              <BuildLayer id="hero-monolith-top" section="hero" order={6} kind="box" className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-black/75 px-2.5 py-1 font-mono-tech text-[9.5px] font-medium text-white backdrop-blur-md">
                    <Sparkles className="h-3 w-3 shrink-0 text-[#F42449]" />
                    <span>TEAM JOH STUDIO</span>
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-[#D4193C]/50 bg-black/75 px-2.5 py-1 font-mono-tech text-[9.5px] font-semibold text-[#F42449] backdrop-blur-md">
                    EST. DIGITAL + AI
                  </span>
                </div>
              </BuildLayer>

              {/* Official Joh Solutions Crisp Pure White Logo Centerpiece */}
              <div className="relative z-10 flex flex-col items-center justify-center py-5 px-3">
                <BuildLayer
                  id="hero-monolith-logo"
                  section="hero"
                  order={7}
                  kind="media"
                  className="relative w-full max-w-[300px] xl:max-w-[365px] flex items-center justify-center rounded-2xl p-4"
                >
                  <div
                    className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(244,36,73,0.45)_0%,rgba(212,25,60,0.28)_45%,transparent_75%)] blur-2xl"
                    aria-hidden="true"
                  />
                  <img
                    src="/assets/joh-logo-white.png"
                    alt="Joh Solutions Official Logo"
                    className="relative w-full h-auto object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.92)] drop-shadow-[0_0_24px_rgba(212,25,60,0.55)] transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </BuildLayer>

                {/* Three Sleek Pitch-Black Live System Mini Chips */}
                <div className="mt-6 grid grid-cols-3 gap-2 w-full">
                  {[
                    { k: 'CAPI', v: '9.4/10', warm: false },
                    { k: 'AI BOT', v: '1.8s', warm: true },
                    { k: 'SITE LCP', v: '0.6s', warm: false },
                  ].map((chip, idx) => (
                    <BuildLayer key={chip.k} id={`hero-chip-${idx}`} section="hero" order={10 + idx} kind="box">
                      <div className="rounded-xl border border-white/10 bg-black/82 px-2.5 py-2 text-center backdrop-blur-md">
                        <div className="font-mono-tech text-[9px] tracking-wider text-[#A1A1AA]">
                          {chip.k}
                        </div>
                        <div
                          className={`mt-0.5 text-xs font-bold ${
                            chip.warm ? 'text-[#F42449] drop-shadow-[0_0_10px_rgba(212,25,60,0.85)]' : 'text-white'
                          }`}
                        >
                          {chip.v}
                        </div>
                      </div>
                    </BuildLayer>
                  ))}
                </div>
              </div>

              {/* Bottom Active Growth Engine Status Bar */}
              <BuildLayer id="hero-monolith-status" section="hero" order={14} kind="box" className="relative z-10">
                <div className="flex items-center justify-between rounded-xl border border-[#D4193C]/40 bg-black/85 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#F42449] joh-live-dot" />
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-white whitespace-nowrap">
                      AI GROWTH ENGINE ACTIVE
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] font-bold text-[#F42449]">
                    24/7
                  </span>
                </div>
              </BuildLayer>
            </BuildSurface>
          </div>
        </div>
      </div>
    </section>
  );
};
