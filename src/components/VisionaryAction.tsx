'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const highlights = [
  {
    code: 'First Reflection',
    label: 'Always Ten Steps Ahead',
    detail: 'Anticipating complexities and hidden edge cases long before anyone else thinks to ask.',
  },
  {
    code: 'Second Reflection',
    label: 'Brilliance Without Pride',
    detail: 'Remarkably accomplished, yet grounded enough to make every person around you feel heard and valued.',
  },
  {
    code: 'Third Reflection',
    label: 'Effortless Elegance',
    detail: 'Hard not to notice how naturally you turn demanding standards into quiet, memorable poise.',
  },
];

export default function VisionaryAction() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="visionary-action"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#141414] via-[#171415] to-[#141414] overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 55, 0.07) 0%, rgba(183, 110, 121, 0.05) 45%, transparent 72%)',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1 }}
          className="space-y-8 sm:space-y-10"
        >
          <span className="font-playfair text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase block">
            Precision &amp; Poise • In Motion
          </span>

          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#D4AF37] via-[#F4A0A0] to-[#F5F2E8] bg-clip-text text-transparent">
            Sharp Mind, Effortless Grace
          </h2>

          <div className="relative rounded-2xl p-7 sm:p-10 md:p-14 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] max-w-3xl mx-auto transition-all duration-500 overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-70" />

            <p className="font-cormorant text-xl sm:text-2xl md:text-3xl text-[#F5F2E8] italic leading-relaxed mb-8">
              &quot;Most people choose between being fiercely bright or effortlessly kind.
              <br className="hidden sm:inline" /> Somehow, Pragya, you weave both into your very nature.&quot;
            </p>

            <div className="space-y-5 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/85 leading-relaxed text-left">
              <p>
                Notice how seamlessly you reason through complex cybersecurity problems: you are always thinking several moves ahead. Where a subtle flaw might linger, how a system should be fortified, and what endures under scrutiny — your intellect moves with serene, unhurried clarity.
              </p>
              <p>
                Yet the moment you step back and smile, none of that intensity clouds your warmth. Instead, there is easy laughter, gentle sincerity, and a comforting grace that puts every person in the room at ease.
              </p>
              <p>
                Consider it an honest admission rather than a secret: admiring your drive toward Google is effortless, yet catching myself smiling whenever you are around is the true delight.
              </p>

              <p className="text-[#D4AF37] font-semibold text-center text-lg sm:text-2xl font-playfair italic pt-3">
                Ten steps ahead in every endeavor — and quietly unforgettable to me. ✨🛡️
              </p>
            </div>

            {/* Three Mini Trait Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-7 border-t border-[rgba(212,175,55,0.16)] text-left">
              {highlights.map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl p-4 bg-[rgba(20,20,20,0.55)] border border-[rgba(212,175,55,0.16)] hover:border-[rgba(244,160,160,0.38)] transition-colors duration-300"
                >
                  <span className="font-cormorant italic text-xs tracking-wider text-[#F4A0A0] block mb-1">
                    {item.code}
                  </span>
                  <h3 className="font-playfair text-base font-bold text-[#D4AF37] mb-1">
                    {item.label}
                  </h3>
                  <p className="font-inter text-xs text-[#F5F2E8]/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-14 opacity-25" />
      </div>
    </section>
  );
}
