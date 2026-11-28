'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface VisionItem {
  chapter: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  quote: string;
}

const visionItems: VisionItem[] = [
  {
    chapter: 'Vision 01',
    tag: 'Mountain View',
    title: 'Walking into Google Campus',
    description:
      'Picture a crisp morning walking past sunlit glass walkways in Mountain View, Google Security badge clipped on, warm coffee in hand — stepping into rooms where your curiosity and sharp security engineering instincts fit right in.',
    image: '/images/pragya/pragya-18.jpeg',
    quote: '"The best chapters happen when relentless prep meets a mind that refuses to settle, Pragya."',
  },
  {
    chapter: 'Vision 02',
    tag: 'Zero-Trust',
    title: 'Threat Modeling Mastery',
    description:
      'Whiteboard markers flying, mapping attack surfaces, hardening Cloud Security boundaries, and dissecting Threat Intelligence before a single gap can slip through. Watching you break complex challenges into calm, decisive logic.',
    image: '/images/pragya/pragya-19.jpeg',
    quote: '"Sharp mind, steady hands, and an instinct for catching what everyone else misses."',
  },
  {
    chapter: 'Vision 03',
    tag: 'Off The Clock',
    title: 'Balance & Joy',
    description:
      'Evenings when the laptop finally closes, the long study notes are set aside, and you get to simply breathe — laughing easily, unwinding with your favorite playlist, and enjoying the life you built outside the late-night focus.',
    image: '/images/pragya/pragya-20.jpeg',
    quote: '"Your brilliance turns heads, Pragya — yet your unguarded smile still steals the whole moment."',
  },
  {
    chapter: 'Vision 04',
    tag: 'Subtle Hint',
    title: 'The Quiet Admiration Behind the Scenes',
    description:
      'Somewhere alongside all those late-night security study sessions and Google engineering goals, there is someone noticing every detail, remembering the small things you mention, and not trying very hard to hide how much he enjoys your company.',
    image: '/images/pragya/pragya-21.jpeg',
    quote: '"Call this a not-so-subtle hint: I am cheering for your Google milestone — and I really like you, Pragya. ✨"',
  },
];

