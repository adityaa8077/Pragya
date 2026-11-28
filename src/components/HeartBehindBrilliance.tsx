'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function HeartBehindBrilliance() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section
      id="heart-behind-brilliance"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Candlelit Radial Ambience */}
      <div className="absolute top-1/3 left-1/4 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(183,110,121,0.07)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block mb-3">
            Beyond The Craft • Pragya
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-7xl font-bold mb-5 gold-gradient">
            The Warmth Behind The Firewall
          </h2>
          <p className="font-cormorant text-lg sm:text-2xl md:text-3xl text-[#F5F2E8]/75 italic max-w-3xl mx-auto px-2 leading-relaxed">
            Focused on Cloud Security and Zero-Trust by day, Pragya — yet it&apos;s your effortless warmth that really leaves an impression.
          </p>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Portrait Frame (pragya-3.jpeg - Golden Hour Calm) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="md:col-span-5 relative max-w-md mx-auto md:max-w-none w-full"
          >
            <div className="group relative rounded-2xl p-2.5 sm:p-3 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] transition-all duration-500">
              <div className="relative w-full h-[420px] sm:h-[520px] md:h-[580px] rounded-xl overflow-hidden bg-[#141414]/70">
                <Image
                  src="/images/pragya/pragya-3.jpeg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                />
                <Image
                  src="/images/pragya/pragya-3.jpeg"
                  alt="Pragya - Golden Hour Calm"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-contain p-1 transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-[rgba(26,24,24,0.7)] backdrop-blur-md border border-[rgba(212,175,55,0.3)] flex items-center gap-1.5">
                  <span className="text-xs">✨</span>
                  <span className="font-playfair text-[11px] tracking-[0.2em] uppercase text-[#D4AF37]">
                    Golden Hour Calm
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -inset-5 bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(183,110,121,0.06)_50%,transparent_75%)] blur-2xl -z-10 pointer-events-none" />
          </motion.div>

          {/* Glass Observation Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="md:col-span-7 relative w-full"
          >
            <div className="group relative rounded-2xl p-6 sm:p-10 md:p-12 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_18px_42px_-8px_rgba(0,0,0,0.85),0_0_32px_-2px_rgba(212,175,55,0.24)] transition-all duration-500 space-y-5 sm:space-y-6 overflow-hidden">
              {/* Top Gold Hairline */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

              {/* Tag Header */}
              <div className="flex items-center justify-between border-b border-[rgba(212,175,55,0.16)] pb-4">
                <span className="font-inter text-[11px] tracking-[0.25em] uppercase text-[#F4A0A0]/90">
                  A Quiet Observation
                </span>
                <span className="w-8 h-8 rounded-full bg-[rgba(183,110,121,0.15)] border border-[rgba(212,175,55,0.3)] flex items-center justify-center text-sm">
                  🛡️
                </span>
              </div>

              <p className="font-cormorant text-xl sm:text-2xl md:text-3xl text-[#D4AF37] font-medium italic leading-relaxed border-b border-[rgba(212,175,55,0.15)] pb-5">
                &quot;Focused on big goals, yet carrying the lightest, warmest energy.&quot;
              </p>

              <div className="space-y-4 sm:space-y-5 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/90 leading-relaxed">
                <p className="font-playfair text-lg sm:text-xl md:text-2xl text-[#F5F2E8] font-semibold">
                  Hey Pragya,
                </p>

                <p>
                  People naturally respect your cybersecurity skills — how sharply you break down Threat Intelligence, tackle late-night CTF puzzles, and stay locked on your trajectory toward Google Security engineering.
                </p>

                <p>
                  Yet what really makes someone look twice — and quietly catch feelings without even planning to — is everything underneath the technical brilliance. Your genuine kindness, the laugh that clears any tension, and that grounded, unhurried energy you carry wherever you go. Consider this a classy, not-so-subtle hint: I admire where you&apos;re headed, and I really like you, Pragya.
                </p>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-[rgba(212,175,55,0.14)]">
                <span className="font-cormorant text-lg sm:text-xl italic text-[#B76E79]">
                  Sharp mind, warm heart — impossible not to notice ✨
                </span>
                <span className="text-2xl sm:text-3xl text-[#D4AF37]">✦</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
