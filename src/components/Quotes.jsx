import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import dolphinImg from '../assets/CroppedDolphine.webp';

const Quotes = () => {
  const quotes = [
    { text: "Adventure begins where the shore ends.", color: "text-[#ff6b6b]", bg: "bg-deepBlue border-t-4 border-t-[#ff6b6b] shadow-[0_15px_30px_rgba(255,107,107,0.15)]" },
    { text: "Life is better in the ocean.", color: "text-[#00d4ff]", bg: "bg-deepBlue border-t-4 border-t-[#00d4ff] shadow-[0_15px_30px_rgba(0,212,255,0.15)]" },
    { text: "Catch waves, not worries.", color: "text-[#1dd1a1]", bg: "bg-deepBlue border-t-4 border-t-[#1dd1a1] shadow-[0_15px_30px_rgba(29,209,161,0.15)]" },
    { text: "Every paddle stroke creates a memory.", color: "text-[#feca57]", bg: "bg-deepBlue border-t-4 border-t-[#feca57] shadow-[0_15px_30px_rgba(254,202,87,0.15)]" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="pb-16 sm:pb-24 pt-16 sm:pt-24 md:pt-28 bg-white relative overflow-visible">
      {/* Leaping Dolphin 1 (Right side) - Restored to grand, majestic size */}
      <img
        src={dolphinImg}
        alt="Dolphin"
        aria-hidden="true"
        loading="lazy"
        width={320}
        height={320}
        className="absolute right-2 sm:right-6 md:right-10 lg:right-14 -top-14 sm:-top-20 md:-top-28 lg:-top-32 xl:-top-36 w-32 sm:w-44 md:w-56 lg:w-64 xl:w-72 object-contain drop-shadow-2xl z-20 pointer-events-none"
      />
      {/* Leaping Dolphin 2 (Left side) - Restored to grand, majestic size */}
      <img
        src={dolphinImg}
        alt="Dolphin"
        aria-hidden="true"
        loading="lazy"
        width={320}
        height={320}
        className="absolute left-2 sm:left-6 md:left-10 lg:left-14 -top-14 sm:-top-20 md:-top-28 lg:-top-32 xl:-top-36 w-32 sm:w-44 md:w-56 lg:w-64 xl:w-72 object-contain drop-shadow-2xl z-20 pointer-events-none -scale-x-100"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10"
        >
          {quotes.map((quote, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`rounded-3xl p-7 sm:p-8 md:p-10 relative overflow-visible ${quote.bg} group transition-all duration-300`}
            >
              {/* Quote Icon */}
              <div className={`absolute -top-5 sm:-top-6 -left-3 sm:-left-4 ${quote.color} text-5xl sm:text-6xl md:text-7xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.5)]`}>
                <FaQuoteLeft />
              </div>
              
              <p className="text-base sm:text-lg md:text-xl font-medium relative z-10 italic mt-3 sm:mt-4 text-center leading-relaxed text-gray-200">
                "{quote.text}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Quotes;
