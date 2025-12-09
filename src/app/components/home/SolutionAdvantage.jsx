'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBolt,
  FaShieldAlt,
  FaLeaf,
  FaHandsHelping,
  FaLightbulb,
  FaRobot,
} from 'react-icons/fa';

// --- CONFIGURATION ---
const PRIMARY_BG_LIGHT = 'bg-white';
const ACCENT_CLASS = 'text-[#C99A2E]';
const ACCENT_BG_CLASS = 'bg-[#C99A2E]';
const TEXT_DARK = 'text-gray-900';
const TEXT_MUTED = 'text-gray-600';
const ACCENT_COLOR = '#C99A2E'; // FIXED: Added missing constant

// --- DATA STRUCTURE ---
const advantages = [
  {
    icon: FaBolt,
    title: 'Lightning-Fast Turnaround',
    details:
      'Guaranteed 18-day delivery for bulk orders. 40% faster than industry averages, ensuring speed to market.',
    highlight: '18-day delivery',
  },
  {
    icon: FaShieldAlt,
    title: 'Military-Grade Precision',
    details:
      '99.2% defect-free output guaranteed through 112 dedicated quality checkpoints and rigid protocols.',
    highlight: '99.2% defect-free output',
  },
  {
    icon: FaLeaf,
    title: 'Sustainability Built-In',
    details:
      '40% lower water usage with closed-loop systems. OEKO-TEX & GOTS certified compliance.',
    highlight: '40% lower water usage',
  },
  {
    icon: FaHandsHelping,
    title: 'End-to-End Control',
    details:
      'Complete in-house yarn-to-fabric production ensures uncompromising quality, consistency, and cost efficiency.',
    highlight: 'Complete in-house production',
  },
  {
    icon: FaLightbulb,
    title: 'Bespoke Innovation',
    details:
      'Access to 3,500+ fabric variations and custom weave development for unique product needs.',
    highlight: '3,500+ fabric variations',
  },
  {
    icon: FaRobot,
    title: 'Smart Factory Ecosystem',
    details:
      'AI-powered loom optimization and real-time production analytics minimize errors and maximize throughput.',
    highlight: 'AI-powered optimization',
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 70, damping: 10 },
  },
};

// --- CURVED FLOW ITEM COMPONENT ---
const CurvedFlowItem = ({ icon: Icon, title, details, highlight, index }) => {
  const isEven = index % 2 === 0;

  const marginClass =
    index === 1 || index === 4
      ? 'mt-10 mb-10'
      : index === 0 || index === 3
      ? 'mt-0 mb-10'
      : 'mt-10 mb-10';

  return (
    <motion.div
      variants={itemVariants}
      className={`w-full md:w-1/2 lg:w-1/3 xl:w-1/4 px-4 ${marginClass} flex ${
        isEven ? 'justify-start' : 'justify-end'
      }`}
    >
      <div
        className={`w-full max-w-sm p-6 bg-gray-50 rounded-2xl shadow-xl border-t-4 ${
          isEven ? 'border-r-4' : 'border-l-4'
        } border-transparent hover:border-[#C99A2E] transition-all duration-300 transform hover:scale-[1.03]`}
      >
        {/* Numbered Icon */}
        <div className="flex items-center space-x-3 mb-4">
          <div
            className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-bold ${ACCENT_BG_CLASS} flex-shrink-0`}
          >
            {index + 1}
          </div>
          <div className="p-2 rounded-full bg-yellow-100">
            <Icon className={`w-5 h-5 ${ACCENT_CLASS}`} />
          </div>
        </div>

        <h3 className={`text-xl font-bold ${TEXT_DARK} mb-2`}>{title}</h3>

        <div
          className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${ACCENT_BG_CLASS} text-white shadow-sm mb-3`}
        >
          {highlight}
        </div>

        <p className={`text-sm ${TEXT_MUTED}`}>{details}</p>
      </div>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
const SolutionCurvedFlow = () => {
  return (
    <section className={`py-16 sm:py-24 ${PRIMARY_BG_LIGHT} overflow-hidden`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* HEADLINE */}
        <motion.div
          className="text-center mb-16 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div variants={itemVariants}>
            <p
              className={`text-xs uppercase font-bold tracking-widest ${ACCENT_CLASS} mb-2`}
            >
              Our Solution
            </p>

            <h2
              className="text-4xl font-extrabold tracking-tight sm:text-5xl leading-tight"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              <span
                style={{
                  color: ACCENT_COLOR,
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                The Ananta Prime Advantage
              </span>

              <span className="text-gray-800">
                Your Strategic Textile Innovation Hub
              </span>
            </h2>

            <p className={`text-lg sm:text-xl mt-5 ${TEXT_MUTED}`}>
              We provide an end-to-end vertical manufacturing solution that
              directly addresses the industry's critical pain points with unmatched
              efficiency.
            </p>
          </motion.div>
        </motion.div>

        {/* CURVED FLOW FEATURE LIST */}
        <div className="relative">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-full h-1 bg-gray-200 hidden lg:block"></div>
          </div>

          <motion.div
            className="flex flex-wrap justify-center relative z-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
          >
            {advantages.map((advantage, index) => (
              <CurvedFlowItem key={index} {...advantage} index={index} />
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <a
            href="#contact"
            className={`inline-flex items-center justify-center px-10 py-4 border border-transparent 
              text-lg font-medium rounded-lg text-white ${ACCENT_BG_CLASS} 
              shadow-lg shadow-yellow-700/40 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5`}
          >
            Schedule a Consultation and Cut Lead Times Today →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionCurvedFlow;
