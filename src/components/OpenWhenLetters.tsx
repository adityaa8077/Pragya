'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface EncryptedNote {
  code: string;
  trigger: string;
  title: string;
  subtitle: string;
  photo: string;
  content: string[];
  closingHint: string;
}

const notes: EncryptedNote[] = [
  {
    code: 'Note I • Patience',
    trigger: 'Exhausting Evenings',
    title: 'Open When The Grind Feels Exhausting',
    subtitle: 'For quiet evenings when long hours weigh heavy',
    photo: '/images/pragya/pragya-12.jpeg',
    content: [
      "Step back from the screen for a little while, Pragya. Even the finest minds need quiet air after hours of relentless focus.",
      "One stubborn puzzle never diminishes everything you have already mastered. Let your eyes rest, breathe unhurriedly, and trust your remarkable intuition — clarity always returns gently after rest.",
      "The grace and patience you bring to demanding work are genuinely rare. Tomorrow's clarity will make tonight's fatigue feel remarkably small."
    ],
    closingHint: 'Rest your eyes for a little while — brilliance blooms even in stillness.',
  },
  {
    code: 'Note II • Ambition',
    trigger: 'Big Goals Ahead',
    title: 'Open When Google Prep Feels Heavy',
    subtitle: 'Chasing an extraordinary dream with quiet dignity',
    photo: '/images/pragya/pragya-24.jpeg',
    content: [
      "Aspiring to stand among the premier cybersecurity minds at Google was never meant to feel effortless — meaningful horizons always demand deeper courage.",
      "Remember why your heart chose this path: your intellect was shaped for safeguarding complex worlds and seeing subtleties others overlook. You are not chasing an impossible dream; you are preparing for where you naturally belong.",
      "Mountain View will be extraordinarily fortunate to welcome someone blessed with your composure, integrity, and quiet brilliance."
    ],
    closingHint: 'Future Googler poise — one deliberate step at a time. 🛡️',
  },
  {
    code: 'Note III • Confidence',
    trigger: 'Self-Doubt',
    title: 'Open When You Doubt How Remarkable You Are',
    subtitle: 'Silencing self-doubt with plain honesty',
    photo: '/images/pragya/pragya-36.jpeg',
    content: [
      "Whenever a quiet whisper of doubt tries to rattle your confidence, remember this simple truth: you are genuinely extraordinary, Pragya.",
      "The clarity with which you untangle complex problems, catch unseen nuances, and carry yourself with effortless warmth is not accidental — it reflects rare intellect paired with real heart.",
      "You never have to be infallible every hour of every day to deserve admiration. Even on your quietest mornings, your light stands apart."
    ],
    closingHint: 'Trust how far you have come — you shine far brighter than you realize.',
  },
  {
    code: 'Note IV • Radiance',
    trigger: 'Quick Smile',
    title: 'Open When You Need a Quick Smile',
    subtitle: 'A bright reminder (and a gentle hint)',
    photo: '/images/pragya/pragya-48.jpeg',
    content: [
      "It is genuinely endearing how unaware you seem of how easily your smile transforms the atmosphere of an entire room.",
      "The moment you laugh whole-heartedly or speak passionately about what drives you, even an ordinary afternoon suddenly feels noticeably lighter.",
      "So pause everything for a fleeting minute and wear that smile — consider it my favorite weakness, effortless and undefeated."
    ],
    closingHint: 'Perhaps that hint was not entirely subtle — though completely worthwhile if you smiled. ✨',
  },
  {
    code: 'Note V • Triumph',
    trigger: 'New Win',
    title: 'Open When You Hit a New Milestone',
    subtitle: 'Celebrated breakthroughs and quiet victories',
    photo: '/images/pragya/pragya-62.jpeg',
    content: [
      "Another milestone gracefully conquered, Pragya — savor every second of pride you have rightly earned.",
      "Because you carry your accomplishments quietly without seeking applause, let someone else say it loudly: watching you soar closer to Google Security is genuinely inspiring.",
      "Keep claiming every summit ahead with that radiant confidence."
    ],
    closingHint: 'Applauding louder than you may even realize. 🎉🛡️',
  },
  {
    code: 'Note VI • Warmth',
    trigger: 'Rooting For You',
    title: "Open When You Wonder Who's Rooting Hardest",
    subtitle: 'Between thoughtful conversations and quiet admiration',
    photo: '/images/pragya/pragya-78.jpeg',
    content: [
      "In case it ever felt understated: you always have someone steadfastly in your corner, Pragya — on celebratory days and ordinary, exhausting evenings alike.",
      "It goes well beyond admiring your cybersecurity ambition toward Google. It is your gentle kindness, the effortless humor you carry, and simply how wonderful every conversation feels around you.",
      "Cheering for your happiness has become the most natural habit imaginable."
    ],
    closingHint: 'Quietly yours in encouragement — and yes, the card below belongs to this thought. ✨',
  },
];

