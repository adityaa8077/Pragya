'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

const SPARKLE_PARTICLES = [
  { id: 1, top: '12%', left: '10%', size: 6, duration: 3.4, delay: 0.0, tone: 'gold' },
  { id: 2, top: '18%', left: '84%', size: 8, duration: 4.2, delay: 0.6, tone: 'rose' },
  { id: 3, top: '28%', left: '22%', size: 5, duration: 3.8, delay: 1.1, tone: 'ivory' },
  { id: 4, top: '24%', left: '72%', size: 7, duration: 4.6, delay: 0.3, tone: 'gold' },
  { id: 5, top: '44%', left: '8%', size: 7, duration: 3.9, delay: 1.5, tone: 'blush' },
  { id: 6, top: '42%', left: '90%', size: 5, duration: 3.2, delay: 0.9, tone: 'gold' },
  { id: 7, top: '58%', left: '16%', size: 6, duration: 4.5, delay: 1.9, tone: 'rose' },
  { id: 8, top: '62%', left: '82%', size: 8, duration: 3.7, delay: 0.4, tone: 'gold' },
  { id: 9, top: '74%', left: '28%', size: 5, duration: 4.1, delay: 1.3, tone: 'ivory' },
  { id: 10, top: '78%', left: '70%', size: 6, duration: 3.5, delay: 2.1, tone: 'blush' },
  { id: 11, top: '14%', left: '52%', size: 5, duration: 4.3, delay: 0.8, tone: 'gold' },
  { id: 12, top: '86%', left: '48%', size: 7, duration: 3.6, delay: 1.7, tone: 'rose' },
] as const;

