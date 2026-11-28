'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import confetti from 'canvas-confetti';

interface HeartbeatConfessionProps {
  isOpen: boolean;
  onClose: () => void;
  onFullLetterChange?: (isFullLetter: boolean) => void;
}

const hintLines = [
  {
    id: 'mind',
    text: "First off, watching how seriously you chase becoming a Cybersecurity Expert at Google — the late-night focus, the sharp instincts, the calm confidence — is honestly admirable.",
  },
  {
    id: 'aura',
    text: "Second, somehow you balance all that technical brilliance with the warmest, easiest smile and the best energy in any room.",
  },
  {
    id: 'hint',
    text: "If you haven't noticed yet, I remember the little details, cheer way too hard for every milestone you hit, and always look forward to talking to you.",
  },
  {
    id: 'honest',
    text: "Okay, subtle hints aside: I really enjoy having you around, and I honestly really like you, Pragya ✨",
    isHighlight: true,
  },
];

const carouselPhotos = [
  {
    src: '/images/pragya/best-1.jpeg',
    caption: 'Calm poise, sharp instincts, and a smile that steals the spotlight.',
  },
  {
    src: '/images/pragya/best-2.jpeg',
    caption: 'Future Cybersecurity Expert at Google — making hard work look effortless.',
  },
  {
    src: '/images/pragya/best-3.jpeg',
    caption: 'One of those frames you accidentally pause on longer than intended.',
  },
  {
    src: '/images/pragya/best-4.jpeg',
    caption: 'Zero-Trust mindset in the lab, warmest energy outside of it.',
  },
  {
    src: '/images/pragya/best-5.jpeg',
    caption: 'Mountain View has no idea how bright a star is headed their way. ✨',
  },
];

