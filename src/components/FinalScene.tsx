'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import confetti from 'canvas-confetti';

interface FinalSceneProps {
  onInViewChange: (inView: boolean) => void;
  onPlayWhatsAppAudio?: () => void;
}

interface VisualizerBar {
  id: number;
  heights: number[];
  duration: number;
  delay: number;
}

const DEFAULT_BARS: VisualizerBar[] = Array.from({ length: 10 }, (_, idx) => ({
  id: idx,
  heights: [24, 68, 38, 86, 44, 72, 24],
  duration: 0.9 + (idx % 4) * 0.14,
  delay: idx * 0.06,
}));

export default function FinalScene({ onInViewChange, onPlayWhatsAppAudio }: FinalSceneProps) {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [stage, setStage] = useState(0);
  const [bars, setBars] = useState<VisualizerBar[]>(DEFAULT_BARS);

  const hasTriggeredRef = useRef(false);
  const onInViewChangeRef = useRef(onInViewChange);
  const onPlayAudioRef = useRef(onPlayWhatsAppAudio);

  useEffect(() => {
    onInViewChangeRef.current = onInViewChange;
    onPlayAudioRef.current = onPlayWhatsAppAudio;
  }, [onInViewChange, onPlayWhatsAppAudio]);

  // Generate organic randomized bar height sequences on client mount
  useEffect(() => {
    const generated: VisualizerBar[] = Array.from({ length: 10 }, (_, idx) => {
      const start = Math.round(18 + Math.random() * 20);
      return {
        id: idx,
        heights: [
          start,
          Math.round(55 + Math.random() * 45),
          Math.round(25 + Math.random() * 35),
          Math.round(65 + Math.random() * 35),
          Math.round(22 + Math.random() * 40),
          Math.round(50 + Math.random() * 48),
          start,
        ],
        duration: 0.75 + Math.random() * 0.65,
        delay: Math.random() * 0.35,
      };
    });
    setBars(generated);
  }, []);

  const triggerFinaleConfetti = useCallback(() => {
    const palette = ['#D4AF37', '#FFB347', '#B76E79', '#F4A0A0', '#F5F2E8'];

    confetti({
      particleCount: 90,
      spread: 100,
      origin: { y: 0.55 },
      colors: palette,
      disableForReducedMotion: true,
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 65,
        origin: { x: 0.05, y: 0.65 },
        colors: palette,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 65,
        origin: { x: 0.95, y: 0.65 },
        colors: palette,
        disableForReducedMotion: true,
      });
    }, 300);
  }, []);

  useEffect(() => {
    if (!inView || hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    onInViewChangeRef.current(true);
    onPlayAudioRef.current?.();
    setStage(2);
    triggerFinaleConfetti();

    const t3 = setTimeout(() => setStage(3), 1000);
    return () => clearTimeout(t3);
  }, [inView, triggerFinaleConfetti]);

  const handleAudioReplay = () => {
    onPlayWhatsAppAudio?.();
    triggerFinaleConfetti();
  };

  return (
    <div
      ref={ref}
      id="final-scene"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 bg-gradient-to-b from-[#141414] via-[#1c0c13] to-[#0a0407] text-center select-none overflow-hidden py-24 sm:py-32"
    >
      {/* Nocturne & Amber + Rose Gold Atmospheric Lighting (No Sunflower Rain) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(183,110,121,0.18),rgba(212,175,55,0.06),transparent_70%)] pointer-events-none z-0 blur-3xl" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[420px] bg-[#B76E79]/15 blur-[150px] pointer-events-none rounded-full" />

      {/* Main Closing Showcase */}
      <div className="relative z-10 max-w-5xl mx-auto space-y-10 sm:space-y-12 w-full">
        {/* Stage 2: Her Best Photo + Highlighted Shayari Showcase */}
        <AnimatePresence>
          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative flex flex-col items-center justify-center space-y-8"
            >
              {/* Subtle Static Ambient Glow */}
              <div
                className="absolute w-[320px] sm:w-[580px] md:w-[760px] h-[240px] sm:h-[320px] rounded-full bg-gradient-to-r from-[#B76E79]/15 via-[#F4A0A0]/10 to-[#D4AF37]/15 blur-3xl -z-10 pointer-events-none"
              />

              {/* Eyebrow */}
              <div className="space-y-2">
                <span className="font-playfair text-xs sm:text-sm tracking-[0.28em] uppercase text-[#F4A0A0] font-semibold block">
                  A Thought Kept For Last • For Pragya ✨
                </span>
                <h2 className="font-playfair font-bold text-3xl sm:text-5xl md:text-6xl tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#F5F2E8] to-[#F4A0A0] bg-clip-text text-transparent">
                  PRAGYA ✦
                </h2>
              </div>

              {/* Photo + Highlighted Shayari Dual Spotlight */}
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
                {/* Featured Portrait from `best ones` (best-3.jpeg) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="lg:col-span-5 relative mx-auto w-full max-w-sm group"
                >
                  <div className="relative w-full h-[380px] sm:h-[460px] rounded-3xl p-2.5 bg-[rgba(26,24,24,0.6)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.35)] group-hover:border-[rgba(244,160,160,0.65)] shadow-[0_16px_44px_-8px_rgba(0,0,0,0.85),0_0_30px_rgba(212,175,55,0.2)] transition-all duration-500">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#141414]">
                      <Image
                        src="/images/pragya/best-3.jpeg"
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover blur-md opacity-30 scale-110"
                      />
                      <Image
                        src="/images/pragya/best-3.jpeg"
                        alt="Pragya — In Aankhon Ki Nazrein Utarne Lage Hain"
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-contain p-1.5 transition-transform duration-700 group-hover:scale-[1.03]"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[rgba(26,24,24,0.88)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.4)] text-[11px] font-playfair tracking-[0.16em] uppercase text-[#D4AF37] whitespace-nowrap shadow-lg">
                    Effortlessly Captivating ✨
                  </span>
                </motion.div>

                {/* Simple, Calm Shayari Showcase Box */}
                <div
                  className="lg:col-span-7 relative rounded-2xl p-7 sm:p-10 md:p-12 bg-[rgba(24,20,22,0.72)] backdrop-blur-md border border-[rgba(212,175,55,0.22)] shadow-[0_16px_44px_rgba(0,0,0,0.65)] space-y-6 text-center"
                >
                  <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#D4AF37]/80">
                    Just For You
                  </p>

                  <blockquote className="font-inter not-italic text-xl sm:text-2xl md:text-[1.75rem] font-normal leading-[1.9] tracking-normal text-[#F5F2E8]/95">
                    देखते न थे इन आँखों का फैला काजल,
                    <br />
                    अब ज़ुल्फ़ें सँवारने लगे हैं,
                    <br />
                    और जब से देखा है इन आँखों ने तुम्हें,
                    <br />
                    तब से हम इन आँखों की नज़रें उतारने लगे हैं।
                  </blockquote>

                  <p className="font-cormorant text-base sm:text-lg text-[#F5F2E8]/75 italic max-w-xl mx-auto leading-relaxed pt-4 border-t border-[rgba(212,175,55,0.16)]">
                    &quot;Funny how someone who never cared for details suddenly starts noticing everything — and wishing every quiet blessing around you.&quot;
                  </p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2.5 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] px-5 py-2.5 rounded-full border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] transition-colors duration-300">
                <span className="font-playfair text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D4AF37]">
                  🛡️ Future Cybersecurity Expert @ Google • Quietly Cheering For You ✨
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stage 3: Audio Player & Grounded Closing (rendered in-flow to prevent layout shift) */}
        {stage >= 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 3 ? 1 : 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-6 pt-2"
          >
            {/* Audio Badge + 10-Bar Animated Audio Visualizer */}
            <button
              type="button"
              onClick={handleAudioReplay}
              className="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-3.5 rounded-2xl bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.18)] hover:scale-[1.03] transition-all duration-300 cursor-pointer"
              title="Tap to replay featured track & sparkle confetti"
            >
              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37] text-lg">
                  ✨
                </span>

                {/* 10-Bar Randomized Audio Visualizer */}
                <div
                  className="flex items-end gap-[3px] h-7 px-2.5 py-1 rounded-lg bg-[#141414]/70 border border-[rgba(212,175,55,0.2)]"
                  aria-hidden="true"
                >
                  {bars.map((bar) => (
                    <motion.span
                      key={bar.id}
                      animate={{
                        height: bar.heights.map((h) => `${h}%`),
                      }}
                      transition={{
                        duration: bar.duration,
                        delay: bar.delay,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }}
                      className="w-[3px] rounded-full bg-gradient-to-t from-[#B76E79] via-[#D4AF37] to-[#F4A0A0]"
                    />
                  ))}
                </div>
              </div>

              <div className="text-center sm:text-left">
                <p className="text-[11px] sm:text-xs text-[#D4AF37] font-semibold font-playfair tracking-wider flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span>🎵 Playing Shayari Track: In Aankhon Ka Kajal</span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/35 text-[#D4AF37]">
                    ▶ Play / Replay
                  </span>
                </p>
                <p className="text-[11px] text-[#F5F2E8]/75 italic mt-0.5">
                  Dedicated to the final shayari • Tap to play again ✨
                </p>
              </div>
            </button>

            {/* Grounded Closing */}
            <div className="pt-2 sm:pt-4 space-y-2.5">
              <p className="font-cormorant text-xl sm:text-2xl text-[#D4AF37] tracking-[0.06em] italic font-semibold">
                No pressure, only genuine admiration — go conquer Google, Pragya 🚀
              </p>

              <p className="font-inter text-xs text-[#F5F2E8]/55 tracking-widest leading-relaxed pt-1">
                Warm applause &amp; brightest wishes for the sharpest mind in the room ✨🛡️
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
