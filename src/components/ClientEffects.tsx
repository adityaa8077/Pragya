'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ClientEffects() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);
  const [showIdleToast, setShowIdleToast] = useState(false);

  // Subtle Amber Cursor (Desktop only)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ||
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0)
      );
    };
    checkMobile();
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Idle Toast after 5 minutes of inactivity
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const resetTimer = () => {
      setShowIdleToast(false);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setShowIdleToast(true);
      }, 5 * 60 * 1000);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, []);

  // Auto-hide Idle Toast after 6 seconds
  useEffect(() => {
    if (showIdleToast) {
      const hideTimer = setTimeout(() => {
        setShowIdleToast(false);
      }, 6000);
      return () => clearTimeout(hideTimer);
    }
  }, [showIdleToast]);

  // DevTools Easter Egg for Pragya
  useEffect(() => {
    console.log(
      "%cPragya ✦ — Future Cybersecurity Expert @ Google 🛡️\nEvery pixel here was crafted for your brilliance, your late-night focus, and that unmistakable smile. (Not-so-subtle hint: I really like you, Pragya.) — Aditya",
      "color: #D4AF37; font-size: 15px; font-weight: bold; font-family: 'Playfair Display', serif; text-shadow: 0 0 6px rgba(212,175,55,0.4);"
    );
  }, []);

  return (
    <>
      {/* Subtle Amber Glow Cursor (Desktop) */}
      {!isMobile && (
        <motion.div
          className="fixed w-7 h-7 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 pointer-events-none z-[150] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center shadow-[0_0_14px_rgba(212,175,55,0.32)]"
          animate={{
            x: cursorPos.x,
            y: cursorPos.y,
          }}
          transition={{
            type: 'spring',
            damping: 30,
            stiffness: 320,
            mass: 0.45,
          }}
          aria-hidden="true"
        >
          <span className="text-[11px] text-[#D4AF37] leading-none drop-shadow-[0_0_6px_rgba(212,175,55,0.75)]">
            ✦
          </span>
        </motion.div>
      )}

      {/* Idle Toast */}
      <AnimatePresence>
        {showIdleToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[55] bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] px-6 py-3 rounded-full text-[#F5F2E8]/85 text-sm italic font-cormorant tracking-wide shadow-[0_12px_32px_rgba(0,0,0,0.65)] text-center transition-colors"
          >
            &quot;Still here whenever you take a break from securing the cloud.&quot;
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
