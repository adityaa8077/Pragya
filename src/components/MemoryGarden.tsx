'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { ALL_PRAGYA_PHOTOS, PragyaPhoto } from '@/data/pragyaPhotos';

interface MasonryPortrait extends PragyaPhoto {
  heightClass: string;
}

const MASONRY_HEIGHTS = [
  'h-[350px] sm:h-[455px]',
  'h-[295px] sm:h-[355px]',
  'h-[375px] sm:h-[485px]',
  'h-[315px] sm:h-[385px]',
  'h-[355px] sm:h-[435px]',
  'h-[305px] sm:h-[365px]',
];

const FEATURED_PORTRAITS: MasonryPortrait[] = ALL_PRAGYA_PHOTOS.slice(25, 43).map(
  (photo, index) => ({
    ...photo,
    heightClass: MASONRY_HEIGHTS[index % MASONRY_HEIGHTS.length],
  })
);

interface MasonryCardProps {
  img: MasonryPortrait;
  index: number;
  onSelect: (index: number) => void;
}

function MasonryCard({ img, index, onSelect }: MasonryCardProps) {
  const { ref, inView } = useInView({
    threshold: 0.08,
    triggerOnce: true,
    rootMargin: '0px 0px -30px 0px',
  });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.97 }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      onClick={() => onSelect(index)}
      className="break-inside-avoid mb-6 sm:mb-7 group cursor-pointer rounded-2xl p-3 bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.2)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75),0_0_24px_-2px_rgba(212,175,55,0.12)] hover:bg-[rgba(36,31,31,0.72)] hover:backdrop-blur-[24px] hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,0.85),0_0_32px_-2px_rgba(212,175,55,0.25)] transition-all duration-500"
    >
      {/* Photo container with blurred ambient backdrop + full uncropped object-contain */}
      <div
        className={`relative w-full ${img.heightClass} rounded-xl overflow-hidden border border-[rgba(212,175,55,0.2)] group-hover:border-[rgba(212,175,55,0.5)] transition-colors duration-500 bg-[#0d0c0c]/90`}
      >
        <Image
          src={img.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover blur-md opacity-30 scale-110 transition-transform duration-700 ease-out group-hover:scale-125 pointer-events-none"
        />
        <Image
          src={img.src}
          alt={`Pragya — ${img.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.03] filter brightness-[0.97] group-hover:brightness-100"
        />

        {/* Subtle nocturnal bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-transparent pointer-events-none" />

        {/* Frame & Tag Pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[rgba(26,24,24,0.78)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.28)] text-[10px] font-inter tracking-widest uppercase text-[#D4AF37]">
          #{String(img.id).padStart(2, '0')} • {img.tag}
        </div>

        {/* Hover zoom badge */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-2.5 py-1 rounded-full bg-[rgba(36,31,31,0.85)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.45)] text-[10px] font-inter tracking-wider uppercase text-[#F5F2E8]">
          Inspect Frame ✦
        </div>

        {/* Category pill */}
        <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[rgba(26,24,24,0.75)] backdrop-blur-[12px] border border-[rgba(183,110,121,0.3)] text-[10px] font-inter tracking-wider text-[#F4A0A0]/90">
          {img.category}
        </div>
      </div>

      {/* Caption & Subtle Hint */}
      <div className="pt-3.5 pb-1 px-1.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-playfair text-base sm:text-lg font-bold text-[#F5F2E8] group-hover:text-[#D4AF37] transition-colors">
            {img.title}
          </h3>
          <span className="text-xs text-[#D4AF37]/75 group-hover:text-[#D4AF37] shrink-0 transition-colors select-none">
            ✨
          </span>
        </div>

        <p className="font-cormorant text-sm sm:text-base text-[#F5F2E8]/88 italic tracking-wide leading-relaxed group-hover:text-[#F5F2E8] transition-colors">
          &quot;{img.caption}&quot;
        </p>

        <p className="pt-2 border-t border-[rgba(212,175,55,0.14)] font-cormorant text-xs sm:text-sm text-[#F4A0A0]/90 italic leading-snug flex items-start gap-1.5">
          <span className="text-[#D4AF37] not-italic text-[11px] mt-0.5 shrink-0">✦</span>
          <span>{img.hint}</span>
        </p>
      </div>
    </motion.article>
  );
}

export default function MemoryGarden() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { ref: headerRef, inView: headerInView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const selectedImage = selectedIndex !== null ? FEATURED_PORTRAITS[selectedIndex] : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + FEATURED_PORTRAITS.length) % FEATURED_PORTRAITS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % FEATURED_PORTRAITS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <section
      id="memory-garden"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#141414] overflow-hidden"
    >
      {/* Nocturne & Amber ambient glow */}
      <div className="absolute top-24 left-1/4 w-[460px] h-[460px] bg-[#D4AF37]/[0.04] blur-[150px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute bottom-1/4 right-1/5 w-[420px] h-[420px] bg-[#B76E79]/[0.04] blur-[150px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(26,24,24,0.55)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.25)] mb-4">
            <span className="font-playfair text-[10px] sm:text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              Curated 18-Frame Spotlight • Future Google Security Star ✨
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 gold-gradient tracking-wide">
            Through Quiet Eyes • Curated Highlights
          </h2>

          <p className="font-cormorant text-lg sm:text-xl md:text-2xl text-[#F5F2E8]/85 italic max-w-3xl mx-auto px-2 leading-relaxed">
            &quot;Between late-night Zero-Trust labs, Cloud Security deep dives, and that Mountain View dream — these eighteen portraits of Pragya are a not-so-subtle hint that I really like you.&quot;
          </p>

          <div className="w-[96px] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Masonry Gallery (18 featured frames: pragya-26 to pragya-43) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-7">
          {FEATURED_PORTRAITS.map((img, idx) => (
            <MasonryCard
              key={img.id}
              img={img}
              index={idx}
              onSelect={setSelectedIndex}
            />
          ))}
        </div>

        {/* Full-Screen Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[rgba(26,24,24,0.9)] backdrop-blur-[24px] border border-[rgba(212,175,55,0.45)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85),0_0_36px_-2px_rgba(212,175,55,0.2)] p-4 sm:p-6 flex flex-col items-center cursor-default max-h-[94vh] overflow-y-auto"
              >
                <div className="w-full flex items-center justify-between mb-3 px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(36,31,31,0.8)] border border-[rgba(212,175,55,0.3)] text-[11px] font-inter uppercase tracking-[0.2em] text-[#D4AF37]">
                      #{String(selectedImage.id).padStart(2, '0')} • {selectedImage.tag}
                    </span>
                    <span className="text-[11px] font-inter tracking-wider text-[#F5F2E8]/60">
                      {selectedIndex + 1} / {FEATURED_PORTRAITS.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close photo"
                    className="text-[#F5F2E8]/80 hover:text-[#D4AF37] bg-[rgba(36,31,31,0.75)] border border-[rgba(212,175,55,0.3)] w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  >
                    ✕
                  </button>
                </div>

                {/* Lightbox Photo Stage: blurred ambient backdrop + full uncropped object-contain */}
                <div className="relative w-full h-[54vh] sm:h-[62vh] rounded-xl overflow-hidden border border-[rgba(212,175,55,0.25)] bg-[#0d0c0c]">
                  <Image
                    src={selectedImage.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="100vw"
                    className="object-cover blur-md opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={selectedImage.src}
                    alt={`Pragya — ${selectedImage.title}`}
                    fill
                    sizes="100vw"
                    className="object-contain p-2"
                  />

                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-all text-xl"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[rgba(26,24,24,0.8)] backdrop-blur-[16px] border border-[rgba(212,175,55,0.3)] hover:border-[#D4AF37] text-[#F5F2E8] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer transition-all text-xl"
                  >
                    ›
                  </button>
                </div>

                <div className="text-center mt-4 space-y-2.5 px-2 max-w-xl">
                  <div className="inline-flex items-center gap-2 text-[11px] font-inter uppercase tracking-[0.22em] text-[#B76E79]">
                    <span>{selectedImage.category}</span>
                    <span className="text-[#D4AF37]">✦</span>
                    <span className="text-[#D4AF37]">Pragya</span>
                  </div>

                  <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F5F2E8]">
                    {selectedImage.title}
                  </h3>

                  <p className="font-cormorant text-lg sm:text-xl text-[#F5F2E8]/90 italic leading-relaxed">
                    &quot;{selectedImage.caption}&quot;
                  </p>

                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(183,110,121,0.14)] border border-[rgba(244,160,160,0.35)] text-sm sm:text-base font-cormorant italic text-[#F4A0A0]">
                    <span>✨</span>
                    <span>{selectedImage.hint}</span>
                  </div>

                  <p className="text-[10px] font-inter uppercase tracking-[0.22em] text-[#F5F2E8]/45 pt-1">
                    ← / → Arrow Keys to Browse • Esc to Close
                  </p>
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
