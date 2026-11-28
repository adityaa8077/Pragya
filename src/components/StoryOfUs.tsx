'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { ALL_PRAGYA_PHOTOS, PhotoCategory, PragyaPhoto } from '@/data/pragyaPhotos';

type VaultFilter = 'all' | 'highlights' | PhotoCategory;

const FILTER_OPTIONS: ReadonlyArray<{ id: VaultFilter; label: string }> = [
  { id: 'all', label: 'All 87 Portraits (87)' },
  { id: 'highlights', label: 'Top Picks ✨ (16)' },
  { id: 'Elegance & Grace', label: 'Elegance & Grace' },
  { id: 'Candid Smiles', label: 'Candid Smiles' },
  { id: 'Focused & Ambitious', label: 'Focused & Ambitious' },
  { id: 'Golden Hour', label: 'Golden Hour' },
  { id: 'Festive Joy', label: 'Festive Joy' },
];

interface VaultCardProps {
  item: PragyaPhoto;
  idx: number;
  onOpen: (item: PragyaPhoto) => void;
}

function VaultCard({ item, idx, onOpen }: VaultCardProps) {
  const frameNumber = String(item.id).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min((idx % 8) * 0.04, 0.28),
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      onClick={() => onOpen(item)}
      className="group cursor-pointer rounded-xl p-3.5 pb-4 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:-translate-y-1.5 hover:shadow-[0_18px_42px_-8px_rgba(0,0,0,0.85),0_0_32px_-2px_rgba(212,175,55,0.25)] transition-all duration-300 flex flex-col justify-between"
    >
      {/* Photo Stage: blurred ambient layer + full uncropped object-contain */}
      <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#0d0c0c]/90 border border-[rgba(212,175,55,0.18)] group-hover:border-[rgba(212,175,55,0.45)] transition-colors duration-300">
        <Image
          src={item.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover blur-md opacity-30 scale-110 transition-transform duration-700 ease-out group-hover:scale-125 pointer-events-none"
        />
        <Image
          src={item.src}
          alt={`Pragya Frame #${frameNumber} — ${item.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.03] filter brightness-[0.97] group-hover:brightness-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent pointer-events-none" />

        {/* Frame Number Badge (#01..#87) */}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] text-[10px] text-[#D4AF37] font-inter tracking-wider">
          #{frameNumber}
        </span>

        {/* Top Pick / Tag Indicator */}
        {item.highlight ? (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full backdrop-blur-[16px] text-[10px] font-inter tracking-wide bg-[#B76E79]/30 border border-[#F4A0A0]/45 text-[#F4A0A0]">
            ✨ Top Pick
          </span>
        ) : (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full backdrop-blur-[16px] text-[10px] font-inter tracking-wide bg-[rgba(26,24,24,0.75)] border border-[rgba(212,175,55,0.22)] text-[#D4AF37]/90">
            {item.tag}
          </span>
        )}
      </div>

      {/* Card Footer */}
      <div className="pt-3.5 px-0.5 space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)] text-[10px] font-inter uppercase tracking-wider text-[#D4AF37]/90 truncate">
              {item.category}
            </span>
            <span className="text-[10px] font-inter text-[#B76E79] shrink-0">
              {item.tag}
            </span>
          </div>

          <h3 className="font-playfair text-base font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
            {item.title}
          </h3>

          <p className="font-cormorant text-xs sm:text-sm text-[#F5F2E8]/80 italic line-clamp-2 leading-snug">
            &quot;{item.caption}&quot;
          </p>
        </div>

        <p className="pt-2 border-t border-[rgba(212,175,55,0.14)] font-cormorant text-xs sm:text-sm text-[#F4A0A0]/90 italic line-clamp-2 leading-snug">
          ✦ {item.hint}
        </p>
      </div>
    </motion.article>
  );
}

export default function StoryOfUs() {
  const [activePhoto, setActivePhoto] = useState<PragyaPhoto | null>(null);
  const [filter, setFilter] = useState<VaultFilter>('all');

  const { ref: headerRef, inView: headerInView } = useInView({
    threshold: 0.12,
    triggerOnce: true,
  });

  const { ref: bannerRef, inView: bannerInView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const displayedPhotos = useMemo(() => {
    if (filter === 'all') {
      return ALL_PRAGYA_PHOTOS;
    }
    if (filter === 'highlights') {
      return ALL_PRAGYA_PHOTOS.filter((p) => Boolean(p.highlight));
    }
    return ALL_PRAGYA_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    if (!activePhoto) return -1;
    return displayedPhotos.findIndex((p) => p.id === activePhoto.id);
  }, [activePhoto, displayedPhotos]);

  const showPrev = useCallback(() => {
    if (displayedPhotos.length === 0) return;
    setActivePhoto((prev) => {
      if (!prev) return null;
      const idx = displayedPhotos.findIndex((p) => p.id === prev.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const prevIdx = (safeIdx - 1 + displayedPhotos.length) % displayedPhotos.length;
      return displayedPhotos[prevIdx];
    });
  }, [displayedPhotos]);

  const showNext = useCallback(() => {
    if (displayedPhotos.length === 0) return;
    setActivePhoto((prev) => {
      if (!prev) return null;
      const idx = displayedPhotos.findIndex((p) => p.id === prev.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + 1) % displayedPhotos.length;
      return displayedPhotos[nextIdx];
    });
  }, [displayedPhotos]);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, showPrev, showNext]);

  return (
    <section
      id="story-of-us"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#141414] via-[#191415] to-[#141414] overflow-hidden"
    >
      {/* Nocturne & Amber + Rose Gold ambient glow */}
      <div className="absolute top-1/4 right-10 w-[520px] h-[520px] bg-[#B76E79]/[0.05] blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-12 left-10 w-[500px] h-[500px] bg-[#D4AF37]/[0.04] blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.28)] mb-4">
            <span className="font-playfair text-xs tracking-[0.25em] text-[#D4AF37] uppercase">
              Zero-Trust Archive • Future Google Security Engineer ✨
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 gold-gradient tracking-wide">
            The 87-Frame Vault • Pragya ✨
          </h2>

          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/85 italic max-w-3xl mx-auto px-2 leading-relaxed">
            Celebrating every angle of the future Cybersecurity Expert at Google — late-night Threat Intelligence focus, Cloud Security determination, candid warmth, and effortless radiance.
          </p>

          <p className="mt-3 font-cormorant text-base sm:text-xl text-[#F4A0A0] italic max-w-2xl mx-auto px-2">
            &quot;Wait, did someone actually curate all 87 frames? Consider that hint #1.&quot;
          </p>

          <div className="w-[100px] h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-8">
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              const isHighlightTab = option.id === 'highlights';

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-inter tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isHighlightTab
                        ? 'bg-gradient-to-r from-[#B76E79] to-[#D4AF37] text-[#141414] font-bold shadow-[0_0_20px_rgba(183,110,121,0.45)]'
                        : 'bg-[#D4AF37] text-[#141414] font-bold shadow-[0_0_20px_rgba(212,175,55,0.45)]'
                      : 'bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] text-[#F5F2E8]/85 hover:text-[#D4AF37] border border-[rgba(212,175,55,0.2)] hover:border-[rgba(212,175,55,0.45)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 font-inter text-[11px] tracking-[0.2em] uppercase text-[#F5F2E8]/55">
            Displaying {displayedPhotos.length} of {ALL_PRAGYA_PHOTOS.length} curated portraits
          </p>
        </motion.div>

        {/* Responsive 87-Frame Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayedPhotos.map((item, idx) => (
            <VaultCard
              key={item.id}
              item={item}
              idx={idx}
              onOpen={setActivePhoto}
            />
          ))}
        </div>

        {/* Bottom Glass Admiration & Google Cybersecurity Banner */}
        <motion.div
          ref={bannerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={bannerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mt-16 sm:mt-20 rounded-2xl p-8 sm:p-12 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] transition-all duration-500 text-center max-w-4xl mx-auto shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)]"
        >
          <span className="text-3xl mb-3 inline-block">🛡️ ✨ 🔐</span>
          <h3 className="font-playfair text-2xl sm:text-4xl font-bold gold-gradient mb-3">
            Mountain View&apos;s Future Security Star
          </h3>
          <p className="font-cormorant text-lg sm:text-2xl text-[#F5F2E8]/90 italic leading-relaxed max-w-2xl mx-auto">
            &quot;Whether you&apos;re architecting Zero-Trust defenses, dissecting threat vectors in a midnight CTF, or simply lighting up a room with that effortless smile — I really like you, Pragya, and watching you conquer Google Cybersecurity is going to be extraordinary.&quot;
          </p>
          <div className="mt-6 flex justify-center">
            <span className="font-playfair text-xs sm:text-sm tracking-[0.25em] uppercase text-[#D4AF37] border-y border-[rgba(212,175,55,0.28)] py-2 px-6">
              — Quietly cheering for you, always ✨
            </span>
          </div>
        </motion.div>

        {/* Detailed Modal Lightbox */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="fixed inset-0 z-[130] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[rgba(26,24,24,0.92)] backdrop-blur-[24px] border border-[rgba(212,175,55,0.45)] shadow-[0_18px_50px_-8px_rgba(0,0,0,0.9),0_0_36px_-2px_rgba(212,175,55,0.25)] p-5 sm:p-6 flex flex-col items-center cursor-default max-h-[94vh] overflow-y-auto"
              >
                <div className="w-full flex items-center justify-between mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(36,31,31,0.8)] border border-[rgba(212,175,55,0.3)] text-[11px] font-inter text-[#D4AF37] tracking-wider">
                      Frame #{String(activePhoto.id).padStart(2, '0')}
                    </span>
                    {activeIndex >= 0 && (
                      <span className="text-[11px] font-inter text-[#F5F2E8]/60 tracking-wider">
                        {activeIndex + 1} of {displayedPhotos.length}
                      </span>
                    )}
                    {activePhoto.highlight && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#B76E79]/25 border border-[#F4A0A0]/45 text-[10px] font-inter uppercase tracking-wider text-[#F4A0A0]">
                        ✨ Top Pick
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePhoto(null)}
                    className="text-[#F5F2E8]/80 hover:text-[#D4AF37] bg-[rgba(36,31,31,0.75)] border border-[rgba(212,175,55,0.35)] w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0"
                    aria-label="Close vault modal"
                  >
                    ✕
                  </button>
                </div>

                {/* Lightbox Photo Stage: blurred ambient backdrop + full uncropped object-contain */}
                <div className="relative w-full h-[50vh] sm:h-[58vh] rounded-xl overflow-hidden shadow-2xl bg-[#0d0c0c] border border-[rgba(212,175,55,0.25)]">
                  <Image
                    src={activePhoto.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="100vw"
                    className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={activePhoto.src}
                    alt={`Pragya Frame #${String(activePhoto.id).padStart(2, '0')} — ${activePhoto.title}`}
                    fill
                    sizes="100vw"
                    className="object-contain p-2"
                  />

                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous portrait"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.35)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-all text-xl"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next portrait"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.35)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-all text-xl"
                  >
                    ›
                  </button>
                </div>

                <div className="text-center mt-5 space-y-2.5 px-2 max-w-xl">
                  <div className="inline-flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs uppercase tracking-[0.22em] text-[#B76E79] font-inter">
                      {activePhoto.category}
                    </span>
                    <span className="text-[#D4AF37]">✦</span>
                    <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-inter">
                      {activePhoto.tag}
                    </span>
                  </div>

                  <h4 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F5F2E8]">
                    {activePhoto.title}
                  </h4>

                  <p className="font-cormorant text-lg sm:text-xl text-[#F5F2E8]/90 italic leading-relaxed">
                    &quot;{activePhoto.caption}&quot;
                  </p>

                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(183,110,121,0.14)] border border-[rgba(244,160,160,0.35)] text-sm sm:text-base font-cormorant italic text-[#F4A0A0]">
                    <span>✨</span>
                    <span>{activePhoto.hint}</span>
                  </div>

                  <p className="text-[10px] font-inter uppercase tracking-[0.22em] text-[#F5F2E8]/45 pt-1">
                    ← / → Arrow Keys to Browse Active View • Esc to Close
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="section-divider max-w-xl mx-auto my-16 opacity-25" />
      </div>
    </section>
  );
}