export default function HeroSection() {
  const [currentLine, setCurrentLine] = useState(0);
  const [heroRef, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], [0, 140]);
  const yPortrait = useTransform(scrollY, [0, 800], [0, -28]);

  const lines = [
    'Sharp enough to outthink every threat vector in the cloud...',
    'Warm enough to turn every quiet room effortlessly bright.',
  ];

  useEffect(() => {
    if (currentLine < lines.length - 1) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [currentLine, lines.length]);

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
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[94vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 bg-[#141414]"
    >
      {/* Parallax Background Hero Photo (best-1.jpeg) */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 z-0 h-[120%] w-full overflow-hidden pointer-events-none"
      >
        <Image
          src="/images/pragya/best-1.jpeg"
          alt="Pragya — Ambient Backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover blur-md opacity-30 scale-110 brightness-[0.65]"
        />

        {/* Nocturne & Amber Soft Atmospheric Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/85 via-[#141414]/55 to-[#141414]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(183, 110, 121, 0.08) 38%, rgba(20, 20, 20, 0.85) 75%)',
          }}
        />
      </motion.div>

      {/* 12 Floating Sparkle Particles with CSS Keyframes */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
        {SPARKLE_PARTICLES.map((p) => {
          const colorClass =
            p.tone === 'gold'
              ? 'bg-[#D4AF37] shadow-[0_0_14px_rgba(212,175,55,0.9)]'
              : p.tone === 'rose'
              ? 'bg-[#B76E79] shadow-[0_0_14px_rgba(183,110,121,0.85)]'
              : p.tone === 'blush'
              ? 'bg-[#F4A0A0] shadow-[0_0_12px_rgba(244,160,160,0.8)]'
              : 'bg-[#F5F2E8] shadow-[0_0_12px_rgba(245,242,232,0.8)]';

          return (
            <div
              key={p.id}
              className={`absolute rounded-full ${colorClass}`}
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animation: `sparkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
              }}
            />
          );
        })}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full flex flex-col items-center">
        {/* Opening poetic lines */}
        <div className="mb-6 sm:mb-8 min-h-[56px] sm:min-h-[72px]">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: inView && currentLine >= index ? 0.92 : 0,
                y: inView && currentLine >= index ? 0 : 16,
              }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="font-cormorant text-lg sm:text-2xl md:text-3xl text-[#F5F2E8]/90 mb-1.5 italic"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Glowing Circular Portrait Frame with Dual Pulse Rings */}
        <motion.div
          style={{ y: yPortrait }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.25, duration: 1.1, ease: 'easeOut' }}
          className="relative mb-8 sm:mb-10 flex items-center justify-center group"
        >
          {/* Ambient Candlelight & Rose-Blush Halo */}
          <div
            className="absolute -inset-6 rounded-full blur-2xl opacity-70 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(183,110,121,0.16) 55%, transparent 75%)',
            }}
          />

          {/* Outer Animated Gold Pulse Ring */}
          <motion.div
            animate={{
              scale: [1, 1.09, 1],
              opacity: [0.45, 0.9, 0.45],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -inset-3 rounded-full border-2 border-[#D4AF37]/50 pointer-events-none"
          />

          {/* Secondary Animated Rose-Gold Pulse Ring */}
          <motion.div
            animate={{
              scale: [1.04, 1.16, 1.04],
              opacity: [0.25, 0.6, 0.25],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6,
            }}
            className="absolute -inset-6 rounded-full border border-[#B76E79]/40 pointer-events-none"
          />

          {/* Circular Glass Portrait Container (best-1.jpeg) */}
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full p-2 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] candlelight-glow border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] transition-all duration-500">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141414]">
              <Image
                src="/images/pragya/best-1.jpeg"
                alt=""
                fill
                priority
                aria-hidden="true"
                sizes="(max-width: 768px) 220px, 288px"
                className="object-cover blur-md opacity-30 scale-110"
              />
              <Image
                src="/images/pragya/best-1.jpeg"
                alt="Pragya — Future Cybersecurity Expert @ Google"
                fill
                priority
                sizes="(max-width: 768px) 220px, 288px"
                className="object-contain relative z-10 brightness-[0.98] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>

        {/* Massive Gold Gradient Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 1, ease: 'easeOut' }}
          className="font-playfair text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-3 sm:mb-4 leading-tight tracking-tight"
        >
          <span className="inline-block bg-gradient-to-r from-[#D4AF37] via-[#F6E299] to-[#B76E79] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(212,175,55,0.28)]">
            Pragya ✦
          </span>
        </motion.h1>

        {/* Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, duration: 0.9 }}
          className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] candlelight-glow mb-5 sm:mb-7 transition-colors"
        >
          <span className="font-playfair text-sm sm:text-lg md:text-xl text-[#D4AF37] tracking-[0.14em] uppercase">
            Future Cybersecurity Expert @ Google 🛡️
          </span>
        </motion.div>

        {/* Poetic Quote + Subtle Admiration Hint */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.85, duration: 1 }}
          className="font-playfair text-lg sm:text-2xl md:text-3xl text-[#F5F2E8] mb-3 sm:mb-4 tracking-wide max-w-3xl px-2"
        >
          &quot;A glimpse of pure elegance that makes an ordinary day feel brighter.&quot;
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.05, duration: 1 }}
          className="font-cormorant text-base sm:text-xl md:text-2xl text-[#F4A0A0]/90 mb-8 sm:mb-10 italic tracking-wide max-w-2xl px-2"
        >
          Just someone quietly cheering the loudest for you — and catching every smile along the way.
        </motion.p>

        {/* Dual CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.25, duration: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => scrollToSection('today-reminder')}
            className="group relative px-8 sm:px-10 py-3.5 sm:py-4 font-inter text-sm sm:text-base font-semibold text-[#141414] bg-gradient-to-r from-[#D4AF37] via-[#FFB347] to-[#D4AF37] transition-all duration-300 overflow-hidden rounded-full cursor-pointer shadow-[0_12px_32px_rgba(212,175,55,0.35)] hover:shadow-[0_16px_44px_rgba(212,175,55,0.55)] w-full sm:w-auto"
          >
            <span className="relative z-10 font-bold tracking-wide flex items-center gap-2 justify-center">
              <span>See Why I Admire You ✨</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFB347] via-[#F6E299] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => scrollToSection('story-of-us')}
            className="px-7 sm:px-9 py-3.5 sm:py-4 font-inter text-sm sm:text-base font-medium text-[#F5F2E8] bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] hover:text-[#D4AF37] transition-all duration-300 rounded-full cursor-pointer shadow-[0_12px_28px_rgba(0,0,0,0.45)] w-full sm:w-auto"
          >
            Explore All 87 Portraits 📸
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-8 sm:mt-12"
        >
          <div className="w-[1px] h-10 sm:h-14 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
