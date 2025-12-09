"use client";

import React from "react";
import { motion } from "framer-motion";

const PRIMARY_DARK = "#0B0E3C";
const ACCENT_GOLD = "#C99A2E";

// NOTE: Live animation components (BackgroundLoomMotion, AccentLines, FloatingTextileElement)
// have been removed as requested, leaving only the content entry animations.

// ------------------------------------
// Animation Variants (Content Entry) - KEPT
// ------------------------------------
const containerVariants = {
  hidden: {},
  visible: {
    // Smoother, staggered entry
    transition: { staggerChildren: 0.15, delayChildren: 0.5 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.9 }, // Start slightly lower and smaller
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    // Bouncy spring animation for visibility
    transition: { type: "spring", stiffness: 100, damping: 15, mass: 1 },
  },
};

// MAIN HERO
export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen">
      {/* Blurred Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-xs scale-110"
        style={{
          backgroundImage: "url('/images/bg-1.webp')",
        }}
      ></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* your content goes here */}
      </div>

      <div className="absolute inset-0 bg-[#0B0E3C]/40"></div>
      {/* Content Container: Centered and full height, optimized for mobile responsiveness */}
      <div
        className="
          relative mx-auto max-w-7xl px-6 min-h-screen 
          flex flex-col items-center justify-center text-center z-30
          py-20 sm:py-0 // Ensures vertical padding on small screens if content is tall
        "
      >
        <motion.div
          className="max-w-5xl w-full" // Added w-full for better small screen handling
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Sub-Headline (Woven to Perfection) - Responsive text size */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl font-bold leading-relaxed tracking-widest uppercase mt-14 drop-shadow-md"
            style={{ color: ACCENT_GOLD }}
          >
            Precision Engineering, Woven to Perfection
          </motion.p>

          {/* Main Headline (ANANTA PRIME TEXTILE LLP) - One line, responsive sizing */}
          <motion.h1
            variants={itemVariants}
            className="mt-10 font-extrabold tracking-tight text-4xl leading-snug sm:text-5xl xl:text-6xl text-white [text-shadow:_0_5px_15px_rgb(0_0_0_/_0.8)]"
          >
            ANANTA PRIME <span style={{ color: ACCENT_GOLD }}>TEXTILE LLP</span>
          </motion.h1>

          {/* Body Copy - Responsive text size and padding */}
          <motion.p
            variants={itemVariants}
            className="mt-8 text-base sm:text-xl leading-relaxed text-gray-200 drop-shadow-lg mx-auto max-w-3xl px-2"
          >
            <strong>We redefine industrial textiles</strong> with advanced
            automation and sustainable manufacturing. Specializing in
            high-volume, premium grey fabric, our next-gen weaving technology ensures{" "}
            <strong>unmatched consistency and speed-to-market</strong>.
          </motion.p>

          {/* Buttons - Mobile stacking (w-full), web side-by-side (sm:flex-row) */}
          <motion.div
            variants={itemVariants}
            className="mt-12 sm:mt-14 flex flex-col sm:flex-row gap-5 justify-center w-full max-w-md mx-auto sm:max-w-none"
          >
            <motion.a
              href="#"
              className="flex items-center justify-center rounded-xl px-10 py-3 sm:px-14 sm:py-5 text-lg sm:text-xl font-bold shadow-2xl transition-all duration-300 w-full sm:w-auto" // w-full for mobile
              style={{ backgroundColor: ACCENT_GOLD, color: PRIMARY_DARK }}
              whileHover={{
                scale: 1.07,
                boxShadow: `0 0 40px ${ACCENT_GOLD}80`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              Get a Quote
            </motion.a>

            <motion.a
              href="#"
              className="flex items-center justify-center rounded-xl px-10 py-3 sm:px-14 sm:py-5 text-lg sm:text-xl font-bold border-2 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto" // w-full for mobile
              style={{ borderColor: ACCENT_GOLD, color: ACCENT_GOLD }}
              whileHover={{
                borderColor: "white",
                color: "white",
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Infrastructure <span className="ml-3">→</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section >
  );
}