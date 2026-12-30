import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { SectionIndexBar } from './SectionIndexBar';
import { StudioVisual, type VisualVariant } from './StudioVisuals';

const SERVICE_VISUALS: VisualVariant[] = ['web-funnel', 'meta-ads', 'ai-agents'];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      data-section-id="services"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-black"
    >
      <div className="relative mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <SectionIndexBar
          id="services-sec-index"
          section="services"
          label="// 01.00 SEC_CAPABILITIES INDEX [01 / 05]"
        />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <BuildLayer id="services-pill" section="services" order={1} kind="box" className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/60 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] shadow-[0_0_18px_rgba(212,25,60,0.35)]">
                01 · Core Capabilities
              </span>
            </BuildLayer>

            <BuildText
              id="services-heading"
              section="services"
              order={2}
              as="h2"
              text="Three connected engines built to multiply revenue."
              className="joh-glaze-heading text-3xl sm:text-5xl xl:text-[54px] font-bold tracking-[-0.03em] leading-[1.06]"
            />
          </div>

          <div className="max-w-xl">
            <BuildText
              id="services-lead"
              section="services"
              order={3}
              as="p"
              text="Instead of hiring separate freelancers who never talk to each other, Joh Solutions delivers your website, Meta Ads, and AI sales agents as one unified growth system."
              className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
            />
          </div>
        </div>

        {/* 3 Visual Capability Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <BuildSurface
              key={service.id}
              id={`service-card-${idx}`}
              section="services"
              order={4 + idx}
              layoutClassName="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-5 sm:p-6"
              surfaceClassName="joh-panel"
            >
              <div>
                <BuildLayer
                  id={`service-visual-${idx}`}
                  section="services"
                  order={7 + idx}
                  kind="media"
                  className="mb-6"
                >
                  <StudioVisual variant={SERVICE_VISUALS[idx] ?? 'web-funnel'} compact />
                </BuildLayer>

                <BuildLayer id={`service-meta-${idx}`} section="services" order={10 + idx} kind="box" className="mb-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#F42449] drop-shadow-[0_0_10px_rgba(212,25,60,0.7)]">
                      {service.num} · {service.tag}
                    </span>
                    <span className="rounded-full border border-[#D4193C]/60 bg-gradient-to-b from-[#8F001A] to-[#540012] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-white shadow-[0_0_16px_rgba(212,25,60,0.42)]">
                      {service.metricValue} {service.metricLabel}
                    </span>
                  </div>
                </BuildLayer>

                <BuildText
                  id={`service-title-${idx}`}
                  section="services"
                  order={13 + idx}
                  as="h3"
                  text={service.title}
                  cloneFromText={idx > 0 ? SERVICES[0].title : undefined}
                  className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FFE7EA] transition-colors"
                />

                <div className="mt-2.5">
                  <BuildText
                    id={`service-desc-${idx}`}
                    section="services"
                    order={16 + idx}
                    as="p"
                    text={service.description}
                    cloneFromText={idx > 0 ? SERVICES[0].description : undefined}
                    className="text-sm leading-relaxed text-[#A1A1AA]"
                  />
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {service.deliverables.map((item, dIdx) => (
                    <BuildLayer
                      key={item}
                      id={`service-deliv-${idx}-${dIdx}`}
                      section="services"
                      order={19 + idx * 4 + dIdx}
                      kind="box"
                    >
                      <li className="flex items-start gap-2 text-xs sm:text-[13px] text-[#E4E4E7]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F42449] drop-shadow-[0_0_8px_rgba(212,25,60,0.8)]" />
                        <span>{item}</span>
                      </li>
                    </BuildLayer>
                  ))}
                </ul>
              </div>

              <BuildLayer
                id={`service-stack-${idx}`}
                section="services"
                order={32 + idx}
                kind="box"
                className="mt-6 pt-4 border-t border-white/10"
              >
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 bg-black px-2.5 py-0.5 font-mono-tech text-[10px] text-[#A1A1AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </BuildLayer>
            </BuildSurface>
          ))}
        </div>
      </div>
    </section>
  );
};
