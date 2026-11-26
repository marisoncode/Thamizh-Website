import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Link } from 'react-scroll';
import { 
  FaAward, 
  FaLifeRing, 
  FaSun, 
  FaCompass,
  FaWater
} from 'react-icons/fa';

import heroBg from '../assets/elegant_hero_bg.webp';
import kayakHeroImg from '../assets/Hero Section Images/optimized/KAYAK.jpg';
import supHeroImg from '../assets/Hero Section Images/optimized/SUPP.jpg';
import surfHeroImg from '../assets/Hero Section Images/optimized/SURF.jpg';

const HERO_CARDS = [
  {
    title: 'Kayaking',
    subtitle: 'Sea & Mangroves',
    lessonSlug: 'kayaking',
    img: kayakHeroImg,
    delay: 0.15,
    staggerClass: 'md:translate-y-2',
  },
  {
    title: 'SUP',
    subtitle: 'Stand-Up Paddle',
    lessonSlug: 'sup',
    img: supHeroImg,
    delay: 0.28,
    staggerClass: 'md:-translate-y-3',
  },
  {
    title: 'Surfing',
    subtitle: 'Ride the Waves',
    lessonSlug: 'surfing',
    img: surfHeroImg,
    delay: 0.4,
    staggerClass: 'md:translate-y-2',
  },
];

// Clean cohesive professional icons (No emojis, unified ocean cyan theme)
const TRAIL_PILLS = [
  { 
    slug: 'kayaking', 
    label: 'Mangrove & Sea Kayak', 
    icon: (
      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-cyan-300 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2.5 12c2.5-4 16.5-4 19 0-2.5 4-16.5 4-19 0zm9.5-2.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
      </svg>
    ) 
  },
  { 
    slug: 'sup', 
    label: 'Stand-Up Paddle (SUP)', 
    icon: (
      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-cyan-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M8 5l4-3 4 3M9 19l3 3 3-3" />
      </svg>
    ) 
  },
  { 
    slug: 'surfing', 
    label: 'Ocean Surf Waves', 
    icon: <FaWater className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-cyan-300 shrink-0" /> 
  },
];

