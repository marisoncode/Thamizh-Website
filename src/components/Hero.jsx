import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Link } from 'react-scroll';
import { 
  FaAward, 
  FaLifeRing, 
  FaSun, 
  FaCompass 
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

const TRAIL_PILLS = [
  { slug: 'kayaking', label: 'Mangrove & Sea Kayak', icon: '🛶' },
  { slug: 'sup', label: 'Stand-Up Paddle (SUP)', icon: '🏄‍♂️' },
  { slug: 'surfing', label: 'Ocean Surf Coaching', icon: '🌊' },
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

      {/* Main Content Container - Centered with generous breathing room */}
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 pt-8 sm:pt-12 md:pt-14 pb-8 sm:pb-12 my-auto">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-[46%] xl:w-[44%] text-white w-full"
        >
          {/* Innovation: Pioneer Beacon & School Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-cyan-300/40 text-cyan-200 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 shadow-[0_0_20px_rgba(6,182,212,0.25)] flex-wrap"
          >
            <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80"></span>
              <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-amber-400"></span>
            </span>
            <span className="text-amber-300 font-extrabold uppercase tracking-wider text-[10px] sm:text-xs">
              Pondicherry's 1st Pioneer
            </span>
            <span className="text-cyan-300/40 hidden sm:inline">•</span>
            <span className="text-gray-100 font-medium tracking-wide text-[11px] sm:text-sm">
              Kayaking & Paddling School
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold leading-[1.15] mb-3 sm:mb-4 text-white tracking-tight"
            style={{ textShadow: "0px 10px 30px rgba(0,0,0,0.85)" }}
          >
            Pondicherry's First <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-amber-300 drop-shadow-lg">
              Kayaking & Paddling School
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

          {/* Innovation: Interactive Adventure Trail Selector */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6"
          >
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5 mr-1">
              <FaCompass className="text-cyan-300 w-3 h-3 sm:w-3.5 sm:h-3.5" /> Trails:
            </span>
            {TRAIL_PILLS.map((pill) => (
              <button
                key={pill.slug}
                type="button"
                onClick={() => onSelectLesson?.(pill.slug)}
                onMouseEnter={() => setActiveHighlight(pill.slug)}
                onMouseLeave={() => setActiveHighlight(null)}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-300 border flex items-center gap-1.5 cursor-pointer backdrop-blur-md ${
                  activeHighlight === pill.slug
                    ? 'bg-cyan-500/30 border-cyan-300 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] scale-105'
                    : 'bg-white/10 border-white/20 text-gray-200 hover:bg-white/20 hover:border-cyan-300/60'
                }`}
                title={`Explore ${pill.label}`}
              >
                <span>{pill.icon}</span>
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
              <button className="inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3.5 md:px-9 text-sm sm:text-base md:text-lg font-bold bg-oceanBlue text-white rounded-full hover:bg-turquoise hover:-translate-y-1 hover:scale-105 transition-all duration-300 shadow-lg border border-oceanBlue cursor-pointer">
                Explore Adventures
              </button>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3.5 md:px-9 text-sm sm:text-base md:text-lg font-bold text-deepBlue transition-all duration-300 bg-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.8)] hover:-translate-y-1 hover:scale-105 overflow-hidden group"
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

          {/* Innovation: Glassmorphic Trust & Safety Micro-Stats (Bottom Words - Fully Visible with Safe Spacing) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-white/20 grid grid-cols-3 gap-2 sm:gap-3 max-w-lg"
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-md text-amber-300 border border-white/10 shadow-sm shrink-0">
                <FaAward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div>
                <div className="text-[11px] sm:text-xs font-extrabold text-white leading-tight">#1 Pioneer</div>
                <div className="text-[9px] sm:text-[10px] text-gray-200 leading-tight">1st in Pondy</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-md text-cyan-300 border border-white/10 shadow-sm shrink-0">
                <FaLifeRing className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div>
                <div className="text-[11px] sm:text-xs font-extrabold text-white leading-tight">100% Safe</div>
                <div className="text-[9px] sm:text-[10px] text-gray-200 leading-tight">No Swim Req.</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-md text-yellow-300 border border-white/10 shadow-sm shrink-0">
                <FaSun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div>
                <div className="text-[11px] sm:text-xs font-extrabold text-white leading-tight">Daily Slots</div>
                <div className="text-[9px] sm:text-[10px] text-gray-200 leading-tight">Sunrise/Set</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: 3 Clean Editorial Lesson Cards (Kayaking, SUP, Surfing) - Slightly enlarged & responsive */}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />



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

      {/* Smooth Ocean Wave Transition cleanly in-flow at the bottom of Hero (Never overlaps text) */}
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
