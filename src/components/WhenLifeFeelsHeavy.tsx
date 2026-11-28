'use client';

import { motion } from 'framer-motion';

export default function WhenLifeFeelsHeavy() {
  return (
    <section
      id="life-heavy"
      className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Subtle Nocturne & Amber ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[400px] bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,rgba(183,110,121,0.05)_45%,transparent_75%)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <div
          className="w-full max-w-xl mx-auto border-t border-[rgba(212,175,55,0.2)] pt-12 sm:pt-16 mb-10 sm:mb-12"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="font-playfair text-[10px] sm:text-xs tracking-[0.28em] text-[#D4AF37] uppercase block mb-3">
            A Calm Haven • Late-Night Encouragement 🛡️
          </span>
          <p className="font-cormorant text-2xl sm:text-3xl text-[#F4A0A0] italic">
            &quot;If you&apos;re reading this after an exhausting study session, exam, or interview round, Pragya — take a moment right here.&quot;
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.0, delay: 0.15 }}
          className="rounded-3xl p-7 sm:p-10 md:p-14 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_16px_42px_-8px_rgba(0,0,0,0.8),0_0_28px_-2px_rgba(212,175,55,0.12)] relative text-center md:text-left transition-all duration-500"
        >
          <div className="space-y-6 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/90 leading-relaxed">
            <p className="font-cormorant text-xl sm:text-2xl text-[#F5F2E8]/75 italic mb-6">
              Perhaps today demanded too many hours, too many difficult questions, and relentless mental focus all at once.
              <br />
              Perhaps you carried every pressure quietly without letting anyone notice how tired you were.
              <br />
              Perhaps a tough afternoon tempted you to doubt just how extraordinary you truly are.
            </p>

            <p className="font-playfair text-xl text-[#D4AF37] font-semibold italic border-l-2 border-[#D4AF37]/50 pl-4 py-1 text-left my-6">
              Set the work aside for a moment. Breathe deeply. Read this.
            </p>

            <p>
              Nobody gets to Google Security by having easy days every single week. The nights where things feel heavy are usually the exact nights where real resilience is being built — and watching how steadily you handle pressure, Pragya, is genuinely impressive.
            </p>

            <p>
              Your brilliance — the thing that makes you impossible to overlook —{' '}
              <span className="text-[#D4AF37] font-semibold">
                has never depended on getting every single problem right on the first try
              </span>
              .
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-y border-[rgba(212,175,55,0.16)] py-6 my-6 text-left">
              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✦</span>
                <p>
                  It lives in <span className="text-[#D4AF37] font-medium">your sharp analytical mind</span>.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✦</span>
                <p>
                  In <span className="text-[#D4AF37] font-medium">your quiet grit at 1 a.m.</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✦</span>
                <p>
                  In the <span className="text-[#D4AF37] font-medium">calm grace you carry under stress</span>.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✦</span>
                <p>
                  In <span className="text-[#F4A0A0] font-medium">the warmth and kindness behind it all</span>.
                </p>
              </div>
            </div>

            <p>
              One tough test, one tricky vulnerability, or one exhausting evening can&apos;t take any of that away from you.
            </p>

            <p>
              Whenever the grind feels heavier than usual, remember you don&apos;t have to carry it silently.
            </p>

            <div className="pt-7 text-center border-t border-[rgba(212,175,55,0.14)] mt-8 space-y-2.5">
              <p className="font-playfair text-xl sm:text-2xl gold-gradient font-bold">
                Someone completely believes in your Google dream, Pragya.
              </p>
              <p className="font-playfair text-xl sm:text-2xl text-[#F4A0A0] font-bold">
                And someone is always quietly in your corner — cheering harder than you think.
              </p>
              <p className="font-cormorant text-lg sm:text-xl text-[#F5F2E8]/75 italic pt-2">
                Rest tonight. Tomorrow, Mountain View gets a little closer. 🛡️✨
              </p>
            </div>
          </div>
        </motion.div>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-25" />
      </div>
    </section>
  );
}
