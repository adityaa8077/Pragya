'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  loading?: boolean;
}

export default function LoadingScreen({ loading = true }: LoadingScreenProps) {
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9999] bg-[#141414] flex items-center justify-center px-4 overflow-hidden select-none"
          >
            {/* Ambient Nocturne & Amber Glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(212, 175, 55, 0.1) 0%, rgba(183, 110, 121, 0.05) 35%, rgba(20, 20, 20, 0) 70%)',
              }}
              aria-hidden="true"
            />

            {/* Glass Tier 1 Loading Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative z-10 flex flex-col items-center text-center px-8 py-10 sm:px-14 sm:py-12 rounded-3xl bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)] transition-colors duration-300 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)]"
            >
              {/* Pulsing Gold Crest / Shield-Heart SVG Animation */}
              <div className="relative mb-7 flex items-center justify-center w-24 h-24">
                <span className="pragya-crest-halo" aria-hidden="true" />
                <span className="pragya-crest-pulse" role="img" aria-label="Pulsing golden shield crest">
                  <svg
                    width="68"
                    height="68"
                    viewBox="0 0 48 48"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pragya-crest-svg"
                  >
                    <defs>
                      <linearGradient id="pragyaCrestGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D4AF37" />
                        <stop offset="45%" stopColor="#FFB347" />
                        <stop offset="78%" stopColor="#F4A0A0" />
                        <stop offset="100%" stopColor="#B76E79" />
                      </linearGradient>
                    </defs>
                    {/* Outer cyber-heraldic shield */}
                    <path
                      d="M24 4L8 10.5V22c0 10.2 6.8 19.6 16 22.8C33.2 41.6 40 32.2 40 22V10.5L24 4z"
                      fill="rgba(20, 20, 20, 0.85)"
                      stroke="url(#pragyaCrestGradient)"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    {/* Inner hairline shield */}
                    <path
                      d="M24 7.6L11.2 12.8V22c0 8.3 5.5 16 12.8 18.8C31.3 38 36.8 30.3 36.8 22v-9.2L24 7.6z"
                      fill="none"
                      stroke="rgba(212, 175, 55, 0.35)"
                      strokeWidth="1"
                      strokeLinejoin="round"
                    />
                    {/* Subtle heart emblem nested inside the shield */}
                    <path
                      fill="url(#pragyaCrestGradient)"
                      d="M24 30.6l-1.08-.96C19.05 26.15 16.6 23.85 16.6 21c0-2.2 1.72-3.9 3.92-3.9 1.25 0 2.46.58 3.48 1.52 1.02-.94 2.23-1.52 3.48-1.52 2.2 0 3.92 1.7 3.92 3.9 0 2.85-2.45 5.15-6.32 8.64L24 30.6z"
                    />
                  </svg>
                </span>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="font-playfair text-2xl sm:text-3xl font-semibold tracking-wider pragya-loading-text mb-2"
              >
                Preparing something thoughtful...
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="font-cormorant text-base sm:text-lg italic text-[#F5F2E8]/80 tracking-wide"
              >
                Made for Pragya • Future Google Cybersecurity Expert 🛡️
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .pragya-crest-pulse {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          animation: pragyaCrestBeat 1.6s ease-in-out infinite;
          transform-origin: center;
        }

        .pragya-crest-svg {
          filter: drop-shadow(0 0 18px rgba(212, 175, 55, 0.55))
            drop-shadow(0 0 32px rgba(183, 110, 121, 0.35));
          animation: pragyaCrestGlow 2.4s ease-in-out infinite alternate;
        }

        .pragya-crest-halo {
          position: absolute;
          width: 76px;
          height: 76px;
          border-radius: 9999px;
          border: 1px solid rgba(212, 175, 55, 0.45);
          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.18) 0%,
            rgba(244, 160, 160, 0.06) 60%,
            transparent 100%
          );
          animation: pragyaHaloPulse 1.6s ease-out infinite;
        }

        .pragya-loading-text {
          background: linear-gradient(90deg, #D4AF37 0%, #F5F2E8 35%, #F4A0A0 65%, #D4AF37 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: pragyaTextShimmer 3s linear infinite;
        }

        @keyframes pragyaCrestBeat {
          0%,
          100% {
            transform: scale(1);
          }
          20% {
            transform: scale(1.14);
          }
          38% {
            transform: scale(0.98);
          }
          54% {
            transform: scale(1.08);
          }
          76% {
            transform: scale(1);
          }
        }

        @keyframes pragyaCrestGlow {
          0% {
            filter: drop-shadow(0 0 14px rgba(212, 175, 55, 0.45))
              drop-shadow(0 0 28px rgba(183, 110, 121, 0.25));
          }
          100% {
            filter: drop-shadow(0 0 24px rgba(212, 175, 55, 0.8))
              drop-shadow(0 0 42px rgba(244, 160, 160, 0.45));
          }
        }

        @keyframes pragyaHaloPulse {
          0% {
            transform: scale(0.85);
            opacity: 0.75;
          }
          100% {
            transform: scale(1.55);
            opacity: 0;
          }
        }

        @keyframes pragyaTextShimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pragya-crest-pulse,
          .pragya-crest-svg,
          .pragya-crest-halo,
          .pragya-loading-text {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
