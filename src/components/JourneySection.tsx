'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface JourneyStep {
  chapter: string;
  title: string;
  tag: string;
  description: string;
  photo: string;
  photoTitle: string;
  caption: string;
}

const journeySteps: JourneyStep[] = [
  {
    chapter: 'Chapter I',
    title: 'The Little Pragya',
    tag: 'Sweet Beginnings',
    description:
      'Long before titles or milestones, it began with this bright, carefree smile and a rare curiosity — the instinct to look deeper beneath the surface and notice gentle details most people walk right past.',
    photo: '/images/pragya/little-pragya.jpg',
    photoTitle: 'The Little Pragya',
    caption:
      'The Little Pragya — from that innocent, bright childhood smile to the remarkable woman reaching for the stars today. ✨',
  },
  {
    chapter: 'Chapter II',
    title: 'The Art of Silent Mastery',
    tag: 'Dedication in Quiet Hours',
    description:
      'Through long evenings devoted to cybersecurity mastery, cloud defense architectures, and relentless problem-solving, you never once chased applause — turning complex challenges into quiet, hard-earned triumphs.',
    photo: '/images/pragya/pragya-4.jpeg',
    photoTitle: 'Unstoppable Aura',
    caption:
      'There is something deeply compelling about watching you chase excellence with such poise and quiet dignity.',
  },
  {
    chapter: 'Chapter III',
    title: 'Grace Under Pressure',
    tag: 'Composure & Kindness',
    description:
      'Even when expectations mount and hours stretch thin, you never surrender your gentleness. A remarkably composed mind balanced by an unmistakably warm, thoughtful heart.',
    photo: '/images/pragya/pragya-5.jpeg',
    photoTitle: 'Quiet Brilliance',
    caption:
      'Steady in storm, kind in every word — the kind of composure that makes an impression long after a conversation ends.',
  },
  {
    chapter: 'Chapter IV',
    title: 'Mountain View in Focus',
    tag: 'Google Security Horizon',
    description:
      'Becoming a Cybersecurity Expert at Google is no distant daydream for you — it is a destination being built day by day through discipline, analytical clarity, and an unwavering refusal to settle for anything less than extraordinary.',
    photo: '/images/pragya/pragya-6.jpeg',
    photoTitle: 'Pure Radiance',
    caption:
      'Wherever greatness is forged, you belong right at the forefront — luminous, fearless, and unmistakably yourself.',
  },
  {
    chapter: 'Chapter V',
    title: 'An Unspoken Admiration',
    tag: 'A Subtle Honest Note',
    description:
      'You may move through your days imagining no one notices how hard you try — yet every nuance of your ambition, your laughter, and the warmth you bring into a room has not gone unnoticed at all.',
    photo: '/images/pragya/pragya-8.jpeg',
    photoTitle: 'The Subtle Spark',
    caption:
      'Between admiring your brilliance and waiting for your next smile, it became delightfully clear that I simply like you, Pragya.',
  },
];

