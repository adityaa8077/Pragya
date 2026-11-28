'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeOverlayProps {
  onEnter: () => void;
}

interface FloatingSparkle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  color: string;
  rotateStart: number;
}

const BACKGROUND_SPARKLES: FloatingSparkle[] = [
  { id: 1, left: '6%', size: 16, duration: 11, delay: 0, sway: 28, color: '#D4AF37', rotateStart: 15 },
  { id: 2, left: '14%', size: 12, duration: 13, delay: 1.4, sway: -22, color: '#B76E79', rotateStart: 45 },
  { id: 3, left: '23%', size: 18, duration: 10, delay: 2.8, sway: 32, color: '#F5F2E8', rotateStart: 90 },
  { id: 4, left: '34%', size: 14, duration: 14, delay: 0.8, sway: -26, color: '#F4A0A0', rotateStart: 120 },
  { id: 5, left: '45%', size: 13, duration: 12, delay: 3.5, sway: 20, color: '#D4AF37', rotateStart: 200 },
  { id: 6, left: '56%', size: 17, duration: 11.5, delay: 1.9, sway: -30, color: '#F4A0A0', rotateStart: 70 },
  { id: 7, left: '67%', size: 15, duration: 13.5, delay: 0.4, sway: 24, color: '#B76E79', rotateStart: 160 },
  { id: 8, left: '76%', size: 12, duration: 10.5, delay: 2.2, sway: -18, color: '#F5F2E8', rotateStart: 240 },
  { id: 9, left: '85%', size: 16, duration: 12.5, delay: 1.1, sway: 26, color: '#D4AF37', rotateStart: 30 },
  { id: 10, left: '93%', size: 14, duration: 11, delay: 3.1, sway: -24, color: '#B76E79', rotateStart: 300 },
  { id: 11, left: '19%', size: 11, duration: 15, delay: 4.2, sway: 18, color: '#F4A0A0', rotateStart: 110 },
  { id: 12, left: '81%', size: 13, duration: 14.5, delay: 4.8, sway: -22, color: '#D4AF37', rotateStart: 260 },
];