const Hero = ({ onSelectLesson }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 700], [1, 1.1]);

  const [activeHighlight, setActiveHighlight] = useState(null);

  const whatsappUrl = "https://wa.me/919791351801?text=Hello%20East%20Coast%20Surf%20and%20Paddle%2C%0A%0AI%20came%20across%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20ocean%20adventures%20and%20pricing.%0A%0APlease%20share%20the%20details.%0A%0AThank%20you.";

  return (
    <section className="relative min-h-[calc(100vh-80px)] bg-deepBlue flex flex-col justify-between overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        style={shouldReduceMotion ? undefined : { scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deepBlue/95 via-deepBlue/80 to-deepBlue/40"></div>
      </motion.div>

      {/* Main Content Container - Well balanced across mobile and desktop */}
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 pt-6 sm:pt-10 md:pt-14 pb-8 sm:pb-12 my-auto">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-[46%] xl:w-[44%] text-white w-full"
        >
          {/* Pioneer Badge: Clean, Bold, Cohesive on all screens */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-cyan-950/70 backdrop-blur-md border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-bold mb-3 sm:mb-4 shadow-[0_0_25px_rgba(6,182,212,0.3)] max-w-full"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-80"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-300"></span>
            </span>
            <span className="text-white font-extrabold tracking-wide text-xs sm:text-sm truncate">
              Pondicherry's{' '}
              <span className="text-yellow-300 font-black drop-shadow-[0_0_10px_rgba(253,224,71,0.8)]">1st</span>{' '}
              <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-cyan-400 to-sky-500 text-white font-black shadow-[0_0_12px_rgba(34,211,238,0.7)]">Sea</span>{' '}
              Kayaking & SUP School
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold leading-[1.2] mb-3 sm:mb-4 text-white tracking-tight"
            style={{ textShadow: "0px 10px 30px rgba(0,0,0,0.85)" }}
          >
            Pondicherry's{' '}
            <span className="relative inline-block mx-1 align-baseline">
              <span className="relative z-10 inline-flex items-baseline text-[1.12em] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00f5ff] via-white to-[#38ef7d] animate-ocean-shimmer drop-shadow-[0_4px_22px_rgba(0,245,255,0.95)]">
                1<sup className="text-[0.55em] font-black text-[#00f5ff] ml-0.5 drop-shadow-[0_0_12px_rgba(0,245,255,1)]">st</sup>
              </span>
              <motion.svg
                viewBox="0 0 80 14"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-3 sm:h-3.5 pointer-events-none drop-shadow-[0_0_10px_rgba(0,245,255,0.95)]"
                animate={shouldReduceMotion ? undefined : { x: [-2, 2, -2] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M2 8C12 2 22 12 32 6C42 1 52 11 62 5C69 2 74 7 78 5"
                  stroke="url(#waveGrad1)"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="waveGrad1" x1="0" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00f5ff" />
                    <stop offset="0.5" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#2dd4bf" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>{' '}
            <br className="hidden sm:block" />
            <span className="relative inline-flex items-center mr-2.5 px-3 sm:px-3.5 py-0.5 sm:py-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-teal-400 animate-ocean-shimmer border-2 border-cyan-100/90 shadow-[0_0_30px_rgba(6,182,212,0.9),inset_0_1px_2px_rgba(255,255,255,0.75)]">
              <span className="text-white font-black tracking-wide drop-shadow-[0_2px_6px_rgba(3,105,161,0.9)]">
                Sea
              </span>
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-amber-300 drop-shadow-lg">
              Kayaking & SUP School
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg text-gray-200 mb-4 sm:mb-5 max-w-lg"
          >
            Paddle calm mangroves & ride ocean waves. 100% beginner-friendly.
          </motion.p>

          {/* Clean Unified Trail Selector Pills (Bigger, Cohesive Ocean Colors, No Emojis) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5 sm:mb-6"
          >
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5 mr-1">
              <FaCompass className="text-cyan-300 w-3.5 h-3.5 sm:w-4 sm:h-4" /> Trails:
            </span>
            {TRAIL_PILLS.map((pill) => (
              <button
                key={pill.slug}
                type="button"
                onClick={() => onSelectLesson?.(pill.slug)}
                onMouseEnter={() => setActiveHighlight(pill.slug)}
                onMouseLeave={() => setActiveHighlight(null)}
                className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border flex items-center gap-2 cursor-pointer backdrop-blur-md ${
                  activeHighlight === pill.slug
                    ? 'bg-cyan-500/35 border-cyan-300 text-white shadow-[0_0_18px_rgba(6,182,212,0.55)] scale-105'
                    : 'bg-white/10 border-white/25 text-gray-100 hover:bg-white/20 hover:border-cyan-300/60'
                }`}
                title={`Explore ${pill.label}`}
              >
                {pill.icon}
                <span>{pill.label}</span>
              </button>
            ))}
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link to="adventures" smooth={true} duration={500} offset={-70} className="flex">
              <button className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 md:px-9 text-base sm:text-lg font-bold bg-oceanBlue text-white rounded-full hover:bg-turquoise hover:-translate-y-1 hover:scale-105 transition-all duration-300 shadow-lg border border-oceanBlue cursor-pointer">
                Explore Adventures
              </button>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 md:px-9 text-base sm:text-lg font-bold text-deepBlue transition-all duration-300 bg-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.8)] hover:-translate-y-1 hover:scale-105 overflow-hidden group"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white via-[#e0f7fa] to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></span>
              <span className="relative flex items-center gap-2">
                Book Now
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#00d4ff] group-hover:translate-x-1 transition-transform duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </a>
          </motion.div>

          {/* 3 Trust Points - Prominent, Bigger, and Cohesive on Mobile & Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/20 grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-white/15 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3 hover:bg-white/15 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 shrink-0">
                <FaAward className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-xs sm:text-sm md:text-base font-extrabold text-white leading-tight">#1 Pioneer</div>
                <div className="text-[10px] sm:text-xs text-cyan-200/90 font-medium leading-tight mt-0.5">1st in Pondy</div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-white/15 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3 hover:bg-white/15 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 shrink-0">
                <FaLifeRing className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-xs sm:text-sm md:text-base font-extrabold text-white leading-tight">100% Safe</div>
                <div className="text-[10px] sm:text-xs text-cyan-200/90 font-medium leading-tight mt-0.5">No Swim Req.</div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 border border-white/15 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3 hover:bg-white/15 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 shrink-0">
                <FaSun className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-xs sm:text-sm md:text-base font-extrabold text-white leading-tight">Daily Slots</div>
                <div className="text-[10px] sm:text-xs text-cyan-200/90 font-medium leading-tight mt-0.5">Sunrise & Set</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: 3 Clean Editorial Lesson Cards (Kayaking, SUP, Surfing) */}
        <div className="lg:w-[54%] xl:w-[56%] w-full">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4 lg:gap-5 h-[275px] xs:h-[315px] sm:h-[375px] md:h-[430px] lg:h-[475px] xl:h-[500px]">
            {HERO_CARDS.map((card) => {
              const isCardHighlighted = activeHighlight === card.lessonSlug;
              return (
                <div key={card.lessonSlug} className={`h-full ${card.staggerClass}`}>
                  <motion.button
                    type="button"
                    onClick={() => onSelectLesson?.(card.lessonSlug)}
                    onMouseEnter={() => setActiveHighlight(card.lessonSlug)}
                    onMouseLeave={() => setActiveHighlight(null)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      scale: isCardHighlighted ? 1.04 : 1,
                    }}
                    transition={{ duration: 0.65, delay: card.delay, ease: 'easeOut' }}
                    whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.04 }}
                    aria-label={`Explore ${card.title} lessons`}
                    className={`relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group cursor-pointer border-2 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-turquoise ${
                      isCardHighlighted
                        ? 'border-yellow-400 shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_30px_rgba(250,204,21,0.5)]'
                        : 'border-white/25 hover:border-turquoise hover:shadow-[0_20px_45px_rgba(0,0,0,0.5),0_0_25px_rgba(56,189,248,0.45)]'
                    }`}
                  >
                    <img
                      src={card.img}
                      alt={`${card.title} adventures in Puducherry`}
                      loading="eager"
                      decoding="async"
                      width={300}
                      height={420}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Gradient Overlay for high-contrast legible text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                    {/* Bottom Content: Only White Title */}
                    <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 left-2 sm:left-3.5 right-2 sm:right-3.5">
                      <h3 className="text-white font-extrabold text-sm sm:text-base md:text-lg lg:text-xl leading-tight drop-shadow-md">
                        {card.title}
                      </h3>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Smooth Ocean Wave Transition cleanly in-flow at the bottom of Hero */}
      <div className="w-full overflow-hidden leading-none relative z-10 -mb-px pointer-events-none">
        <svg
          className="relative block w-full h-7 sm:h-10 md:h-14 lg:h-16 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
