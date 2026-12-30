import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import { BuildLayer } from '../engine/BuildLayer';
import { useBuilder } from '../engine/BuilderContext';

export const Navbar: React.FC = () => {
  const { activateSection } = useBuilder();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    activateSection(sectionId);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 lg:px-12 xl:px-16 pointer-events-none">
      <div className="mx-auto w-full max-w-[1840px] flex justify-center">
        <BuildLayer
          id="nav-bar"
          section="hero"
          order={1}
          kind="box"
          className="pointer-events-auto w-full"
        >
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between gap-4 rounded-full border px-5 sm:px-7 py-2.5 transition-all duration-300 backdrop-blur-xl ${
              scrolled
                ? 'border-[#D4193C]/55 bg-[#070204]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_40px_rgba(0,0,0,0.95),0_0_28px_rgba(212,25,60,0.28)]'
                : 'border-white/14 bg-black/84 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_30px_rgba(0,0,0,0.88)]'
            }`}
          >
            {/* Official Joh Solutions Logo in Crisp Pure White */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2.5 group"
            >
              <img
                src="/assets/joh-logo-white.png"
                alt="Joh Solutions"
                className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_0_14px_rgba(255,231,234,0.35)] transition-transform group-hover:scale-105"
              />
            </a>

            {/* Clean Editorial White/Grey Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#540012]/65 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Start a Project Bright Glowing Crimson CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="joh-gloss-cta inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white joh-live-dot" />
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </BuildLayer>
      </div>
    </header>
  );
};