export default function WelcomeOverlay({ onEnter }: WelcomeOverlayProps) {
  const [shouldShow, setShouldShow] = useState<boolean>(true);
  const [visitCount, setVisitCount] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const visits = localStorage.getItem('pragya_visits');
    const count = visits ? parseInt(visits, 10) : 0;
    setVisitCount(count);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Canvas background golden dust motes & warm amber ambience
  useEffect(() => {
    if (!shouldShow) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      alpha: number;
      dx: number;
      dy: number;
      isRose: boolean;
    }> = [];

    for (let i = 0; i < 32; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.45 + 0.12,
        dx: (Math.random() - 0.5) * 0.22,
        dy: (Math.random() - 0.5) * 0.22,
        isRose: i % 4 === 0,
      });
    }

    let animationFrameId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#141414';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const radialGrad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        10,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.58
      );
      radialGrad.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
      radialGrad.addColorStop(0.5, 'rgba(183, 110, 121, 0.04)');
      radialGrad.addColorStop(1, 'rgba(20, 20, 20, 0)');
      ctx.fillStyle = radialGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        if (!reducedMotion) {
          p.x += p.dx;
          p.y += p.dy;
          if (p.x < 0 || p.x > canvas.width) p.dx = -p.dx;
          if (p.y < 0 || p.y > canvas.height) p.dy = -p.dy;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isRose
          ? `rgba(244, 160, 160, ${p.alpha})`
          : `rgba(212, 175, 55, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldShow, reducedMotion]);

  const handleEnter = () => {
    localStorage.setItem('pragya_visits', String(visitCount + 1));
    setShouldShow(false);
    onEnter();
  };

  return (
    <>
      <AnimatePresence>
        {shouldShow && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141414]/95 backdrop-blur-md text-[#F5F2E8] select-none px-4 overflow-hidden"
          >
            {/* Ambient Nocturne Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 z-0 w-full h-full pointer-events-none"
            />

            {/* Floating Golden Sparkles & Petals in Background */}
            {!reducedMotion && (
              <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden="true">
                {BACKGROUND_SPARKLES.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{
                      y: '-10vh',
                      x: 0,
                      opacity: 0,
                      rotate: item.rotateStart,
                    }}
                    animate={{
                      y: '112vh',
                      x: [0, item.sway, -item.sway * 0.6, item.sway * 0.4, 0],
                      opacity: [0, 0.6, 0.55, 0.45, 0],
                      rotate: [item.rotateStart, item.rotateStart + 180, item.rotateStart + 360],
                    }}
                    transition={{
                      duration: item.duration,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{ left: item.left }}
                    className="absolute top-0"
                  >
                    <svg
                      width={item.size}
                      height={item.size * 1.4}
                      viewBox="0 0 20 28"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 1C4 7 2 14 4 21C5.5 25 8 27 10 27C12 27 14.5 25 16 21C18 14 16 7 10 1Z"
                        fill={item.color}
                        fillOpacity="0.65"
                      />
                    </svg>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Central Nocturne & Amber Glass Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="relative z-10 text-center max-w-xl w-full flex flex-col items-center justify-center rounded-3xl px-6 py-8 sm:px-10 sm:py-11 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] transition-colors duration-500 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)]"
            >
              {/* Subtle Golden Shield-Sparkle Emblem */}
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        scale: [1, 1.14, 1, 1.08, 1],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-4 relative flex items-center justify-center"
              >
                <div className="absolute w-12 h-12 rounded-full bg-[#D4AF37]/20 blur-md" />
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  className="relative drop-shadow-[0_0_12px_rgba(212,175,55,0.65)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="pragyaWelcomeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="50%" stopColor="#F4A0A0" />
                      <stop offset="100%" stopColor="#B76E79" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M18 3L6 8v8.5c0 7.7 5.1 14.8 12 17.2 6.9-2.4 12-9.5 12-17.2V8L18 3z"
                    fill="rgba(20,20,20,0.75)"
                    stroke="url(#pragyaWelcomeGrad)"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    fill="url(#pragyaWelcomeGrad)"
                    d="M18 11.2l1.35 3.65 3.65 1.35-3.65 1.35L18 21.2l-1.35-3.65-3.65-1.35 3.65-1.35L18 11.2z"
                  />
                </svg>
              </motion.div>

              {/* Glowing Circular Frame with pragya-10.jpeg (After-Hours Glow, object-contain + blurred bg layer) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.7, ease: 'easeOut' }}
                className="relative mb-5 sm:mb-6"
              >
                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          opacity: [0.55, 0.9, 0.55],
                          scale: [0.98, 1.04, 0.98],
                        }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#D4AF37]/45 via-[#B76E79]/35 to-[#F4A0A0]/45 blur-lg pointer-events-none"
                />
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-[3px] bg-gradient-to-br from-[#D4AF37] via-[#B76E79] to-[#F4A0A0] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_28px_rgba(212,175,55,0.3)]">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141414]">
                    {/* Blurred ambient backdrop layer */}
                    <Image
                      src="/images/pragya/best-1.jpeg"
                      alt=""
                      fill
                      priority
                      aria-hidden="true"
                      sizes="180px"
                      className="object-cover blur-md opacity-30 scale-110"
                    />
                    {/* Foreground crisp full uncropped photo */}
                    <Image
                      src="/images/pragya/best-1.jpeg"
                      alt="Pragya — Featured Frame"
                      fill
                      priority
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-contain relative z-10"
                    />
                    <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#D4AF37]/30 pointer-events-none z-20" />
                  </div>
                </div>
              </motion.div>

              {/* Editorial Badge Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 mb-3 sm:mb-4 shadow-[0_0_16px_rgba(212,175,55,0.18)]"
              >
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-playfair font-medium">
                  Dedicated to Pragya • Future Google Cybersecurity Expert
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: 'easeOut' }}
                className="font-playfair text-3xl sm:text-5xl font-bold mb-3 tracking-widest bg-gradient-to-r from-[#D4AF37] via-[#F5F2E8] to-[#F4A0A0] bg-clip-text text-transparent"
              >
                Pragya ✦
              </motion.h1>

              {/* Subtitle & Warm Admiration Note */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 0.92, y: 0 }}
                transition={{ delay: 0.32, duration: 0.6, ease: 'easeOut' }}
                className="font-cormorant text-lg sm:text-2xl leading-relaxed italic text-[#F5F2E8]/90 mb-2 max-w-md px-2"
                style={{ fontFamily: 'var(--font-eb-garamond), var(--font-cormorant), serif' }}
              >
                A quiet corner crafted for Pragya — Future Cybersecurity Expert at Google
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.78, y: 0 }}
                transition={{ delay: 0.38, duration: 0.6, ease: 'easeOut' }}
                className="font-inter text-xs sm:text-sm text-[#F4A0A0]/85 mb-7 sm:mb-9 max-w-sm px-2"
              >
                Turn the music up, pause the late-night focus for a minute, and catch a few not-so-subtle hints along the way.
              </motion.p>

              {/* Step Inside CTA */}
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.44, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnter}
                className="relative px-9 sm:px-12 py-3.5 sm:py-4 rounded-full border border-[#D4AF37]/70 text-[#F5F2E8] font-inter tracking-[0.22em] uppercase text-xs sm:text-sm font-semibold overflow-hidden group cursor-pointer bg-[rgba(26,24,24,0.8)] shadow-[0_0_28px_rgba(212,175,55,0.38),0_12px_32px_-8px_rgba(0,0,0,0.75)] hover:shadow-[0_0_42px_rgba(212,175,55,0.65),0_12px_32px_-8px_rgba(0,0,0,0.85)] transition-shadow duration-300"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#141414] flex items-center gap-2.5">
                  <span>Step Inside ✨</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#FFB347] to-[#D4AF37] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom z-0" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!shouldShow && visitCount > 0 && (
        <div className="absolute top-16 sm:top-20 left-0 right-0 z-40 flex flex-col items-center justify-center pointer-events-none px-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-center"
          >
            <p className="font-cormorant text-xs sm:text-sm italic tracking-widest text-[#D4AF37]/85">
              Welcome back, Pragya ✦
            </p>
          </motion.div>
        </div>
      )}
    </>
  );
}
