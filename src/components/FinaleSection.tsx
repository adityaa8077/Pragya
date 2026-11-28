'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import confetti from 'canvas-confetti';

export default function FinaleSection() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const hasBurstedRef = useRef(false);

  const fireCelebrationConfetti = useCallback(() => {
    const colors = ['#D4AF37', '#FFB347', '#B76E79', '#F4A0A0', '#F5F2E8'];

    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors,
      disableForReducedMotion: true,
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 58,
        origin: { x: 0.08, y: 0.68 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 58,
        origin: { x: 0.92, y: 0.68 },
        colors,
        disableForReducedMotion: true,
      });
    }, 260);
  }, []);

  useEffect(() => {
    if (inView && !hasBurstedRef.current) {
      hasBurstedRef.current = true;
      fireCelebrationConfetti();
    }
  }, [inView, fireCelebrationConfetti]);

  return (
    <section
      id="finale"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Dramatic Nocturne & Amber ambient spotlights */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-[#D4AF37]/[0.07] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[640px] h-[360px] bg-[#B76E79]/[0.08] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] font-playfair text-[11px] sm:text-xs tracking-[0.3em] text-[#D4AF37] uppercase shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-colors duration-300">
            <span>🛡️</span>
            <span>The Grand Finale • Pragya&apos;s Google Horizon</span>
            <span>✨</span>
          </span>
        </motion.div>

        {/* Featured Portrait (pragya-50.jpeg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative mb-14 sm:mb-20 max-w-4xl mx-auto"
        >
          <div className="relative w-full rounded-3xl overflow-hidden bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.18)] h-[460px] sm:h-[580px] md:h-[680px] p-2.5 sm:p-3.5 transition-all duration-500">
            <Image
              src="/images/pragya/best-5.jpeg"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 100vw, 850px"
              className="object-cover blur-md opacity-30 scale-110"
            />
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#141414]/60">
              <Image
                src="/images/pragya/best-5.jpeg"
                alt="Pragya — Future Google Cybersecurity Expert"
                fill
                sizes="(max-width: 768px) 100vw, 850px"
                className="object-contain p-1 sm:p-2"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-transparent pointer-events-none" />

            {/* Portrait Caption Pill */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] max-w-[90%] text-center shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)]">
              <p className="font-cormorant text-sm sm:text-lg italic text-[#F5F2E8]">
                &quot;Sharp cybersecurity instincts, warmest smile in the room.&quot; ✨
              </p>
            </div>
          </div>
          <div className="absolute -inset-6 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.22),rgba(183,110,121,0.12),transparent_70%)] blur-3xl -z-10 pointer-events-none" />
        </motion.div>

        {/* Closing Statements */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.25 }}
          className="text-center space-y-10 sm:space-y-14 mb-14 sm:mb-20"
        >
          <div className="rounded-2xl p-7 sm:p-12 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] max-w-4xl mx-auto transition-all duration-500">
            <p className="font-cormorant text-2xl sm:text-3xl md:text-4xl text-[#F5F2E8] italic leading-relaxed">
              She stays up breaking down threats the rest of the world misses—
              <br />
              <span className="gold-gradient font-bold not-italic">
                and still walks in with the brightest, most genuine smile.
              </span>
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.45 }}
            className="space-y-5 sm:space-y-7"
          >
            <p className="font-cormorant text-2xl sm:text-4xl md:text-5xl text-[#F5F2E8]/85 italic leading-snug">
              You&apos;re going to amaze Mountain View.
              <br />
              <span className="text-[#F4A0A0]">Wait till you see what&apos;s next.</span>
            </p>

            <div className="w-[140px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />

            <p className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold gold-gradient tracking-wide drop-shadow-[0_0_28px_rgba(212,175,55,0.3)]">
              Google Security&apos;s Future Star.
            </p>
          </motion.div>
        </motion.div>

        {/* Interactive Celebration Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="text-center mb-14 sm:mb-20 px-4"
        >
          <button
            type="button"
            onClick={fireCelebrationConfetti}
            title="Tap to celebrate Pragya's Google horizon"
            className="inline-block rounded-full px-7 sm:px-12 py-4 sm:py-5 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.16)] transition-all duration-300 cursor-pointer active:scale-95"
          >
            <p className="font-cormorant text-lg sm:text-2xl md:text-3xl text-[#D4AF37] flex items-center justify-center gap-2 sm:gap-4">
              <span className="text-2xl sm:text-4xl">🛡️</span>
              <span className="italic font-semibold">Here&apos;s to Pragya — Unstoppable &amp; Brighter Than Ever ✦</span>
              <span className="text-2xl sm:text-4xl">✨</span>
            </p>
          </button>
        </motion.div>

        {/* Secondary Circular Portrait Card (pragya-60.jpeg) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.8 }}
          className="mt-10 sm:mt-16 mb-8"
        >
          <div className="max-w-4xl mx-auto relative">
            <div className="rounded-3xl p-7 sm:p-11 md:p-14 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.14)] relative transition-all duration-500">
              {/* Secondary Circular Portrait (pragya-60.jpeg) */}
              <div className="flex flex-col items-center mb-6 sm:mb-8">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-[rgba(26,24,24,0.85)] border border-[rgba(212,175,55,0.4)] shadow-[0_0_24px_rgba(212,175,55,0.2)] mb-4">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141414]">
                    <Image
                      src="/images/pragya/pragya-60.jpeg"
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="120px"
                      className="object-cover blur-md opacity-30 scale-110"
                    />
                    <Image
                      src="/images/pragya/pragya-60.jpeg"
                      alt="Pragya — Circular Keepsake"
                      fill
                      sizes="120px"
                      className="object-contain"
                    />
                  </div>
                </div>
                <p className="font-playfair text-xl sm:text-2xl md:text-3xl text-[#D4AF37] font-semibold text-center">
                  One Honest Note Before The Curtain Call, Pragya
                </p>
              </div>

              <div className="space-y-5 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/90 leading-relaxed text-center sm:text-left">
                <p>
                  If you&apos;ve scrolled through every milestone, every gallery frame, and every encrypted note up to here — thank you for giving a few quiet minutes to something built just for you.
                </p>

                <p>
                  You&apos;re working hard toward Cloud Security, Zero-Trust defense, and Threat Intelligence at Google, and there is zero doubt in my mind that you&apos;re going to shine in Mountain View.
                </p>

                <p className="font-cormorant text-xl sm:text-2xl md:text-3xl text-[#F4A0A0] italic text-center font-medium pt-2 sm:pt-4">
                  Keep building, keep defending, and keep bringing that spark wherever you go — yes, I really like you, Pragya. ✨🛡️
                </p>
              </div>

              <div className="border-t border-[rgba(212,175,55,0.2)] pt-6 mt-8 text-center">
                <p className="font-playfair text-xs sm:text-sm text-[#D4AF37] uppercase tracking-[0.22em]">
                  One Final Note Awaits Just Below ↓
                </p>
              </div>
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),transparent_70%)] blur-3xl -z-10 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