export default function VisionBook() {
  const [activeVision, setActiveVision] = useState<number | null>(null);
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  const handleNext = useCallback(() => {
    setActiveVision((prev) => (prev === null ? null : (prev + 1) % visionItems.length));
  }, []);

  const handlePrev = useCallback(() => {
    setActiveVision((prev) =>
      prev === null ? null : (prev - 1 + visionItems.length) % visionItems.length
    );
  }, []);

  useEffect(() => {
    if (activeVision === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVision(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVision, handleNext, handlePrev]);

  return (
    <section
      id="vision-book"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Nocturne & Amber ambient glows */}
      <div className="absolute top-1/4 -left-24 w-[420px] h-[420px] rounded-full bg-[#D4AF37]/[0.05] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-[#B76E79]/[0.05] blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] font-playfair text-[10px] sm:text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-4 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)]">
            <span>✦</span>
            <span>Future Chapters • Pragya</span>
            <span>🛡️</span>
          </span>

          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 gold-gradient">
            Visions of Pragya at Her Peak
          </h2>

          <p className="font-cormorant text-lg sm:text-xl md:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto px-2 leading-relaxed">
            &quot;Four snapshots of where your focus is taking you — from Google Cloud Security engineering to the quiet moments in between.&quot;
          </p>

          <div className="w-[100px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-5 sm:mt-7" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {visionItems.map((item, idx) => (
            <motion.article
              key={item.chapter}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: idx * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveVision(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveVision(idx);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open ${item.title}`}
              className="group cursor-pointer relative rounded-2xl overflow-hidden bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-500 p-3 flex flex-col text-left focus:outline-none focus:border-[rgba(212,175,55,0.65)]"
            >
              {/* Photo Container with Blurred Bg + Uncropped Object-Contain */}
              <div className="relative w-full h-[320px] sm:h-[400px] rounded-xl overflow-hidden bg-[#141414]/90 border border-[rgba(212,175,55,0.15)]">
                <Image
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                />
                <Image
                  src={item.image}
                  alt={`Pragya - ${item.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] filter brightness-[0.95] group-hover:brightness-100 p-2"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/15 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] text-[10px] font-inter tracking-[0.2em] uppercase text-[#D4AF37]">
                    {item.chapter}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[16px] border border-[rgba(183,110,121,0.35)] text-[10px] font-inter tracking-[0.15em] uppercase text-[#F4A0A0] opacity-85 group-hover:opacity-100 transition-opacity">
                    {item.tag} ✦
                  </span>
                </div>
              </div>

              {/* Card Text */}
              <div className="pt-4 pb-2 px-2 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs text-[#D4AF37] shrink-0 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <p className="font-cormorant text-sm sm:text-base text-[#F5F2E8]/70 italic line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <p className="font-inter text-[11px] tracking-[0.15em] uppercase text-[#D4AF37]/80 pt-1">
                  Open full photo &amp; note
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Enhanced Full-Photo Modal */}
        <AnimatePresence>
          {activeVision !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVision(null)}
              className="fixed inset-0 z-[120] bg-black/[0.92] backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
            >
              <motion.div
                key={activeVision}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 18 }}
                transition={{ type: 'spring', damping: 26, stiffness: 240 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl rounded-2xl bg-[rgba(26,24,24,0.88)] backdrop-blur-[24px] border border-[rgba(212,175,55,0.4)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.18)] overflow-hidden cursor-default max-h-[92vh] flex flex-col"
              >
                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setActiveVision(null)}
                  className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.35)] hover:border-[#D4AF37] text-[#F5F2E8]/85 hover:text-[#D4AF37] flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Full Uncropped Photo Stage */}
                <div className="relative w-full h-[48vh] sm:h-[58vh] md:h-[62vh] bg-[#141414] overflow-hidden shrink-0 border-b border-[rgba(212,175,55,0.2)]">
                  <Image
                    src={visionItems[activeVision].image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="100vw"
                    className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={visionItems[activeVision].image}
                    alt={`Pragya - ${visionItems[activeVision].title}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="object-contain p-3 sm:p-5 filter brightness-[0.98]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent pointer-events-none" />

                  {/* Prev / Next Floating Controls */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.72)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Previous vision"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.72)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Next vision"
                  >
                    ›
                  </button>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pointer-events-none">
                    <div>
                      <span className="font-inter text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#F4A0A0] block mb-1">
                        {visionItems[activeVision].chapter} • {visionItems[activeVision].tag}
                      </span>
                      <h3 className="font-playfair text-xl sm:text-3xl font-bold text-[#F5F2E8]">
                        {visionItems[activeVision].title}
                      </h3>
                    </div>
                    <span className="font-inter text-xs text-[#D4AF37]/85 tracking-widest uppercase">
                      {activeVision + 1} / {visionItems.length}
                    </span>
                  </div>
                </div>

                {/* Narrative Body */}
                <div className="p-5 sm:p-8 space-y-4 overflow-y-auto">
                  <p className="font-inter text-sm sm:text-base text-[#F5F2E8]/90 leading-relaxed">
                    {visionItems[activeVision].description}
                  </p>
                  <p className="font-cormorant text-lg sm:text-2xl text-[#D4AF37] italic text-center border-t border-[rgba(212,175,55,0.2)] pt-4">
                    {visionItems[activeVision].quote}
                  </p>

                  {/* Dot indicators */}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    {visionItems.map((vision, idx) => (
                      <button
                        key={vision.chapter}
                        type="button"
                        onClick={() => setActiveVision(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeVision
                            ? 'w-7 bg-[#D4AF37]'
                            : 'w-2 bg-[#F5F2E8]/25 hover:bg-[#D4AF37]/60'
                        }`}
                        aria-label={`View ${vision.title}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-25" />
      </div>
    </section>
  );
}
