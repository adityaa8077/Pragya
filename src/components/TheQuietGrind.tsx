'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface GrindCard {
  tag: string;
  title: string;
  description: string;
  accent: string;
}

const grindMoments: GrindCard[] = [
  {
    tag: 'Steadfast Principles',
    title: 'Never Assume, Always Verify',
    accent: '01',
    description:
      'You approach every intellectual challenge with the rigor of a true guardian — questioning fragile assumptions, refining every layer, and refusing to cut corners when excellence matters.',
  },
  {
    tag: 'Discerning Clarity',
    title: 'Seeing Clarity Through Complexity',
    accent: '02',
    description:
      'Where most people feel overwhelmed by intricate problems, you remain remarkably serene — isolating what truly matters, reading patterns cleanly, and solving what others overlook.',
  },
  {
    tag: 'Quiet Discipline',
    title: 'When The World Goes Quiet',
    accent: '03',
    description:
      'Long after everyone else winds down for the night, your dedication stays awake — polishing your cybersecurity craft and quietly closing the distance between today and Google.',
  },
  {
    tag: 'Effortless Warmth',
    title: 'That Unexpected Spark Mid-Journey',
    accent: '04',
    description:
      'For all your formidable intellect, one genuine smile from you softens every serious moment in an instant — and honestly, it is impossible not to like you a little more every single time.',
  },
];

const featuredFrames = [
  {
    src: '/images/pragya/best-4.jpeg',
    alt: 'Pragya — Quiet Resolve',
    badge: 'Quiet Resolve',
    caption: 'Composed through long evenings when genuine mastery quietly takes shape.',
  },
  {
    src: '/images/pragya/best-5.jpeg',
    alt: 'Pragya — Genuine Warmth',
    badge: 'Genuine Warmth',
    caption: 'Formidable mind paired with a smile that effortlessly brightens every moment.',
  },
];

export default function TheQuietGrind() {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  return (
    <section
      id="quiet-grind"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Subtle Ambient Gold & Rose Glows */}
      <div className="absolute top-20 left-1/3 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 right-1/4 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(183,110,121,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block mb-3">
            Behind The Scenes • Discipline &amp; Grace
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-5 bg-gradient-to-r from-[#D4AF37] via-[#F4A0A0] to-[#F5F2E8] bg-clip-text text-transparent">
            Strength Cloaked in Quiet Grace
          </h2>
          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto leading-relaxed">
            &quot;Many speak of great ambitions, Pragya — you honour yours in the serene hours when nobody is watching.&quot;
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Two Full Uncropped Portrait Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-14">
          {featuredFrames.map((frame, idx) => (
            <motion.div
              key={frame.src}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: idx * 0.15 }}
              className="group relative rounded-2xl p-2.5 sm:p-3 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-500"
            >
              <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden bg-[#141414]/75">
                <Image
                  src={frame.src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                />
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-1 relative z-10 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-transparent to-[#141414]/35 pointer-events-none z-20" />

                <div className="absolute top-3.5 left-3.5 z-30">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(20,20,20,0.75)] backdrop-blur-md border border-[rgba(212,175,55,0.3)] font-playfair text-[11px] tracking-[0.15em] text-[#D4AF37]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F4A0A0]" />
                    {frame.badge}
                  </span>
                </div>

                <div className="absolute bottom-3.5 inset-x-3.5 z-30">
                  <p className="px-3.5 py-2 rounded-xl bg-[rgba(26,24,24,0.72)] backdrop-blur-md border border-[rgba(212,175,55,0.22)] font-cormorant text-sm sm:text-base text-[#F5F2E8]/95 italic text-center">
                    {frame.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Editorial Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {grindMoments.map((moment, idx) => (
            <motion.div
              key={moment.tag}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + idx * 0.12 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl p-6 sm:p-8 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.28)] font-playfair text-xs tracking-[0.14em] text-[#D4AF37]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]" />
                  {moment.tag}
                </span>
                <span className="font-cormorant text-2xl italic text-[#D4AF37]/30 group-hover:text-[#D4AF37]/65 transition-colors duration-300 select-none">
                  {moment.accent}
                </span>
              </div>

              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300 mb-3">
                {moment.title}
              </h3>

              <p className="font-inter text-sm sm:text-base text-[#F5F2E8]/80 leading-relaxed">
                {moment.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55, duration: 1 }}
          className="text-center mt-14 max-w-2xl mx-auto"
        >
          <p className="font-cormorant text-xl sm:text-2xl md:text-3xl text-[#F4A0A0]/90 italic leading-relaxed">
            Formidable intellect on the surface, radiant warmth beneath — honestly, that rare harmony is impossible to ignore. ✨
          </p>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-14 opacity-25" />
      </div>
    </section>
  );
}
