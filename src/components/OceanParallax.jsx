import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * OceanParallax - Ambient scroll-reactive layer providing:
 * 1. Glowing turquoise ocean current progress bar at top of screen.
 * 2. Subtle parallax floating bubbles and sunbeam depth.
 */
const OceanParallax = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth physics-based spring for top scroll bar
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Parallax drifts for subtle background floating elements
  const yDrift1 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const yDrift2 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  const yDrift3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <>
      {/* 1. Sleek Ocean Wave Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 z-[9999] origin-left bg-gradient-to-r from-[#0077b6] via-[#00b4d8] to-[#25d366] shadow-[0_0_12px_rgba(0,180,216,0.8)] pointer-events-none"
        style={{ scaleX }}
      />

      {/* 2. Parallax Floating Depth Elements (Fixed, pointer-events-none, strictly GPU-accelerated) */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none">
        {/* Subtle Water Orb 1 */}
        <motion.div
          style={{ y: yDrift1, rotate: rotate1 }}
          className="absolute top-[25%] left-[5%] w-48 h-48 rounded-full bg-gradient-to-br from-[#00b4d8]/10 to-transparent blur-2xl will-change-transform"
        />

        {/* Subtle Water Orb 2 (Right side) */}
        <motion.div
          style={{ y: yDrift2 }}
          className="absolute top-[50%] right-[3%] w-64 h-64 rounded-full bg-gradient-to-tl from-[#0077b6]/10 to-transparent blur-3xl will-change-transform"
        />

        {/* Subtle Water Orb 3 (Bottom left) */}
        <motion.div
          style={{ y: yDrift3 }}
          className="absolute top-[75%] left-[8%] w-56 h-56 rounded-full bg-gradient-to-tr from-[#90e0ef]/15 to-transparent blur-2xl will-change-transform"
        />
      </div>
    </>
  );
};

export default OceanParallax;

