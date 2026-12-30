import React from 'react';
import { SQUAD_PILLARS } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { SectionIndexBar } from './SectionIndexBar';
import { StudioVisual } from './StudioVisuals';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      data-section-id="about"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-black"
    >
      <div className="mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <SectionIndexBar
          id="about-sec-index"
          section="about"
          label="// 04.00 SEC_TEAM_JOH INDEX [04 / 05]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Studio Identity & Story */}
          <div className="lg:col-span-6 space-y-6">
            <BuildLayer id="about-pill" section="about" order={1} kind="box" className="inline-block">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/70 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] shadow-[0_0_20px_rgba(212,25,60,0.4)]">
                04 · About Team Joh
              </span>
            </BuildLayer>

            <BuildText
              id="about-heading"
              section="about"
              order={2}
              as="h2"
              text="Built by marketers who code, and engineers who sell."
              className="joh-glaze-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]"
            />

            <BuildText
              id="about-p1"
              section="about"
              order={3}
              as="p"
              text="Joh Solutions (Team Joh) was created to solve a simple frustration: brands pay agencies for pretty websites that don't convert, run Meta Ads with broken tracking, and lose half their leads because nobody replies fast enough."
              className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
            />

            <BuildText
              id="about-p2"
              section="about"
              order={4}
              as="p"
              text="Our multidisciplinary team unites creative web engineering, scientific Meta media buying, and autonomous AI agent orchestration under one roof — so every campaign compounds your bottom line."
              className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
            />

            <BuildSurface
              id="about-manifesto"
              section="about"
              order={5}
              layoutClassName="rounded-2xl p-6"
              surfaceClassName="border-l-2 border-[#D4193C] border-y border-r border-y-white/10 border-r-white/10 bg-gradient-to-r from-[#2B010B]/95 via-[#0B0205] to-[#060204] shadow-[inset_0_1px_0_rgba(255,107,122,0.28),0_0_32px_-10px_rgba(212,25,60,0.4)]"
            >
              <BuildText
                id="about-quote"
                section="about"
                order={6}
                as="p"
                text="“Great design gets attention. Great Meta Ads bring buyers. Great AI Agents never let a single qualified lead slip away.”"
                className="text-base sm:text-lg font-medium leading-relaxed text-white"
              />
              <BuildLayer id="about-quote-sig" section="about" order={7} kind="box" className="mt-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/joh-logo-white.png"
                    alt="Joh Solutions"
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449]">
                    — TEAM JOH SOLUTIONS
                  </span>
                </div>
              </BuildLayer>
            </BuildSurface>
          </div>

          {/* Right Studio Device Showcase + 3 Core Squad Divisions */}
          <div className="lg:col-span-6 flex flex-col gap-4 lg:pt-2">
            <BuildLayer
              id="about-studio-visual"
              section="about"
              order={5}
              kind="media"
              className="group"
            >
              <StudioVisual variant="studio-devices" />
            </BuildLayer>

            {SQUAD_PILLARS.map((pillar, idx) => (
              <BuildSurface
                key={pillar.role}
                id={`about-squad-${idx}`}
                section="about"
                order={6 + idx * 4}
                layoutClassName="group rounded-[22px] p-6"
                surfaceClassName="joh-panel"
              >
                <BuildLayer
                  id={`about-squad-meta-${idx}`}
                  section="about"
                  order={7 + idx * 4}
                  kind="box"
                  className="mb-2.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449]">
                      {pillar.role}
                    </span>
                    <span className="rounded-full border border-[#F42449]/60 bg-gradient-to-b from-[#8F001A] to-[#540012] px-3 py-0.5 font-mono-tech text-[10px] font-bold text-[#FFE7EA] shadow-[inset_0_1px_0_rgba(255,231,234,0.45),0_0_16px_rgba(212,25,60,0.45)]">
                      {pillar.metric}
                    </span>
                  </div>
                </BuildLayer>

                <BuildText
                  id={`about-squad-title-${idx}`}
                  section="about"
                  order={8 + idx * 4}
                  as="h3"
                  text={pillar.title}
                  cloneFromText={idx > 0 ? SQUAD_PILLARS[0].title : undefined}
                  className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FFE7EA] transition-colors mb-1.5"
                />

                <BuildText
                  id={`about-squad-focus-${idx}`}
                  section="about"
                  order={9 + idx * 4}
                  as="p"
                  text={pillar.focus}
                  className="text-sm leading-relaxed text-[#A1A1AA]"
                />
              </BuildSurface>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
