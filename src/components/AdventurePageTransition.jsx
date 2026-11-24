import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import manSurfImg from '../assets/mansurf.webp';
import kidKayakImg from '../assets/kidkayak.webp';
import manKayakImg from '../assets/mankayak.webp';

const LESSON_CONFIG = {
  surfing: {
    title: 'Catching the Pondicherry Waves...',
    actionText: 'Surfing In',
    image: manSurfImg,
    imgFlip: true, // Face forward (right)
    characterScale: 1.05,
    waveColor: 'from-cyan-500 via-oceanBlue to-deepBlue',
    foamColor: 'text-cyan-200/90',
    characterYMotion: [12, -18, 14, -12, 6, 0],
    characterRotate: [-8, 9, -7, 6, -3, 0], // Surfer carving waves
    waterSplashDensity: 14,
  },
  kayaking: {
    title: 'Paddling into Mangrove Trails...',
    actionText: 'Kayaking In',
    image: kidKayakImg,
    imgFlip: false, // Face right naturally
    characterScale: 1.1,
    waveColor: 'from-emerald-500 via-teal-600 to-deepBlue',
    foamColor: 'text-emerald-100/90',
    characterYMotion: [6, -10, 8, -8, 4, 0],
    characterRotate: [4, -4, 4, -4, 2, 0], // Kayak paddle stroke rocking
    waterSplashDensity: 10,
  },
  sup: {
    title: 'Gliding across Sunrise & Sunset Horizons...',
    actionText: 'Paddling In',
    image: manKayakImg,
    imgFlip: false,
    characterScale: 1.08,
    waveColor: 'from-amber-400 via-cyan-600 to-deepBlue',
    foamColor: 'text-amber-100/90',
    characterYMotion: [4, -7, 5, -6, 2, 0],
    characterRotate: [-2, 3, -2, 3, 0], // Smooth stand-up glide
    waterSplashDensity: 8,
  },
};

const AdventurePageTransition = ({ targetSlug, onPageSwap, onFinish }) => {
  const config = LESSON_CONFIG[targetSlug] || LESSON_CONFIG.surfing;
  const [hasSwapped, setHasSwapped] = useState(false);

  useEffect(() => {
    // Halfway through the horizontal ride (~1100ms), swap the underlying page seamlessly
    const swapTimer = setTimeout(() => {
      onPageSwap?.();
      setHasSwapped(true);
    }, 1100);

    // End transition after character finishes surfing across and wave clears (~2400ms)
    const endTimer = setTimeout(() => {
      onFinish?.();
    }, 2400);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(endTimer);
    };
  }, [onPageSwap, onFinish]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9990] flex flex-col justify-end overflow-hidden pointer-events-auto"
      style={{
        background: 'linear-gradient(to bottom, rgba(3, 105, 161, 0.75), rgba(2, 6, 23, 0.92))',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Top Banner Status */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="absolute top-12 sm:top-16 left-0 right-0 text-center z-30 px-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-cyan-300/40 text-cyan-200 text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(56,189,248,0.4)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-300"></span>
          </span>
          <span className="tracking-wide text-white">{config.title}</span>
        </div>
      </motion.div>

      {/* Animated Character Surfing / Paddling Horizontally */}
      <div className="relative w-full h-[55vh] sm:h-[60vh] flex items-end overflow-visible z-20 pb-12 sm:pb-16 md:pb-20">
        <motion.div
          initial={{ x: '-30vw' }}
          animate={{ x: '125vw' }}
          transition={{
            duration: 2.3,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="absolute bottom-10 sm:bottom-14 md:bottom-20 will-change-transform"
        >
          {/* Bobbing and carving water physics */}
          <motion.div
            animate={{
              y: config.characterYMotion,
              rotate: config.characterRotate,
            }}
            transition={{
              duration: 2.3,
              ease: 'easeInOut',
            }}
            className="relative flex flex-col items-center"
          >
            {/* Water Spray & Splash particles under the board/kayak */}
            <div className="absolute -bottom-3 sm:-bottom-4 -left-6 sm:-left-10 w-28 sm:w-40 h-8 pointer-events-none">
              <svg viewBox="0 0 160 40" className="w-full h-full text-cyan-200/90 fill-current">
                <path d="M10,25 C30,10 50,35 80,20 C110,5 130,30 160,18 C140,28 110,25 90,32 C60,35 30,32 10,25 Z" />
                <circle cx="25" cy="12" r="3.5" />
                <circle cx="50" cy="8" r="4.5" />
                <circle cx="75" cy="14" r="3" />
                <circle cx="110" cy="10" r="4" />
                <circle cx="135" cy="16" r="3.5" />
              </svg>
            </div>

            {/* Character Image */}
            <img
              src={config.image}
              alt={config.actionText}
              width={260}
              height={260}
              className="w-36 h-36 xs:w-44 xs:h-44 sm:w-56 sm:h-56 md:w-68 md:h-68 lg:w-76 lg:h-76 object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] select-none pointer-events-none"
              style={{
                transform: config.imgFlip
                  ? `scaleX(-1) scale(${config.characterScale})`
                  : `scale(${config.characterScale})`,
              }}
            />

            {/* Water Wake Ripple under the character */}
            <div className="w-32 sm:w-48 h-3 bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent rounded-full blur-sm -mt-2" />
          </motion.div>
        </motion.div>
      </div>

      {/* Layered Horizontal Ocean Waves Swooping Across */}
      <div className="relative w-full overflow-hidden leading-none z-10 -mt-16 sm:-mt-24 pointer-events-none">
        {/* Back Wave (Deep swell) */}
        <motion.div
          initial={{ x: '-10%' }}
          animate={{ x: '10%' }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="w-[120%] -ml-[10%]"
        >
          <svg
            className="relative block w-full h-16 sm:h-24 md:h-32 text-deepBlue/85"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 C150,90 350,0 500,45 C650,90 900,15 1200,60 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        {/* Mid Wave (Vibrant Aqua Surfing Water) */}
        <motion.div
          initial={{ x: '8%' }}
          animate={{ x: '-8%' }}
          transition={{ duration: 2.0, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="w-[120%] -ml-[10%] -mt-10 sm:-mt-16 md:-mt-20"
        >
          <svg
            className="relative block w-full h-20 sm:h-28 md:h-36 text-oceanBlue"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,20 C200,80 400,-10 600,45 C800,100 1000,10 1200,50 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        {/* Foreground Crest Wave with Water Foam & Splash */}
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full -mt-12 sm:-mt-18 md:-mt-22 relative z-20"
        >
          <svg
            className="relative block w-full h-24 sm:h-36 md:h-44 text-turquoise"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,35 C180,95 380,5 550,55 C720,105 920,20 1200,65 L1200,120 L0,120 Z"
              fill="currentColor"
            />
            {/* White foam crest on the wave */}
            <path
              d="M0,35 C180,95 380,5 550,55 C720,105 920,20 1200,65 L1200,75 C920,30 720,115 550,65 C380,15 180,105 0,45 Z"
              fill="rgba(255, 255, 255, 0.75)"
            />
          </svg>
        </motion.div>

        {/* Solid bottom oceanic ocean fill to seal the lower viewport */}
        <div className="h-16 sm:h-24 bg-turquoise w-full" />
      </div>
    </motion.div>
  );
};

export default AdventurePageTransition;