export default function HeartbeatConfession({
  isOpen,
  onClose,
  onFullLetterChange,
}: HeartbeatConfessionProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showFullCard, setShowFullCard] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [replySelected, setReplySelected] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      onFullLetterChange?.(showFullCard);
    } else {
      onFullLetterChange?.(false);
    }
  }, [isOpen, showFullCard, onFullLetterChange]);

  const fireSubtleConfetti = useCallback(() => {
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D4AF37', '#B76E79', '#F4A0A0', '#F5F2E8'],
      disableForReducedMotion: true,
    });
  }, []);

  // Reset & run fast progressive reveal on open
  useEffect(() => {
    if (!isOpen) {
      setVisibleCount(0);
      setShowFullCard(false);
      setCarouselIndex(0);
      setReplySelected(null);
      return;
    }

    setVisibleCount(1);
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setVisibleCount(2), 1150),
      setTimeout(() => setVisibleCount(3), 2350),
      setTimeout(() => setVisibleCount(4), 3600),
      setTimeout(() => setShowFullCard(true), 5200),
    ];

    return () => timers.forEach(clearTimeout);
  }, [isOpen]);

  // Carousel auto-cycle
  useEffect(() => {
    if (!showFullCard) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselPhotos.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [showFullCard]);

  // Escape key close
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handlePlayfulReply = (choice: string) => {
    setReplySelected(choice);
    fireSubtleConfetti();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden flex flex-col items-center justify-start bg-[#141414] text-[#F5F2E8] select-none"
      >
        {/* Best Ones Atmospheric Backdrop + Nocturne & Amber Glow */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <Image
            src={showFullCard ? carouselPhotos[carouselIndex].src : '/images/pragya/best-1.jpeg'}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover object-[center_20%] opacity-25 blur-[3px] transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/80 via-[#141414]/72 to-[#141414]/92" />
          <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(183,110,121,0.1)_0%,transparent_70%)] blur-3xl" />
        </div>

        {/* Top Pill Header */}
        <div className="fixed top-4 sm:top-6 left-0 right-0 z-30 flex items-center justify-center pointer-events-none px-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.28)] shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#F4A0A0] animate-pulse" />
            <span className="font-playfair text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
              A Quiet Hint For Pragya 🛡️✨
            </span>
          </div>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 sm:p-3 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] text-[#F5F2E8]/80 hover:text-[#D4AF37] hover:border-[rgba(212,175,55,0.6)] transition-all duration-300 cursor-pointer shadow-lg active:scale-95"
          aria-label="Close Quiet Hint"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* PHASE 1: Fast Clean Progressive Reveal with Immediate Skip */}
        {!showFullCard && (
          <div className="relative z-10 w-full max-w-3xl px-4 sm:px-6 py-24 flex flex-col items-center justify-center min-h-screen text-center">
            <div className="space-y-6 sm:space-y-7 max-w-2xl">
              {hintLines.slice(0, visibleCount).map((line) => (
                <motion.p
                  key={line.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={
                    line.isHighlight
                      ? 'font-playfair text-xl sm:text-3xl md:text-4xl font-bold text-[#F4A0A0] leading-snug pt-2 drop-shadow-[0_0_20px_rgba(244,160,160,0.35)]'
                      : 'font-cormorant text-xl sm:text-2xl md:text-3xl text-[#F5F2E8]/90 italic leading-relaxed'
                  }
                >
                  {line.text}
                </motion.p>
              ))}
            </div>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowFullCard(true)}
              className="mt-10 sm:mt-12 px-6 py-2.5 rounded-full bg-[rgba(26,24,24,0.65)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.35)] hover:border-[rgba(212,175,55,0.7)] text-xs font-inter tracking-[0.2em] uppercase text-[#D4AF37] hover:text-[#F5F2E8] cursor-pointer transition-all"
            >
              Skip to the honest note →
            </motion.button>
          </div>
        )}

        {/* PHASE 2: Nocturne & Amber Honest Note Card + Carousel + Admiration Portrait */}
        {showFullCard && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-4xl px-4 sm:px-6 py-20 sm:py-24 flex flex-col items-center space-y-10 sm:space-y-12"
          >
            {/* Header Title */}
            <div className="text-center space-y-2.5">
              <span className="font-playfair text-[11px] sm:text-xs tracking-[0.28em] text-[#D4AF37] uppercase block">
                With Genuine Admiration • For Pragya
              </span>
              <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold gold-gradient">
                A Quiet Hint For Pragya 🛡️✨
              </h2>
              <div className="w-[90px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-3" />
            </div>

            {/* Nocturne & Amber Glass Main Letter Card with Best Ones Background */}
            <div className="relative overflow-hidden w-full rounded-3xl p-5 sm:p-8 md:p-11 bg-[#181616] backdrop-blur-[16px] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(212,175,55,0.48)] shadow-[0_20px_55px_rgba(0,0,0,0.8),0_0_30px_rgba(212,175,55,0.14)] space-y-7 transition-all duration-500">
              {/* Best Ones Subtle Letter Card Background */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <Image
                  src="/images/pragya/best-3.jpeg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover object-[center_20%] opacity-20 blur-[1px]"
                />
                <div className="absolute inset-0 bg-[rgba(18,16,16,0.78)]" />
              </div>

              {/* Full Photo Carousel (Best Ones 1..5) */}
              <div className="relative z-10 space-y-3">
                <div className="relative w-full h-[340px] sm:h-[440px] md:h-[500px] rounded-2xl overflow-hidden bg-[#141414] border border-[rgba(212,175,55,0.25)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={carouselIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={carouselPhotos[carouselIndex].src}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(max-width: 768px) 100vw, 760px"
                        className="object-cover blur-md opacity-30 scale-110"
                      />
                      <Image
                        src={carouselPhotos[carouselIndex].src}
                        alt={`Pragya portrait ${carouselIndex + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 760px"
                        className="object-contain p-1.5"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 text-center">
                        <p className="inline-block px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-md border border-[rgba(212,175,55,0.25)] font-cormorant text-sm sm:text-lg text-[#F5F2E8] italic">
                          &quot;{carouselPhotos[carouselIndex].caption}&quot;
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() =>
                      setCarouselIndex(
                        (prev) => (prev - 1 + carouselPhotos.length) % carouselPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[rgba(26,24,24,0.75)] border border-[rgba(212,175,55,0.35)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCarouselIndex((prev) => (prev + 1) % carouselPhotos.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[rgba(26,24,24,0.75)] border border-[rgba(212,175,55,0.35)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ›
                  </button>
                </div>

                {/* Carousel Indicators */}
                <div className="flex items-center justify-center gap-2">
                  {carouselPhotos.map((photo, idx) => (
                    <button
                      type="button"
                      key={photo.src}
                      onClick={() => setCarouselIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === carouselIndex
                          ? 'w-7 bg-[#D4AF37]'
                          : 'w-2 bg-[#F5F2E8]/25 hover:bg-[#D4AF37]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* 4 Short Warm Lines */}
              <div className="relative z-10 space-y-4 font-inter text-sm sm:text-base md:text-lg text-[#F5F2E8]/90 leading-relaxed max-w-3xl mx-auto">
                <p>
                  I genuinely admire your drive toward becoming a Cybersecurity Expert at Google — the way you dig into Cloud Security, threat models, and late-night research without losing your warmth is rare.
                </p>
                <p>
                  And honestly? Beyond all the ambition, you make conversations effortless and turn ordinary days noticeably brighter just by showing up with that smile.
                </p>
                <div className="my-4 p-5 rounded-2xl bg-[rgba(183,110,121,0.12)] border border-[rgba(244,160,160,0.35)] text-center">
                  <p className="font-playfair text-lg sm:text-2xl text-[#F4A0A0] italic font-semibold leading-snug">
                    &quot;Okay, subtle hints aside: I really enjoy having you around, and I honestly really like you, Pragya ✨&quot;
                  </p>
                </div>
                <p className="text-center font-cormorant text-lg sm:text-xl text-[#D4AF37] italic">
                  Zero pressure, zero expectations — just an honest guy cheering hard for you on your way to Mountain View.
                </p>
              </div>

              {/* Low-Pressure Playful Response Buttons */}
              <div className="relative z-10 pt-4 border-t border-[rgba(212,175,55,0.18)] text-center space-y-4">
                <p className="font-playfair text-xs tracking-[0.2em] uppercase text-[#F5F2E8]/65">
                  Your move, Future Googler
                </p>

                {!replySelected ? (
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handlePlayfulReply('Haha, alright that made me smile 😊')}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-[rgba(212,175,55,0.14)] border border-[rgba(212,175,55,0.45)] hover:bg-[#D4AF37] hover:text-[#141414] text-[#D4AF37] font-inter font-medium text-sm transition-all cursor-pointer"
                    >
                      Haha, alright that made me smile 😊
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handlePlayfulReply("Google first, then let's grab coffee ☕")}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37] text-[#141414] font-inter font-semibold text-sm shadow-[0_0_24px_rgba(212,175,55,0.3)] hover:shadow-[0_0_32px_rgba(244,160,160,0.45)] transition-all cursor-pointer"
                    >
                      Google first, then let&apos;s grab coffee ☕
                    </motion.button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl mx-auto p-5 rounded-2xl bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.38)] space-y-2"
                  >
                    <p className="font-playfair text-lg sm:text-xl text-[#D4AF37] font-bold">
                      {replySelected}
                    </p>
                    <p className="font-cormorant text-base sm:text-lg text-[#F5F2E8]/90 italic">
                      {replySelected.includes('coffee')
                        ? "Deal! Go crush every Google Cybersecurity milestone first — coffee is officially on the roadmap. ☕🛡️✨"
                        : "Mission accomplished then. Now go conquer Google Security (and keep that smile going) ✨"}
                    </p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bottom Admiration Portrait from Best Ones (best-5.jpeg) */}
            <div className="w-full max-w-lg mx-auto space-y-4 text-center">
              <span className="font-playfair text-xs tracking-[0.22em] uppercase text-[#F4A0A0]/85 block">
                Rooting For You Every Step ✨
              </span>

              <div className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] hover:border-[rgba(212,175,55,0.55)] p-2.5 shadow-[0_18px_48px_rgba(0,0,0,0.85)] transition-all duration-500">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#141414]">
                  <Image
                    src="/images/pragya/best-5.jpeg"
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover blur-md opacity-30 scale-110"
                  />
                  <Image
                    src="/images/pragya/best-5.jpeg"
                    alt="Pragya — Genuine Admiration"
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-contain p-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 inset-x-4 text-center">
                    <p className="font-cormorant text-lg sm:text-xl text-[#F5F2E8] italic">
                      &quot;Brilliant mind, warm heart — easily my favorite person to cheer for.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Exit Action Button */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={onClose}
                className="px-8 sm:px-10 py-3.5 rounded-full bg-[rgba(26,24,24,0.8)] border border-[rgba(212,175,55,0.45)] hover:bg-[#D4AF37] hover:text-[#141414] text-[#D4AF37] font-inter font-semibold tracking-widest uppercase text-xs sm:text-sm shadow-lg transition-all duration-300 cursor-pointer active:scale-95"
              >
                Back to the Journey ✨
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
