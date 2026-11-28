'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NetflixNavbar from '@/components/NetflixNavbar';
import HeroSection from '@/components/HeroSection';
import TheQuietGrind from '@/components/TheQuietGrind';
import VisionaryAction from '@/components/VisionaryAction';
import DestinationGoogle from '@/components/DestinationGoogle';
import HeartBehindBrilliance from '@/components/HeartBehindBrilliance';
import FinaleSection from '@/components/FinaleSection';
import ParticleBackground from '@/components/ParticleBackground';

// Tribute & Chapter components for Pragya
import ClientEffects from '@/components/ClientEffects';
import LoadingScreen from '@/components/LoadingScreen';
import WelcomeOverlay from '@/components/WelcomeOverlay';
import BackgroundMusic, { TrackName } from '@/components/BackgroundMusic';
import FallingPetals from '@/components/FallingPetals';
import TodayReminder from '@/components/TodayReminder';
import JourneySection from '@/components/JourneySection';
import DreamsWorthChasing from '@/components/DreamsWorthChasing';
import VisionBook from '@/components/VisionBook';
import ThingsNeverChange from '@/components/ThingsNeverChange';
import MemoryGarden from '@/components/MemoryGarden';
import StoryOfUs from '@/components/StoryOfUs';
import OpenWhenLetters from '@/components/OpenWhenLetters';
import HeartbeatConfession from '@/components/HeartbeatConfession';
import WhenLifeFeelsHeavy from '@/components/WhenLifeFeelsHeavy';
import BeforeYouLeave from '@/components/BeforeYouLeave';
import FinalScene from '@/components/FinalScene';

export default function Home() {
  const [showLoading, setShowLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [confessionOpen, setConfessionOpen] = useState(false);
  const [sectionTrack, setSectionTrack] = useState<TrackName>('sitare');
  const [playNonce, setPlayNonce] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Track scroll position for the Nocturne & Amber progress bar and Pragya's chapter soundtrack
  useEffect(() => {
    const handleScroll = () => {
      const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollable > 0) {
        const currentProgress = Math.min(100, Math.max(0, (window.scrollY / totalScrollable) * 100));
        setScrollProgress(currentProgress);
      } else {
        setScrollProgress(0);
      }

      const thingsElem = document.getElementById('things-never-change');
      const memoryElem = document.getElementById('memory-garden');
      const storyElem = document.getElementById('story-of-us');
      const lettersElem = document.getElementById('open-when');
      const finalSceneElem = document.getElementById('final-scene');

      const triggerPoint = window.innerHeight * 0.45;

      const finalSceneTop = finalSceneElem ? finalSceneElem.getBoundingClientRect().top : Infinity;
      const lettersTop = lettersElem ? lettersElem.getBoundingClientRect().top : Infinity;
      const storyTop = storyElem ? storyElem.getBoundingClientRect().top : Infinity;
      const memoryTop = memoryElem ? memoryElem.getBoundingClientRect().top : Infinity;
      const thingsTop = thingsElem ? thingsElem.getBoundingClientRect().top : Infinity;

      if (finalSceneTop <= triggerPoint) {
        setSectionTrack('shayari-song');
      } else if (lettersTop <= triggerPoint) {
        setSectionTrack('dagabaaz-re');
      } else if (storyTop <= triggerPoint) {
        setSectionTrack('hasi-female');
      } else if (memoryTop <= triggerPoint) {
        setSectionTrack('ambarsariya');
      } else if (thingsTop <= triggerPoint) {
        setSectionTrack('khat');
      } else {
        setSectionTrack('sitare');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute active track: modal experience uses the featured note track; otherwise follow section scroll
  const currentTrack: TrackName = confessionOpen ? 'arz-kiya-hai' : sectionTrack;

  return (
    <>
      {/* Visual micro-details: subtle amber cursor, scroll progress, DevTools note */}
      <ClientEffects />

      {/* Nocturne & Amber Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] z-[70] pointer-events-none bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#D4AF37] via-[#B76E79] to-[#F4A0A0] shadow-[0_0_12px_rgba(212,175,55,0.65)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Intro Overlay & Soundtrack Controller */}
      <LoadingScreen loading={showLoading} />
      <WelcomeOverlay onEnter={() => setStarted(true)} />
      <BackgroundMusic
        playMusic={started}
        currentTrack={currentTrack}
        playTrigger={playNonce}
        onTrackChange={(t) => setSectionTrack(t)}
      />
      <FallingPetals active={started} />

      {/* Header bar */}
      <NetflixNavbar />

      {/* Smooth Framer Motion Page Fade-In */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative min-h-screen bg-[#141414]"
      >
        <ParticleBackground />

        {/* Pragya's Story, Craft & Quiet Admiration Sections */}
        <HeroSection />
        <TodayReminder />
        <JourneySection />
        <TheQuietGrind />
        <VisionaryAction />
        <DestinationGoogle />
        <DreamsWorthChasing />
        <VisionBook />
        <HeartBehindBrilliance />
        <ThingsNeverChange />
        <MemoryGarden />
        <StoryOfUs />
        <OpenWhenLetters onConfessionOpen={() => setConfessionOpen(true)} />
        <WhenLifeFeelsHeavy />
        <BeforeYouLeave />
        <FinaleSection />
        <FinalScene
          onInViewChange={() => {}}
          onPlayWhatsAppAudio={() => {
            setSectionTrack('shayari-song');
            setPlayNonce((prev) => prev + 1);
          }}
        />
      </motion.main>

      {/* Quiet Note & Subtle Hint Modal triggered from OpenWhenLetters */}
      <HeartbeatConfession
        isOpen={confessionOpen}
        onClose={() => setConfessionOpen(false)}
      />
    </>
  );
}
