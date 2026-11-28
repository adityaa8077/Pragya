'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface MilestoneCard {
  emoji: string;
  title: string;
  description: string;
  photo: string;
}

const milestones: MilestoneCard[] = [
  {
    emoji: '🛡️',
    title: 'Leading Google Security Reviews',
    description:
      'Stepping into architecture reviews where your keen foresight catches every subtle vulnerability nobody else saw — calmly setting the benchmark for Cloud Security.',
    photo: '/images/pragya/best-1.jpeg',
  },
  {
    emoji: '🌐',
    title: 'Global Cyber Summits',
    description:
      'Presenting cybersecurity breakthroughs and thoughtful research on international stages with the poised confidence of someone who truly mastered her craft.',
    photo: '/images/pragya/best-2.jpeg',
  },
  {
    emoji: '🔐',
    title: 'Building Unbreakable Systems',
    description:
      'Transforming complex cloud networks into resilient, fortified foundations where threats find no opening and defenders remain steps ahead.',
    photo: '/images/pragya/best-3.jpeg',
  },
  {
    emoji: '✨',
    title: 'Effortless Peace of Mind',
    description:
      'Reaching that serene season where late-night dedication blossoms into quiet certainty — knowing every horizon ahead was earned gracefully.',
    photo: '/images/pragya/best-4.jpeg',
  },
  {
    emoji: '☕',
    title: 'Sharing Chai & Coffee Wins',
    description:
      'Celebrating breakthroughs big and small over warm chai or unhurried coffee talks — ideally with someone who always loves hearing how your day went.',
    photo: '/images/pragya/best-5.jpeg',
  },
  {
    emoji: '🪪',
    title: 'Until The Badge Reads Google',
    description:
      'Every late-night study session, thoughtful insight, and security milestone stacking steadily — until that Google Security badge carries your name, Pragya.',
    photo: '/images/pragya/best-1.jpeg',
  },
];

export default function DreamsWorthChasing() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      id="dreams"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Ambient Nocturne & Amber Glows */}
      <div className="absolute top-20 left-1/3 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 right-1/3 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(183,110,121,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block mb-3">
            The Horizon Ahead • Google Security
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-5 gold-gradient">
            Milestones Worth Chasing, Pragya
          </h2>
          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto px-2 leading-relaxed">
            &quot;Every late-night lab, every architecture review, every tough security problem — they&apos;re all quiet steps toward the Mountain View future you&apos;re building.&quot;
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Milestone Cards Grid (best-1 to best-5) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {milestones.map((dream, idx) => (
            <motion.div
              key={dream.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: idx * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="group relative rounded-2xl p-4 sm:p-5 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.85),0_0_36px_rgba(212,175,55,0.28),0_0_22px_rgba(183,110,121,0.18)] transition-all duration-500 text-center flex flex-col overflow-hidden"
            >
              {/* Top Edge Glow */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Photo Container (object-contain + blurred bg layer) */}
              <div className="relative mb-6">
                <div className="relative w-full h-60 sm:h-64 rounded-xl overflow-hidden bg-[#141414]/80 border border-[rgba(212,175,55,0.18)] group-hover:border-[rgba(212,175,55,0.45)] transition-colors duration-500">
                  <Image
                    src={dream.photo}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={dream.photo}
                    alt={`Pragya - ${dream.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-1.5 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/60 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Emoji Medallion */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.9)] backdrop-blur-md border border-[rgba(212,175,55,0.4)] group-hover:border-[#F4A0A0]/70 shadow-[0_0_18px_rgba(212,175,55,0.25)] flex items-center justify-center transition-all duration-300">
                  <span className="text-lg">{dream.emoji}</span>
                </div>
              </div>

              <div className="px-2 pb-2 flex-1 flex flex-col justify-start">
                <h3 className="font-playfair text-xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300 mb-2.5">
                  {dream.title}
                </h3>
                <p className="font-inter text-sm text-[#F5F2E8]/75 group-hover:text-[#F5F2E8]/90 leading-relaxed transition-colors duration-300">
                  {dream.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Subtle Cheer + Hint Line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 1 }}
          className="text-center mt-16 max-w-3xl mx-auto px-2"
        >
          <p className="font-cormorant text-2xl md:text-3xl text-[#D4AF37] italic leading-relaxed">
            Every quiet hour you put in never goes unnoticed — someone out here is always cheering you on, and honestly, really likes watching you chase this Google dream, Pragya. ✨
          </p>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-30" />
      </div>
    </section>
  );
}
