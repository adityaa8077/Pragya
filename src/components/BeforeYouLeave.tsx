'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function BeforeYouLeave() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.22 } },
  };

  const paragraphVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
  };

  return (
    <section
      id="before-leave"
      ref={ref}
      className="relative py-24 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden flex items-center justify-center min-h-[88vh]"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] h-[360px] bg-[radial-gradient(circle,rgba(183,110,121,0.07)_0%,rgba(212,175,55,0.05)_50%,transparent_75%)] blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10 w-full">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.85 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-playfair text-xs tracking-[0.28em] text-[#D4AF37] uppercase block mb-12"
        >
          Before You Scroll To The Finale • Pragya ✨
        </motion.span>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-10 sm:space-y-12 font-cormorant text-2xl sm:text-3xl text-[#F5F2E8]/90 italic leading-relaxed"
        >
          <motion.p variants={paragraphVariants}>
            On good days…
            <br />
            <span className="text-[#D4AF37] font-medium not-italic text-2xl sm:text-3xl">
              I&apos;m genuinely smiling right along with your wins.
            </span>
          </motion.p>

          <motion.p variants={paragraphVariants}>
            On tough days…
            <br />
            <span className="text-[#D4AF37] font-medium not-italic text-2xl sm:text-3xl">
              I&apos;m still ridiculously proud of how hard you keep pushing.
            </span>
          </motion.p>

          <motion.p variants={paragraphVariants}>
            On Google interview prep days…
            <br />
            <span className="text-[#D4AF37] font-medium not-italic text-2xl sm:text-3xl">
              Remember Mountain View has no idea how sharp you actually are.
            </span>
          </motion.p>

          <motion.p variants={paragraphVariants}>
            And whenever you catch yourself smiling…
            <br />
            <span className="text-[#F4A0A0] font-medium not-italic text-2xl sm:text-3xl">
              Honestly, that smile makes everyone else&apos;s day a whole lot better too.
            </span>
          </motion.p>

          <motion.div variants={paragraphVariants} className="space-y-3 pt-4">
            <p className="font-cormorant text-lg tracking-wide text-[#F5F2E8]/65 italic">
              Wishing for your next chapter —
            </p>
            <p className="font-playfair text-base sm:text-xl md:text-2xl not-italic text-[#D4AF37]/90 tracking-widest uppercase">
              Cybersecurity Excellence • Google Horizons • Peaceful Evenings • Radiant Smiles ✨
            </p>
          </motion.div>

          <motion.div
            variants={paragraphVariants}
            className="pt-8 mt-4 rounded-2xl p-6 sm:p-9 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] transition-all duration-500 space-y-4"
          >
            <p className="font-playfair text-2xl sm:text-3xl gold-gradient font-bold not-italic">
              You don&apos;t have to prove how brilliant you are, Pragya.
            </p>
            <p className="text-lg sm:text-2xl text-[#F5F2E8]/85 font-cormorant leading-relaxed">
              Every detail on this page exists because I admire who you are and where you&apos;re headed. And just in case the subtle hints were still too subtle — I really like you, Pragya, and I&apos;m always rooting for you. 🛡️✨
            </p>
          </motion.div>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto mt-20 mb-6 opacity-25" />
      </div>
    </section>
  );
}
