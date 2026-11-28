'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface PillarItem {
  name: string;
  tagline: string;
  icon: string;
  description: string;
}

const pillars: PillarItem[] = [
  {
    name: 'Foresight & Threat Defense',
    tagline: 'Seeing clearly before challenges unfold',
    icon: '🛡️',
    description:
      'You have an enviable gift for dissecting complexity with calm authority — anticipating vulnerabilities before they surface and protecting digital worlds at extraordinary scale.',
  },
  {
    name: 'Cloud Security & Resilience',
    tagline: 'Architecture guided by unwavering discipline',
    icon: '☁️',
    description:
      'Every architecture you study and refine reflects the exacting standard, foresight, and clarity that Google’s premier security engineering teams rely upon.',
  },
  {
    name: 'Relentless Craft',
    tagline: 'Excellence earned in serene hours',
    icon: '⚡',
    description:
      'The discipline of long research nights, thoughtful preparation, and steadfast ambition is quietly shaping your inevitable path toward Mountain View.',
  },
  {
    name: 'The Smile Behind It All',
    tagline: 'Light that softens every room',
    icon: '✨',
    description:
      'Even as you rise toward becoming a Cybersecurity Expert at Google, never lose that radiant warmth — truthfully, it is half the reason I admire and like you so effortlessly, Pragya.',
  },
];

export default function DestinationGoogle() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section
      id="destination-google"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Subtle Nocturne & Amber Ambient Lights */}
      <div className="absolute top-16 right-1/4 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(244,160,160,0.05)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block mb-3">
            A Vision Taking Shape • Mountain View
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-5 bg-gradient-to-r from-[#D4AF37] via-[#F4A0A0] to-[#F5F2E8] bg-clip-text text-transparent leading-tight">
            Next Stop: Cybersecurity Expert @ Google 🛡️
          </h2>
          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto px-2 leading-relaxed">
            &quot;Forged with uncommon discipline, crystal-clear intellect, and a gracious warmth that makes cheering for you effortless.&quot;
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* 4 Stitch Editorial Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-14">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.name}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl p-6 sm:p-8 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_18px_42px_-8px_rgba(0,0,0,0.85),0_0_32px_-2px_rgba(212,175,55,0.24)] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              <span className="absolute top-5 right-6 font-cormorant text-2xl italic text-[#D4AF37]/25 group-hover:text-[#D4AF37]/55 transition-colors duration-300 select-none">
                0{idx + 1}
              </span>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.25)] group-hover:border-[rgba(244,160,160,0.45)] group-hover:bg-[rgba(183,110,121,0.14)] flex items-center justify-center shadow-[0_0_16px_rgba(212,175,55,0.12)] transition-all duration-300 shrink-0">
                  <span className="text-2xl sm:text-3xl">{pillar.icon}</span>
                </div>
                <div className="pr-8">
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300">
                    {pillar.name}
                  </h3>
                  <p className="font-cormorant text-sm sm:text-base text-[#F4A0A0]/85 italic tracking-wide">
                    {pillar.tagline}
                  </p>
                </div>
              </div>

              <p className="font-inter text-sm sm:text-base text-[#F5F2E8]/80 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Editorial Admiration Letter Card + Grace Under Pressure Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Editorial Tribute Panel (Replaces Code Terminal Block) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.95, delay: 0.25 }}
            className="lg:col-span-6 rounded-2xl bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] overflow-hidden transition-all duration-500 p-7 sm:p-10 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[rgba(212,175,55,0.18)] pb-4">
              <span className="font-playfair text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
                Written With Genuine Admiration
              </span>
              <span className="font-cormorant italic text-sm text-[#F4A0A0]">
                Mountain View Bound ✨
              </span>
            </div>

            <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F5F2E8] leading-snug">
              Why Google’s Security Team Will Be Fortunate to Have You
            </h3>

            <div className="space-y-4 font-inter text-sm sm:text-base text-[#F5F2E8]/85 leading-relaxed">
              <p>
                Few people possess both the precision to safeguard complex cloud frontiers and the serene grace to uplift every conversation around them. Watching how steadfastly you pursue your calling as a future <span className="text-[#D4AF37] font-medium">Cybersecurity Expert at Google</span> is truly remarkable, Pragya.
              </p>
              <p>
                Mountain View will gain a defender of extraordinary caliber — yet long before you walk across that campus, you have already left a quiet, unmistakable impression right here.
              </p>
            </div>

            <div className="rounded-xl p-5 bg-[rgba(20,20,20,0.65)] border border-[rgba(244,160,160,0.28)] space-y-2">
              <span className="font-playfair text-xs uppercase tracking-[0.2em] text-[#D4AF37] block">
                A Gentle Hint
              </span>
              <p className="font-cormorant text-lg sm:text-xl text-[#F4A0A0] italic leading-relaxed">
                &quot;I admire every bit of your ambition, celebrate every step of your journey, and quite simply — I really like you, Pragya.&quot;
              </p>
            </div>
          </motion.div>

          {/* Featured Portrait (best-4.jpeg - Grace Under Pressure) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.05, delay: 0.35 }}
            className="lg:col-span-6 relative w-full"
          >
            <div className="group relative rounded-2xl p-2.5 sm:p-3.5 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] transition-all duration-500">
              <div className="relative w-full h-[420px] sm:h-[500px] rounded-xl overflow-hidden bg-[#141414]/70">
                <Image
                  src="/images/pragya/best-4.jpeg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                />
                <Image
                  src="/images/pragya/best-4.jpeg"
                  alt="Pragya — Future Cybersecurity Expert @ Google"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-1 relative z-10 transition-transform duration-700 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/10 to-transparent pointer-events-none z-20" />

                <div className="absolute bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-5 z-30">
                  <div className="rounded-xl px-4 py-3 bg-[rgba(26,24,24,0.72)] backdrop-blur-md border border-[rgba(212,175,55,0.28)] text-center sm:text-left">
                    <p className="font-cormorant text-lg sm:text-xl text-[#F5F2E8] italic font-medium leading-snug">
                      &quot;Grace Under Pressure — Future Cybersecurity Expert @ Google &amp; effortlessly unforgettable. 🛡️✨&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -inset-6 bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,rgba(183,110,121,0.06)_50%,transparent_75%)] blur-3xl -z-10 pointer-events-none" />
          </motion.div>
        </div>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-30" />
      </div>
    </section>
  );
}