export default function JourneySection() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      id="journey"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Nocturne & Amber Ambient Glows */}
      <div className="absolute top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-32 right-1/4 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(183,110,121,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="text-center mb-16 sm:mb-24"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block mb-3">
            Chronicles of Ambition &amp; Grace • Pragya
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-5 bg-gradient-to-r from-[#D4AF37] via-[#F4A0A0] to-[#F5F2E8] bg-clip-text text-transparent">
            The Rise of Pragya
          </h2>
          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto px-2 leading-relaxed">
            &quot;Every thoughtful stride and every sunlit smile marks the making of someone destined to safeguard the world at Google.&quot;
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Balanced Alternating Timeline: Narrative Card + Opposite Full Portrait & Poetic Caption */}
        <div className="relative">
          {/* Base Vertical Spine */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-[#D4AF37]/40 via-[#B76E79]/30 to-transparent" />
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4AF37]/40 via-[#B76E79]/30 to-transparent" />

          {/* Animated Amber Spine Beam */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#D4AF37] via-[#F4A0A0]/60 to-transparent opacity-60 blur-[0.5px]"
          />

          <div className="space-y-14 sm:space-y-20">
            {journeySteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.85, delay: idx * 0.12, ease: 'easeOut' }}
                  className={`relative flex flex-col md:items-center gap-6 md:gap-12 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* Animated Glowing Golden Node */}
                  <div className="absolute left-4 md:left-1/2 top-8 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
                    <motion.span
                      animate={{
                        scale: [1, 2.05, 1],
                        opacity: [0.65, 0.1, 0.65],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.4,
                      }}
                      className="absolute w-5 h-5 rounded-full bg-[#D4AF37]/45 blur-[2px]"
                    />
                    <motion.span
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(212,175,55,0.65), 0 0 20px rgba(244,160,160,0.25)',
                          '0 0 18px rgba(212,175,55,0.95), 0 0 30px rgba(244,160,160,0.45)',
                          '0 0 10px rgba(212,175,55,0.65), 0 0 20px rgba(244,160,160,0.25)',
                        ],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.4,
                      }}
                      className="relative w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F4A0A0] via-[#D4AF37] to-[#B76E79] ring-4 ring-[#141414]"
                    />
                  </div>

                  {/* Narrative Admiration Card */}
                  <div className="ml-10 md:ml-0 md:w-[46%]">
                    <div className="group relative rounded-2xl p-6 sm:p-8 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_18px_42px_-8px_rgba(0,0,0,0.85),0_0_32px_-2px_rgba(212,175,55,0.24)] transition-all duration-500 overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-playfair tracking-[0.18em] uppercase text-[#D4AF37]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F4A0A0]" />
                          {step.chapter}
                        </span>
                        <span className="text-[11px] font-cormorant italic tracking-wide px-3 py-0.5 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.22)] text-[#F4A0A0]/95">
                          {step.tag}
                        </span>
                      </div>

                      <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug mb-4">
                        {step.title}
                      </h3>

                      <p className="font-inter text-sm sm:text-base text-[#F5F2E8]/85 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Opposite Side Portrait + Poetic Note Caption (Fills the Empty Space!) */}
                  <div className="ml-10 md:ml-0 md:w-[46%]">
                    <div className="group relative rounded-2xl p-3 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.22)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-500 overflow-hidden">
                      <div className="relative w-full h-[300px] sm:h-[360px] rounded-xl overflow-hidden bg-[#141414]/80 border border-[rgba(212,175,55,0.16)]">
                        <Image
                          src={step.photo}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                        />
                        <Image
                          src={step.photo}
                          alt={`Pragya — ${step.photoTitle}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-contain p-1.5 relative z-10 transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent pointer-events-none z-20" />
                        <span className="absolute top-3 left-3 z-30 px-3 py-1 rounded-full bg-[rgba(26,24,24,0.78)] backdrop-blur-md border border-[rgba(212,175,55,0.3)] font-playfair text-[11px] tracking-wider text-[#D4AF37]">
                          {step.photoTitle} ✦
                        </span>
                      </div>

                      <div className="pt-3.5 pb-1 px-2 text-center md:text-left">
                        <p className="font-cormorant text-base sm:text-lg text-[#F4A0A0]/95 italic leading-relaxed">
                          &quot;{step.caption}&quot;
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Featured Portrait (best-2.jpeg) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.35 }}
          className="relative w-full max-w-md mx-auto mt-16 sm:mt-20"
        >
          <div className="group relative rounded-2xl p-2.5 sm:p-3 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] transition-all duration-500">
            <div className="relative w-full h-[430px] sm:h-[520px] rounded-xl overflow-hidden bg-[#141414]/70">
              <Image
                src="/images/pragya/best-2.jpeg"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
              />
              <Image
                src="/images/pragya/best-2.jpeg"
                alt="Pragya — Quietly building toward Google"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-contain p-1 relative z-10 transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent pointer-events-none z-20" />

              <div className="absolute bottom-4 inset-x-4 text-center z-30">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.72)] backdrop-blur-md border border-[rgba(212,175,55,0.3)] font-cormorant text-sm sm:text-base text-[#F5F2E8] italic">
                  Quietly building toward Google — and looking effortlessly luminous doing it ✨
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -inset-6 bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(183,110,121,0.06)_45%,transparent_70%)] blur-3xl -z-10 pointer-events-none" />
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-30" />
      </div>
    </section>
  );
}
