import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { useBuilder } from '../engine/BuilderContext';
import { SectionIndexBar } from './SectionIndexBar';
import { StudioVisual, type VisualVariant } from './StudioVisuals';

const FILTERS = ['All Work', 'Meta Ads', 'AI Agents', 'Websites'] as const;

const STUDY_VISUALS: Record<string, VisualVariant> = {
  'velora-d2c': 'web-funnel',
  'apex-realty-ai': 'ai-agents',
  'aura-clinics': 'aura-clinic',
  'kinetix-b2b': 'growth-stack',
};

export const WorkSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All Work');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const { activateSection } = useBuilder();

  const filtered = CASE_STUDIES.filter((cs) => {
    if (activeFilter === 'All Work') return true;
    if (activeFilter === 'Meta Ads')
      return cs.category.includes('META') || cs.stack.some((s) => s.includes('Meta'));
    if (activeFilter === 'AI Agents')
      return cs.category.includes('AI') || cs.stack.some((s) => s.includes('AI'));
    if (activeFilter === 'Websites')
      return (
        cs.category.includes('SITE') ||
        cs.category.includes('FUNNEL') ||
        cs.category.includes('GROWTH')
      );
    return true;
  });

  const scrollToContact = () => {
    setSelectedStudy(null);
    activateSection('contact');
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="work"
      data-section-id="work"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-black"
    >
      <div className="mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <SectionIndexBar
          id="work-sec-index"
          section="work"
          label="// 02.00 SEC_CASE_STUDIES INDEX [02 / 05]"
        />

        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <BuildLayer id="work-pill" section="work" order={1} kind="box" className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/60 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] shadow-[0_0_18px_rgba(212,25,60,0.35)]">
                02 · Selected Case Studies
              </span>
            </BuildLayer>

            <BuildText
              id="work-heading"
              section="work"
              order={2}
              as="h2"
              text="Systems shipped. Revenue measured."
              className="joh-glaze-heading text-3xl sm:text-5xl xl:text-[54px] font-bold tracking-[-0.03em] leading-[1.06]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter, fIdx) => (
              <BuildSurface
                key={filter}
                id={`work-filter-${fIdx}`}
                section="work"
                order={3 + fIdx}
                layoutClassName="rounded-full"
                surfaceClassName={
                  activeFilter === filter
                    ? 'joh-gloss-cta font-bold'
                    : 'joh-gloss-pill text-[#A1A1AA] hover:text-white'
                }
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className="rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer block"
                >
                  <BuildText
                    id={`work-filter-txt-${fIdx}`}
                    section="work"
                    order={7 + fIdx}
                    as="span"
                    text={filter}
                    cloneFromText={fIdx > 0 ? FILTERS[0] : undefined}
                    className="text-xs font-semibold whitespace-nowrap"
                  />
                </button>
              </BuildSurface>
            ))}
          </div>
        </div>

        {/* Visual Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((study, idx) => (
            <BuildSurface
              key={study.id}
              id={`work-card-${study.id}`}
              section="work"
              order={4 + idx * 10}
              layoutClassName="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-5 sm:p-6"
              surfaceClassName="joh-panel"
            >
              <div>
                <BuildLayer
                  id={`work-visual-${study.id}`}
                  section="work"
                  order={5 + idx * 10}
                  kind="media"
                  className="mb-5 relative cursor-pointer"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedStudy(study)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStudy(study);
                      }
                    }}
                    aria-label={`Inspect ${study.title}`}
                  >
                    <StudioVisual variant={STUDY_VISUALS[study.id] ?? 'web-funnel'} />
                  </div>
                </BuildLayer>

                <BuildLayer
                  id={`work-meta-${study.id}`}
                  section="work"
                  order={6 + idx * 10}
                  kind="box"
                  className="mb-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#F42449] drop-shadow-[0_0_10px_rgba(212,25,60,0.7)]">
                      {study.num} · {study.category}
                    </span>
                    <span className="text-xs font-medium text-[#71717A]">{study.client}</span>
                  </div>
                </BuildLayer>

                <BuildText
                  id={`work-title-${study.id}`}
                  section="work"
                  order={7 + idx * 10}
                  as="h3"
                  text={study.title}
                  cloneFromText={idx > 0 ? CASE_STUDIES[0].title : undefined}
                  className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FFE7EA] transition-colors"
                />

                <div className="mt-2.5">
                  <BuildText
                    id={`work-summary-${study.id}`}
                    section="work"
                    order={8 + idx * 10}
                    as="p"
                    text={study.summary}
                    className="text-sm leading-relaxed text-[#A1A1AA]"
                  />
                </div>
              </div>

              {/* KPI Ribbon & Inspect Action */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  <BuildLayer id={`work-kpi-main-${study.id}`} section="work" order={9 + idx * 10} kind="box">
                    <div className="h-full rounded-xl border border-[#D4193C]/60 bg-gradient-to-b from-[#540012] to-[#2B010B] p-3 shadow-[0_0_24px_rgba(212,25,60,0.32)]">
                      <div className="joh-glaze-metric text-lg sm:text-xl font-bold leading-none">
                        {study.impactPrimary}
                      </div>
                      <div className="mt-1 font-mono-tech text-[9px] text-[#E4E4E7]">
                        {study.impactLabel}
                      </div>
                    </div>
                  </BuildLayer>

                  {study.secondaryMetrics.map((m, mIdx) => (
                    <BuildLayer
                      key={m.label}
                      id={`work-kpi-${study.id}-${mIdx}`}
                      section="work"
                      order={10 + idx * 10 + mIdx}
                      kind="box"
                    >
                      <div className="h-full rounded-xl border border-white/10 bg-black p-3">
                        <div className="text-lg sm:text-xl font-bold text-white leading-none">
                          {m.value}
                        </div>
                        <div className="mt-1 font-mono-tech text-[9px] text-[#71717A]">
                          {m.label}
                        </div>
                      </div>
                    </BuildLayer>
                  ))}
                </div>

                <BuildLayer id={`work-footer-${study.id}`} section="work" order={12 + idx * 10} kind="box">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {study.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-black px-2.5 py-0.5 font-mono-tech text-[10px] text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedStudy(study)}
                      className="joh-gloss-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      <span>Case Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F42449]" />
                    </button>
                  </div>
                </BuildLayer>
              </div>
            </BuildSurface>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Quick-Inspect Modal */}
      {selectedStudy && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          onClick={() => setSelectedStudy(null)}
        >
          <div
            className="joh-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[26px] p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.98),0_0_54px_rgba(212,25,60,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStudy(null)}
              aria-label="Close case study details"
              className="joh-gloss-pill absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full text-[#A1A1AA] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] mb-2">
              {selectedStudy.num} · {selectedStudy.category} · {selectedStudy.client}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white pr-10">
              {selectedStudy.title}
            </h3>

            {/* Interactive Scrollable Full-Page Landing Page Preview inside Modal */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/12 bg-black">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0A0305] px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#D4193C]" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </div>
                <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                  INTERACTIVE PREVIEW · SCROLL TO EXPLORE FULL PAGE
                </span>
              </div>
              <div className="h-56 sm:h-64 overflow-y-auto bg-black">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                  className="block w-full h-auto"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-black p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A] mb-1.5">
                  The Challenge
                </div>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{selectedStudy.challenge}</p>
              </div>
              <div className="rounded-xl border border-[#D4193C]/60 bg-gradient-to-b from-[#3A000D] to-[#1C0107] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F42449] mb-1.5">
                  Joh Solutions Architecture
                </div>
                <p className="text-sm leading-relaxed text-white">
                  {selectedStudy.architecture}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div>
                <div className="joh-glaze-metric text-2xl font-bold">
                  {selectedStudy.impactPrimary}
                </div>
                <div className="text-xs text-[#A1A1AA]">{selectedStudy.impactLabel}</div>
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                className="joh-gloss-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold cursor-pointer"
              >
                <span>Build Similar System</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
