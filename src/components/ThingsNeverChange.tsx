'use client';

import { motion, type Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

const stripPhotos = [
  {
    src: '/images/pragya/pragya-23.jpeg',
    label: 'Sharp Mind',
    ring: 'border-[rgba(212,175,55,0.45)]',
    sizeClass: 'w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32',
  },
  {
    src: '/images/pragya/pragya-24.jpeg',
    label: 'Warm Energy ✨',
    ring: 'border-[rgba(183,110,121,0.6)]',
    sizeClass: 'w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 -mt-3 sm:-mt-4',
  },
  {
    src: '/images/pragya/pragya-25.jpeg',
    label: 'Effortless Smile',
    ring: 'border-[rgba(212,175,55,0.45)]',
    sizeClass: 'w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32',
  },
];

const qualities = [
  {
    title: 'Your Sharp Mind',
    thought:
      'The way you connect dots in security research and threat scenarios before anyone else sees the pattern. Honestly, watching you think is half the charm.',
  },
  {
    title: 'Your Real Honesty',
    thought:
      'You say what you mean with clarity and sincerity — no facades, no games. In a noisy world, that kind of authenticity stands out immediately.',
  },
  {
    title: 'Calm Problem-Solving',
    thought:
      'When systems act up or a lab goes sideways at midnight, you stay steady, trace the root cause, and handle pressure with quiet poise.',
  },
  {
    title: 'That Contagious Laugh',
    thought:
      'Once you start laughing properly, the whole mood shifts. Even the heaviest study sprint feels noticeably lighter around you.',
  },
  {
    title: 'Your Quiet Strength',
    thought:
      'You carry serious goals without turning the grind into drama. Day after day, you show up, learn deeply, and keep moving forward.',
  },
  {
    title: 'Unapologetic Ambition',
    thought:
      'Aiming for Google Cybersecurity engineering is bold — and backing big dreams with late-night discipline makes you impossible not to respect.',
  },
  {
    title: 'Your Grounded Warmth',
    thought:
      'For someone so driven and capable, you never make people feel small. You listen closely and bring an easy calm wherever you show up.',
  },
  {
    title: 'The Subtle Magic of Your Smile',
    thought:
      'Quick confession here — one genuine smile from you can derail my focus faster than any security alert. Just a subtle hint: you are really easy to like.',
  },
];

export default function ThingsNeverChange() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="things-never-change"
      ref={ref}
      className="relative py-24 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Nocturne & Amber ambient halos */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-[#D4AF37]/[0.04] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-[#B76E79]/[0.04] blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        {/* Top Circular Photo Strip (pragya-23, pragya-24, pragya-25) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex items-center justify-center gap-4 sm:gap-8 md:gap-10 mb-10 sm:mb-12"
        >
          {stripPhotos.map((photo, idx) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="flex flex-col items-center gap-2.5 group"
            >
              <div
                className={`relative ${photo.sizeClass} rounded-full p-1.5 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border-2 ${photo.ring} group-hover:border-[#D4AF37] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.16)] transition-all duration-500`}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141414]">
                  <Image
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 130px, 170px"
                    className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={photo.src}
                    alt={`Pragya - ${photo.label}`}
                    fill
                    sizes="(max-width: 768px) 130px, 170px"
                    className="object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              <span className="px-3 py-0.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] font-cormorant text-xs sm:text-sm italic text-[#F4A0A0] group-hover:text-[#D4AF37] transition-colors">
                {photo.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="text-center mb-14 px-4"
        >
          <span className="font-playfair text-xs tracking-[0.25em] text-[#D4AF37] uppercase block mb-3">
            The Little Things • Pragya ✨
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-5 gold-gradient">
            8 Reasons You&rsquo;re Effortlessly Easy To Like
          </h2>
          <p className="font-cormorant text-xl md:text-2xl lg:text-3xl text-[#F5F2E8]/85 font-medium italic leading-relaxed max-w-3xl mx-auto">
            &quot;In a world full of people trying too hard to impress,
            <br className="hidden sm:block" />
            you, Pragya, stand out simply by being genuinely yourself.&quot;
          </p>
          <div className="w-[80px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto mt-8" />
        </motion.div>

        {/* Qualities Glass Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 my-14"
        >
          {qualities.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group p-6 sm:p-7 rounded-2xl bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/[0.04] rounded-bl-full pointer-events-none group-hover:bg-[#D4AF37]/[0.08] transition-colors" />

              <div className="flex gap-4 items-start relative z-10">
                <span className="w-8 h-8 rounded-full bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.25)] flex items-center justify-center text-[#D4AF37] text-sm shrink-0 mt-0.5 group-hover:scale-110 group-hover:border-[#D4AF37]/60 transition-all select-none">
                  ✦
                </span>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-playfair text-xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-inter tracking-widest text-[#B76E79]/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-cormorant text-lg italic text-[#F5F2E8]/75 leading-relaxed">
                    &quot;{item.thought}&quot;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing Warm Admiration Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 1.1 }}
          className="text-center mt-14 max-w-2xl mx-auto rounded-2xl p-6 sm:p-8 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-all duration-300"
        >
          <p className="font-cormorant text-xl md:text-2xl text-[#F5F2E8]/90 italic leading-relaxed">
            None of this is forced, Pragya — it&apos;s simply who you are when nobody is keeping score.
            <br />
            <span className="text-[#F4A0A0]">
              And if you ever wondered why someone pays this much attention: I really like you, and I&apos;m cheering for your Google chapter. ✨
            </span>
          </p>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-16 opacity-25" />
      </div>
    </section>
  );
}
