import React, { useState } from 'react';
import { ArrowRight, Bot, Check, Cpu, Layers, Target, X } from 'lucide-react';
import { COMPARISON_ROWS, PIPELINE_STAGES } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { SectionIndexBar } from './SectionIndexBar';

const STAGE_ICONS = [Target, Layers, Bot];

const STAGE_PREVIEWS = [
  {
    src: '/assets/project-meta-ads.jpg',
    alt: 'Meta Ads Creative & ROAS Scaling Dashboard',
    mode: 'cover' as const,
  },
  {
    src: '/assets/project-velora-site.jpg',
    alt: 'High-Speed Conversion Website Scrolling Preview',
    mode: 'scroll' as const,
  },
  {
    src: '/assets/project-apex-ai.jpg',
    alt: '24/7 Autonomous AI Sales Concierge Preview',
    mode: 'scroll-bottom' as const,
  },
];

export const SystemsSection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState(0);

  return (
    <section
      id="systems"
      data-section-id="systems"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-black"
    >
      <div className="mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <SectionIndexBar
          id="systems-sec-index"
          section="systems"
          label="// 03.00 SEC_GROWTH_LOOP INDEX [03 / 05]"
        />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <BuildLayer id="systems-pill" section="systems" order={1} kind="box" className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/70 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] shadow-[0_0_20px_rgba(212,25,60,0.4)]">
                03 · The Growth Loop
              </span>
            </BuildLayer>

            <BuildText
              id="systems-heading"
              section="systems"
              order={2}
              as="h2"
              text="How Ads, Web & AI Agents compound together."
              className="joh-glaze-heading text-3xl sm:text-5xl xl:text-[54px] font-bold tracking-[-0.03em] leading-[1.06]"
            />
          </div>

          <div className="max-w-xl">
            <BuildText
              id="systems-lead"
              section="systems"
              order={3}
              as="p"
              text="Select any stage below to inspect how Joh Solutions eliminates drop-offs between paid clicks, website visits, and sales conversations."
              className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
            />
          </div>
        </div>

        {/* Interactive 3-Stage Connected Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 relative">
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx] ?? Cpu;
            const active = selectedStage === idx;
            return (
              <div key={stage.step} className="relative flex items-center h-full">
                <BuildSurface
                  id={`systems-stage-${idx}`}
                  section="systems"
                  order={4 + idx}
                  layoutClassName="w-full h-full rounded-[24px] p-6 sm:p-7"
                  surfaceClassName={
                    active
                      ? 'bg-gradient-to-b from-[#3A000D]/95 via-[#1C0107]/95 to-[#050102] border border-[#D4193C]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_48px_-6px_rgba(212,25,60,0.55)]'
                      : 'joh-panel opacity-92 hover:opacity-100'
                  }
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedStage(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStage(idx);
                      }
                    }}
                    className="w-full h-full text-left cursor-pointer outline-none"
                  >
                    <BuildLayer
                      id={`systems-stage-top-${idx}`}
                      section="systems"
                      order={7 + idx}
                      kind="box"
                      className="mb-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#F42449] drop-shadow-[0_0_10px_rgba(212,25,60,0.75)]">
                          STAGE {stage.step} · {stage.role}
                        </span>
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all ${
                            active
                              ? 'joh-gloss-cta text-white'
                              : 'border-white/12 bg-black text-[#A1A1AA]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    </BuildLayer>

                    {/* Compact Real Visual Preview inside each Growth Loop stage */}
                    <BuildLayer
                      id={`systems-stage-media-${idx}`}
                      section="systems"
                      order={8 + idx}
                      kind="media"
                      className="mb-5"
                    >
                      <div
                        className="relative h-28 w-full overflow-hidden rounded-xl border border-white/10 bg-black"
                        style={
                          {
                            '--viewport-h': '112px',
                            '--scroll-dur': `${13 + idx * 1.5}s`,
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src={STAGE_PREVIEWS[idx]?.src}
                          alt={STAGE_PREVIEWS[idx]?.alt}
                          loading="lazy"
                          className={
                            STAGE_PREVIEWS[idx]?.mode === 'cover'
                              ? 'joh-media-kenburns h-full w-full object-cover object-center'
                              : 'joh-site-scroll block w-full h-auto'
                          }
                          style={
                            STAGE_PREVIEWS[idx]?.mode === 'scroll-bottom'
                              ? { animationDelay: '-6.5s' }
                              : undefined
                          }
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
                          aria-hidden="true"
                        />
                      </div>
                    </BuildLayer>

                    <BuildText
                      id={`systems-stage-title-${idx}`}
                      section="systems"
                      order={10 + idx}
                      as="h3"
                      text={stage.title}
                      cloneFromText={idx > 0 ? PIPELINE_STAGES[0].title : undefined}
                      className="text-lg sm:text-xl font-bold text-white mb-2.5"
                    />

                    <div className="mb-6">
                      <BuildText
                        id={`systems-stage-detail-${idx}`}
                        section="systems"
                        order={13 + idx}
                        as="p"
                        text={stage.detail}
                        className="text-sm leading-relaxed text-[#A1A1AA]"
                      />
                    </div>

                    <BuildLayer id={`systems-stage-tel-${idx}`} section="systems" order={16 + idx} kind="box">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/60 bg-black px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold text-[#FFE7EA] shadow-[0_0_16px_rgba(212,25,60,0.28)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F42449] joh-live-dot" />
                        <span>{stage.telemetry}</span>
                      </div>
                    </BuildLayer>
                  </div>
                </BuildSurface>

                {idx < PIPELINE_STAGES.length - 1 && (
                  <BuildLayer
                    id={`systems-arrow-${idx}`}
                    section="systems"
                    order={19 + idx}
                    kind="box"
                    className="hidden lg:flex absolute -right-4 z-10"
                  >
                    <div
                      className="joh-gloss-cta flex h-8 w-8 items-center justify-center rounded-full text-white"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </BuildLayer>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table — Waits until scrolled into view, then builds row-by-row! */}
        <BuildSurface
          id="systems-compare"
          section="systems"
          order={20}
          layoutClassName="mt-10 rounded-[24px] p-6 sm:p-8"
          surfaceClassName="joh-panel"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/10">
            <div>
              <BuildText
                id="systems-cmp-eyebrow"
                section="systems"
                order={21}
                as="div"
                text="WHY BRANDS SWITCH"
                className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449]"
              />
              <BuildText
                id="systems-cmp-title"
                section="systems"
                order={22}
                as="h3"
                text="Traditional Siloed Agencies vs. Joh Solutions"
                className="text-xl sm:text-2xl font-bold text-white mt-1"
              />
            </div>

            <BuildLayer id="systems-cmp-badge" section="systems" order={23} kind="box">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/65 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold text-[#FFE7EA] shadow-[0_0_18px_rgba(212,25,60,0.4)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F42449] joh-live-dot" />
                SYNCED END-TO-END
              </span>
            </BuildLayer>
          </div>

          <div className="mt-4 divide-y divide-white/10">
            {COMPARISON_ROWS.map((row, rIdx) => (
              <BuildLayer
                key={row.dimension}
                id={`systems-cmp-row-${rIdx}`}
                section="systems"
                order={24 + rIdx}
                kind="box"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 py-4 items-center">
                  <div className="md:col-span-3 text-sm font-semibold text-white">
                    {row.dimension}
                  </div>
                  <div className="md:col-span-4 flex items-center gap-2 text-xs sm:text-sm text-[#71717A]">
                    <X className="h-4 w-4 shrink-0 text-[#52525B]" />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="md:col-span-5 flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8F001A] border border-[#F42449]/70 text-[#FFE7EA] shadow-[0_0_12px_rgba(212,25,60,0.65)]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{row.johSolutions}</span>
                  </div>
                </div>
              </BuildLayer>
            ))}
          </div>
        </BuildSurface>
      </div>
    </section>
  );
};