interface OpenWhenLettersProps {
  onConfessionOpen: () => void;
}

export default function OpenWhenLetters({ onConfessionOpen }: OpenWhenLettersProps) {
  const [activeLetter, setActiveLetter] = useState<number | null>(null);

  useEffect(() => {
    if (activeLetter === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLetter(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLetter]);

  return (
    <section
      id="open-when"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#141414] via-[#0f0e0e] to-[#141414] overflow-hidden"
    >
      {/* Subtle Ambient Portrait Backdrop across the Letters Section */}
      <Image
        src="/images/pragya/pragya-19.jpeg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-[0.06] blur-sm pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/85 via-transparent to-[#141414]/90 pointer-events-none" />

      {/* Subtle Nocturne & Amber glows */}
      <div className="absolute top-20 left-1/4 w-[420px] h-[420px] bg-[#D4AF37]/[0.05] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[380px] h-[380px] bg-[#B76E79]/[0.06] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <div className="text-center mb-12 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.25)] font-playfair text-[10px] sm:text-xs tracking-[0.25em] text-[#D4AF37] uppercase mb-4"
          >
            <span>✉️</span>
            <span>Thoughtful Notes • For Pragya</span>
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0 }}
            className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 gold-gradient tracking-wide"
          >
            Open When... • Words of Encouragement &amp; Hints
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.85 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 1.0 }}
            className="font-cormorant text-lg sm:text-xl md:text-2xl text-[#F5F2E8]/75 italic max-w-2xl mx-auto px-2"
          >
            &quot;Six warm reflections for the days you chase big dreams — followed by one card that sets subtlety aside.&quot;
          </motion.p>
          <div className="w-[80px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-5 sm:mt-6" />
        </div>

        {/* 6 Nocturne & Amber Encrypted Note Cards with Photo Backgrounds */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {notes.map((note, idx) => (
            <motion.button
              type="button"
              key={note.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveLetter(idx)}
              className="group relative cursor-pointer min-h-[225px] w-full text-left rounded-2xl bg-[#161414] backdrop-blur-[16px] border border-[rgba(212,175,55,0.25)] hover:border-[rgba(212,175,55,0.5)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.1)] hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85),0_0_28px_-2px_rgba(212,175,55,0.22)] flex flex-col justify-between p-5 sm:p-6 overflow-hidden transition-all duration-300"
            >
              {/* Pragya Portrait Background */}
              <Image
                src={note.photo}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-[center_20%] opacity-35 group-hover:opacity-50 scale-105 group-hover:scale-100 transition-all duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121010]/95 via-[#151212]/78 to-[#151212]/55 pointer-events-none" />

              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity z-10" />

              <div className="space-y-2.5 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-playfair text-[11px] tracking-[0.14em] text-[#D4AF37]/90 uppercase">
                    {note.code}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]/60 group-hover:bg-[#F4A0A0] transition-colors" />
                </div>

                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug drop-shadow-sm">
                  {note.title}
                </h3>

                <p className="font-cormorant text-sm text-[#F4A0A0]/90 italic leading-snug">
                  {note.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-[rgba(212,175,55,0.18)] relative z-10">
                <span className="font-cormorant italic text-sm text-[#F5F2E8]/75 group-hover:text-[#F5F2E8] transition-colors tracking-wide">
                  Open Note →
                </span>
                <div className="w-8 h-8 rounded-full bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.35)] group-hover:border-[#D4AF37] flex items-center justify-center text-xs text-[#D4AF37] group-hover:scale-110 transition-all duration-300">
                  ✦
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* ═══════ THE 7TH CARD — MAIN LETTER TRIGGER WITH BEST ONES BG ═══════ */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1.0 }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <motion.button
            type="button"
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            onClick={onConfessionOpen}
            className="group relative cursor-pointer w-full max-w-xl rounded-2xl bg-[#161314] backdrop-blur-[16px] border border-[rgba(212,175,55,0.32)] hover:border-[rgba(212,175,55,0.6)] shadow-[0_14px_38px_-8px_rgba(0,0,0,0.8),0_0_28px_-2px_rgba(183,110,121,0.22)] hover:shadow-[0_18px_46px_-8px_rgba(0,0,0,0.9),0_0_38px_-2px_rgba(244,160,160,0.32)] flex flex-col items-center justify-between p-7 sm:p-9 overflow-hidden transition-all duration-300 text-center"
          >
            {/* Best Ones Portrait Background */}
            <Image
              src="/images/pragya/best-1.jpeg"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 640px) 100vw, 576px"
              className="object-cover object-[center_20%] opacity-40 group-hover:opacity-55 scale-105 group-hover:scale-100 transition-all duration-700 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141012]/95 via-[#181214]/76 to-[#141012]/55 pointer-events-none" />

            {/* Soft warm-gold & rose-blush pulsing aura */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/12 via-transparent to-[#D4AF37]/12 pointer-events-none"
              animate={{ opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F4A0A0]/70 to-transparent z-10" />

            <span className="font-playfair text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#D4AF37] mb-3 relative z-10">
              For Pragya • A Candid Note ✨
            </span>

            <h3 className="font-playfair text-xl sm:text-2xl md:text-3xl font-bold text-[#F4A0A0] group-hover:text-[#F5F2E8] transition-colors duration-300 relative z-10 leading-snug drop-shadow-sm">
              Open If You Caught The Subtle Hint... 👀
            </h3>

            <div className="flex justify-center items-center py-5 relative z-10">
              <motion.div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#B76E79]/40 to-[#D4AF37]/30 border border-[rgba(212,175,55,0.5)] flex items-center justify-center shadow-[0_0_24px_rgba(183,110,121,0.35)] relative backdrop-blur-sm"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-xl sm:text-2xl select-none">🛡️✨</span>
              </motion.div>
            </div>

            <span className="font-cormorant text-base sm:text-lg italic text-[#F5F2E8]/85 tracking-wide block relative z-10 border-t border-[rgba(212,175,55,0.22)] pt-3 w-full group-hover:text-[#F4A0A0] transition-colors duration-300">
              &quot;Not a heavy letter — just something honest.&quot;
            </span>
          </motion.button>
        </motion.div>

        {/* Sleek Nocturne & Amber Encrypted Note Modal with Photo Background */}
        <AnimatePresence>
          {activeLetter !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLetter(null)}
              className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.93, y: 18 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.93, y: 18 }}
                transition={{ type: 'spring', damping: 24, stiffness: 230 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg rounded-2xl bg-[#181616] backdrop-blur-[24px] border border-[rgba(212,175,55,0.38)] shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_36px_rgba(212,175,55,0.18)] text-[#F5F2E8] p-6 sm:p-9 relative flex flex-col justify-between max-h-[85vh] overflow-y-auto overflow-x-hidden cursor-default"
              >
                {/* Background Photo inside Opened Note */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                  <Image
                    src={notes[activeLetter].photo}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 640px) 100vw, 512px"
                    className="object-cover object-[center_20%] opacity-25"
                  />
                  <div className="absolute inset-0 bg-[rgba(18,16,16,0.78)]" />
                </div>

                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent z-10" />

                <button
                  type="button"
                  onClick={() => setActiveLetter(null)}
                  className="absolute top-4 right-4 z-20 text-[#F5F2E8]/70 hover:text-[#D4AF37] bg-[rgba(20,20,20,0.8)] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(212,175,55,0.5)] rounded-full w-9 h-9 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close Note"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="relative z-10 border-b border-[rgba(212,175,55,0.22)] pb-4 mb-5 pr-10">
                  <span className="font-playfair text-[11px] tracking-[0.18em] text-[#D4AF37] uppercase block mb-1.5">
                    {notes[activeLetter].code} • Written for Pragya
                  </span>
                  <h4 className="font-playfair text-xl sm:text-2xl font-bold text-[#F5F2E8]">
                    {notes[activeLetter].title}
                  </h4>
                  <p className="font-cormorant text-sm sm:text-base text-[#F4A0A0]/90 italic mt-1">
                    {notes[activeLetter].subtitle}
                  </p>
                </div>

                <div className="relative z-10 space-y-4 font-inter text-sm sm:text-base text-[#F5F2E8]/95 leading-relaxed flex-1 py-1">
                  {notes[activeLetter].content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                <div className="relative z-10 border-t border-[rgba(212,175,55,0.22)] pt-5 mt-6 text-center space-y-2">
                  <p className="font-cormorant text-base sm:text-lg text-[#F4A0A0] italic">
                    &quot;{notes[activeLetter].closingHint}&quot;
                  </p>
                  <span className="font-playfair text-[11px] tracking-[0.16em] uppercase text-[#D4AF37]/80 block">
                    🛡️ Cheering for Google&apos;s Future Security Star ✨
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="section-divider max-w-xl mx-auto my-12 sm:my-16 opacity-25" />
      </div>
    </section>
  );
}
