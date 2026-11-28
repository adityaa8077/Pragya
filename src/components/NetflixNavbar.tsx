'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function NetflixNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-[#141414]/90 backdrop-blur-[16px] border-b border-[rgba(212,175,55,0.2)] shadow-[0_8px_24px_rgba(0,0,0,0.65)] py-3'
          : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 lg:gap-7">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="font-playfair text-xl sm:text-2xl md:text-3xl font-bold gold-gradient cursor-pointer tracking-wider text-left flex items-center gap-2.5 shrink-0"
          >
            <span>PRAGYA</span>
            <span className="text-[11px] sm:text-xs font-inter font-medium tracking-wide text-[#F4A0A0]/95 px-2.5 py-0.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] transition-colors">
              🛡️ Sec @ Google
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-5 xl:gap-6 font-inter text-xs xl:text-sm whitespace-nowrap">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quiet-grind')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Her Craft
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('destination-google')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Google Mission
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('memory-garden')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Starlight Vault
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('story-of-us')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              All 87 Frames
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('open-when')}
              className="text-[#F5F2E8]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Quiet Notes
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('destination-google')}
            className="hidden xl:inline-flex items-center gap-1.5 text-[10px] font-inter uppercase tracking-[0.18em] text-[#F5F2E8]/80 px-3 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] transition-colors cursor-pointer"
          >
            Google Security Bound 🛡️
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('open-when')}
            className="text-[11px] sm:text-xs font-inter uppercase tracking-widest text-[#D4AF37] px-3.5 py-1.5 rounded-full cursor-pointer transition-colors bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] hover:text-[#F5F2E8]"
          >
            Quiet Hints ✨
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
