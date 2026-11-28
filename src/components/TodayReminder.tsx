'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function TodayReminder() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="today-reminder"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#141414] via-[#181515] to-[#141414] overflow-hidden"
    >
      {/* Subtle Ambient Nocturne & Amber Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 25% 50%, rgba(212, 175, 55, 0.08) 0%, transparent 45%), radial-gradient(circle at 75% 45%, rgba(183, 110, 121, 0.08) 0%, transparent 45%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 items-center">
        {/* Left: Portrait Glass Card with pragya-2.jpeg */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative max-w-md mx-auto md:max-w-none w-full group"
        >
          <div className="relative w-full h-[420px] sm:h-[520px] md:h-[580px] rounded-2xl overflow-hidden bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] p-2.5 sm:p-3 transition-all duration-500">
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#141414]/70">
              {/* Blurred ambient backdrop */}
              <Image
                src="/images/pragya/best-2.jpeg"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
              />
              {/* Full uncropped photo */}
              <Image
                src="/images/pragya/best-2.jpeg"
                alt="Pragya — Focused and Google Bound"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain relative z-10 transition-transform duration-700 group-hover:scale-[1.03]"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-[#141414]/40 pointer-events-none z-20" />

              {/* Editorial Telemetry Badge */}
              <div className="absolute top-3.5 left-3.5 right-3.5 z-30 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(20,20,20,0.78)] backdrop-blur-md border border-[rgba(212,175,55,0.35)] shadow-[0_0_16px_rgba(212,175,55,0.15)]">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse shadow-[0_0_8px_rgba(212,175,55,0.9)]" />
                  <span className="font-playfair text-[10px] sm:text-xs tracking-[0.14em] text-[#D4AF37] uppercase font-medium">
                    Unstoppable • Google Bound ✨
                  </span>
                </div>
              </div>

              {/* Subtle Bottom Frame Tag */}
              <div className="absolute bottom-3.5 inset-x-3.5 z-30 flex justify-center md:justify-start">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[rgba(26,24,24,0.72)] backdrop-blur-md border border-[rgba(183,110,121,0.35)] font-cormorant text-sm sm:text-base text-[#F5F2E8]/90 italic">
                  Sharp mind, steady calm, unforgettable smile
                </span>
              </div>
            </div>
          </div>

          {/* Ambient Rose-Blush & Gold Glow Behind Frame */}
          <div
            className="absolute -inset-4 blur-2xl -z-10 rounded-2xl opacity-70 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, rgba(183, 110, 121, 0.12) 55%, transparent 75%)',
            }}
          />
        </motion.div>

        {/* Right: Reminder Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] rounded-2xl p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8 text-center md:text-left transition-all duration-500"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.25)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4A0A0]" />
            <span className="font-playfair text-[10px] sm:text-xs tracking-[0.22em] text-[#D4AF37] uppercase">
              A Quiet Reflection • For You
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#D4AF37] via-[#F4A0A0] to-[#F5F2E8] bg-clip-text text-transparent leading-tight">
            A Quiet Reminder For Pragya,
          </h2>

          <div className="space-y-4 sm:space-y-6 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/90 leading-relaxed">
            <p>
              Between endless cybersecurity labs, threat modeling, packet traces, and late-night security study, it is easy to get so focused on the next milestone that you forget to pause and look at how far you have already come.
            </p>
            <p>
              So here is an honest check-in:{' '}
              <span className="text-[#D4AF37] font-semibold">
                you are already sharper, more disciplined, and more brilliant than you give yourself credit for.
              </span>{' '}
              The way you dissect vulnerabilities and stay calm under pressure has future Google Cybersecurity Expert written all over it.
            </p>
            <p>
              And if you are wondering why someone remembers all these little details about your grind — consider this a not-so-subtle hint. Cheering you on as you chase your Google dream, while catching that bright smile of yours along the way, is honestly my favorite thing.
            </p>
            <p className="font-playfair text-base sm:text-lg text-[#F4A0A0] font-medium italic border-l-2 border-[#D4AF37]/60 pl-4 py-1.5 text-left bg-[rgba(212,175,55,0.06)] rounded-r-lg">
              Keep building, keep defending, keep shining — and know that I really like you, Pragya. ✨🛡️
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
