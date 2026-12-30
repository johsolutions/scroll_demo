import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageSquare, Send, Sparkles } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data/portfolioData';
import { BuildLayer, BuildSurface, BuildText } from '../engine/BuildLayer';
import { SectionIndexBar } from './SectionIndexBar';

export const ContactSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[3]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [goal, setGoal] = useState('');
  const [dispatchId, setDispatchId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('hello@johsolutions.com').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const code = `JOH-${Math.floor(1000 + Math.random() * 9000)}`;
    setDispatchId(code);
  };

  return (
    <section
      id="contact"
      data-section-id="contact"
      className="relative pt-28 pb-32 sm:pt-36 border-t border-white/10 bg-black"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(ellipse_55%_48%_at_50%_100%,rgba(212,25,60,0.34)_0%,rgba(143,0,26,0.18)_44%,transparent_74%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1840px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <SectionIndexBar
          id="contact-sec-index"
          section="contact"
          label="// 05.00 SEC_DISPATCH INDEX [05 / 05]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Dispatch Pitch */}
          <div className="lg:col-span-5">
            <BuildLayer id="contact-pill" section="contact" order={1} kind="box" className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4193C]/70 bg-[#2B010B] px-3.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] shadow-[0_0_20px_rgba(212,25,60,0.4)]">
                05 · Start a Project
              </span>
            </BuildLayer>

            <BuildText
              id="contact-heading"
              section="contact"
              order={2}
              as="h2"
              text="Ready to scale with Joh Solutions?"
              className="joh-glaze-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]"
            />

            <div className="mt-5">
              <BuildText
                id="contact-lead"
                section="contact"
                order={3}
                as="p"
                text="Whether you need a conversion-first digital marketing website, high-ROAS Meta Ads scaling, or 24/7 AI Agents for WhatsApp & Instagram — share your brief and Team Joh will map out your growth blueprint."
                className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
              />
            </div>

            <div className="mt-8 space-y-3.5">
              <BuildLayer id="contact-card-email" section="contact" order={5} kind="box">
                <div className="joh-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4193C]/70 bg-[#2B010B] text-[#F42449] shadow-[0_0_18px_rgba(212,25,60,0.42)]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                        DIRECT EMAIL
                      </div>
                      <a
                        href="mailto:hello@johsolutions.com"
                        className="block truncate text-sm font-semibold text-white hover:text-[#F42449] transition-colors"
                      >
                        hello@johsolutions.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="joh-gloss-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[10px] font-semibold text-white transition-all cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#F42449]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#F42449]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </BuildLayer>

              <BuildLayer id="contact-card-whatsapp" section="contact" order={6} kind="box">
                <div className="joh-panel rounded-2xl p-4 flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4193C]/70 bg-[#2B010B] text-[#F42449] shadow-[0_0_18px_rgba(212,25,60,0.42)]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                      WHATSAPP AI & STRATEGY CALLS
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Instant AI Intake · Human Strategy Call within 12h
                    </div>
                  </div>
                </div>
              </BuildLayer>
            </div>
          </div>

          {/* Right Interactive Project Form — Every field & button drafts live on scroll! */}
          <div className="lg:col-span-7">
            <BuildSurface
              id="contact-form-box"
              section="contact"
              order={4}
              layoutClassName="rounded-[26px] p-6 sm:p-8"
              surfaceClassName="joh-panel"
            >
              {dispatchId ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl joh-gloss-cta text-white">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#F42449]">
                    BRIEF CONFIRMED · {dispatchId}
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Logged With Team Joh Solutions
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#A1A1AA]">
                    Thank you, <span className="text-white font-semibold">{name}</span>. Your{' '}
                    <span className="text-[#F42449] font-semibold">{selectedService}</span> brief is in. Our
                    growth team will connect via{' '}
                    <span className="text-white font-semibold">{contact}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDispatchId(null);
                      setName('');
                      setContact('');
                      setGoal('');
                    }}
                    className="joh-gloss-pill mt-2 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <BuildText
                      id="contact-field-services-lbl"
                      section="contact"
                      order={7}
                      as="div"
                      text="WHAT ARE WE BUILDING TOGETHER?"
                      className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#F42449] mb-2.5"
                    />
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option, optIdx) => (
                        <BuildSurface
                          key={option}
                          id={`contact-opt-${optIdx}`}
                          section="contact"
                          order={12 + optIdx}
                          layoutClassName="rounded-full"
                          surfaceClassName={
                            selectedService === option
                              ? 'joh-gloss-cta font-bold'
                              : 'joh-gloss-pill text-[#A1A1AA] hover:text-white'
                          }
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedService(option)}
                            className="rounded-full px-4 py-2 text-xs font-semibold cursor-pointer block"
                          >
                            <BuildText
                              id={`contact-opt-txt-${optIdx}`}
                              section="contact"
                              order={16 + optIdx}
                              as="span"
                              text={option}
                              cloneFromText={optIdx > 1 ? SERVICE_OPTIONS[1] : undefined}
                              className="text-xs font-semibold whitespace-nowrap"
                            />
                          </button>
                        </BuildSurface>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <BuildLayer id="contact-field-name" section="contact" order={8} kind="box">
                      <div>
                        <label
                          htmlFor="joh-name"
                          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="joh-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Abraham"
                          className="w-full rounded-xl border border-white/14 bg-black px-4 py-3 text-sm text-white placeholder-[#52525B] outline-none transition-all focus:border-[#F42449] focus:shadow-[0_0_22px_rgba(212,25,60,0.45)]"
                        />
                      </div>
                    </BuildLayer>

                    <BuildLayer id="contact-field-contact" section="contact" order={9} kind="box">
                      <div>
                        <label
                          htmlFor="joh-contact"
                          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                        >
                          Email or WhatsApp Number
                        </label>
                        <input
                          id="joh-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="you@brand.com / +91 ..."
                          className="w-full rounded-xl border border-white/14 bg-black px-4 py-3 text-sm text-white placeholder-[#52525B] outline-none transition-all focus:border-[#F42449] focus:shadow-[0_0_22px_rgba(212,25,60,0.45)]"
                        />
                      </div>
                    </BuildLayer>
                  </div>

                  <BuildLayer id="contact-field-goal" section="contact" order={10} kind="box">
                    <div>
                      <label
                        htmlFor="joh-goal"
                        className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                      >
                        Tell us about your project & growth targets
                      </label>
                      <textarea
                        id="joh-goal"
                        rows={4}
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="Share your website goals, monthly Meta Ads budget, or WhatsApp / Instagram AI agent requirements..."
                        className="w-full resize-none rounded-xl border border-white/14 bg-black px-4 py-3 text-sm text-white placeholder-[#52525B] outline-none transition-all focus:border-[#F42449] focus:shadow-[0_0_22px_rgba(212,25,60,0.45)]"
                      />
                    </div>
                  </BuildLayer>

                  <BuildLayer
                    id="contact-submit-btn"
                    section="contact"
                    order={11}
                    kind="brand"
                    fillTint="rgba(212, 25, 60, 0.9)"
                  >
                    <button
                      type="submit"
                      className="joh-gloss-cta w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Project Brief to Team Joh</span>
                    </button>
                  </BuildLayer>
                </form>
              )}
            </BuildSurface>
          </div>
        </div>

        {/* Footer — Builds cleanly when scrolled to bottom! */}
        <footer className="mt-24 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 pb-6">
          <BuildLayer id="footer-logo" section="contact" order={12} kind="media">
            <img
              src="/assets/joh-logo-white.png"
              alt="Joh Solutions"
              className="h-7 w-auto object-contain"
            />
          </BuildLayer>

          <BuildLayer id="footer-tagline" section="contact" order={13} kind="box">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium uppercase tracking-[0.18em] text-[#71717A]">
              <Sparkles className="h-3 w-3 text-[#F42449]" />
              <span>DIGITAL MARKETING SITES · META ADS · AI AGENTS</span>
            </div>
          </BuildLayer>

          <BuildLayer id="footer-copy" section="contact" order={14} kind="box">
            <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#71717A]">
              © {new Date().getFullYear()} JOH SOLUTIONS (TEAM JOH)
            </div>
          </BuildLayer>
        </footer>
      </div>
    </section>
  );
};
