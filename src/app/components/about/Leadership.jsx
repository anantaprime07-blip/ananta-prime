'use client';

import React from "react";
import { motion } from "framer-motion";
import { Zap, Leaf, ShieldCheck } from "lucide-react";

// Define your specific custom colors (Theme is MODIFIED for Light BG)
const COLORS = {
  bgLight: "#F8F8F8", // New very light background color
  primary: "#0B0E3C", // Deep Indigo/Navy (Used for Headings/Strong text)
  accent: "#C99A2E", 
  cardLight: "#FFFFFF", // White Card Background
  textDark: "#4B5563", // Slightly softer dark text for light background contrast
  textLight: "#FFFFFF", // White text (still useful for text *on* the primary color)
};

// Framer Motion variants for staggered card entry
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1, // Faster stagger for a modern feel
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

// --- Team Member Card Component with Clean, Bordered Shape ---
const TeamCard = ({ name, role, description, Icon, index }) => (
  <motion.div
    className="relative flex flex-col items-center text-center p-8 transition-all duration-300 h-full overflow-hidden 
group"
    style={{
      backgroundColor: COLORS.cardLight,
      color: COLORS.textDark,
      // **SHAPE CHANGE: Simple Rectangular Shape**
      borderRadius: '8px', // Subtle rounding
      border: `1px solid #E5E7EB`, // Light gray border
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)', // Very subtle shadow
    }}
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    whileHover={{ y: -5, boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)', border: `1px solid ${COLORS.accent}` }} // Gold border on hover
  >

    {/* **SHAPE/STYLE CHANGE 1: Icon Wrapper** - Circle with Gold Background */}
    <div
      className="mb-6 w-24 h-24 rounded-full overflow-hidden flex items-center justify-center transition-transform duration-300"
      style={{
        backgroundColor: COLORS.accent, // Solid Gold background
        color: COLORS.cardLight, // White Icon
      }}
    >
      <Icon className="w-10 h-10" />
    </div>

    <h3 className="text-2xl font-bold mb-1" style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}>
      {name}
    </h3>
    <p className="text-sm font-semibold mb-6 uppercase tracking-widest" style={{ color: COLORS.accent }}>
      {role}
    </p>

    <p className="text-base leading-relaxed" style={{ color: COLORS.textDark }}>
      {description}
    </p>

    {/* Subtle Gold Line Divider */}
    <div
      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/3 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ backgroundColor: COLORS.accent }}
    />

  </motion.div>
);

// --- Main Component ---
export default function LeadershipSection() {
  const teamMembers = [
    {
      name: 'Sonalben Bhungaliya',
      role: 'Partner',
      description: 'A visionary leader driving strategic growth and vertical integration. Her focus on innovation and efficiency ensures we stay ahead in a competitive market.',
      icon: Zap,
    },
    {
      name: 'Naynaben Mangukiya',
      role: 'Partner',
      description: 'Spearheads sustainability initiatives and compliance, embedding eco-conscious practices across our supply chain in line with global ESG standards.',
      icon: Leaf,
    },
    {
      name: 'Muktaben Golakiya',
      role: 'Partner',
      description: 'Oversees production excellence and client relationships with a sharp eye for quality, ensuring flawless execution and trust with our B2B partners.',
      icon: ShieldCheck,
    }
  ];

  return (
    // **STYLE CHANGE 2: Section Container - Light background**
    <section className="relative py-20 sm:py-32 overflow-hidden" style={{ backgroundColor: COLORS.bgLight }} aria-labelledby="leadership-heading">

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Headline Block (Dark Text) */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <motion.p
            className="text-md font-bold uppercase tracking-[0.2em] mb-2"
            style={{ color: COLORS.accent }}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            OUR VISIONARIES
          </motion.p>
          <motion.h2
            id="leadership-heading"
            className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-4"
            style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Meet the Leadership Team
          </motion.h2>

        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <TeamCard
              key={member.name}
              name={member.name}
              role={member.role}
              description={member.description}
              Icon={member.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}