'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, Globe, Droplets, Zap, CheckCircle } from "lucide-react";


const COLORS = {
  bgLight: "#FFFFFF",
  cardLight: "#F8F8F8",
  primary: "#0B0E3C",
  accent: "#C99A2E",
};

/**
 * Metric Card Component with Fixed Dimensions
 */
const MetricCard = ({ value, label, Icon }) => (
  <motion.div

    whileHover={{
      scale: 1,
      boxShadow: `inset 0 0 10px ${COLORS.primary}20, 0 0 0 4px ${COLORS.accent}a0`,
    }}

    // KEY CHANGES HERE:
    // 1. Added explicit width: w-[240px] (You can adjust this value)
    // 2. Maintained fixed height: h-[200px]
    // 3. Ensured flex-shrink-0 to prevent shrinking
    className="relative flex flex-col items-center justify-center 
        w-[240px] h-[200px] flex-shrink-0 
        p-6 rounded-xl transition-all duration-300 mx-3 cursor-pointer overflow-hidden"
    style={{
      backgroundColor: COLORS.cardLight,
      boxShadow: `0 5px 15px rgba(0, 0, 0, 0.05)`,
      border: `1px solid ${COLORS.primary}10`,
      transition: 'box-shadow 0.3s ease-in-out',
    }}
  >

    <motion.div
      className="absolute inset-0 border-4 rounded-xl pointer-events-none"
      style={{ borderColor: COLORS.accent, opacity: 0 }}
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1, transition: { duration: 0.2 } }}
    />

    {/* Icon Container (already fixed w-12 h-12) */}
    <div className="relative z-10 flex items-center justify-center mb-3 w-12 h-12 rounded-full flex-shrink-0"
      style={{ backgroundColor: COLORS.primary, color: COLORS.cardLight }}>
      <Icon className="w-6 h-6" />
    </div>

    {/* Value */}
    <p
      className="relative z-10 text-2xl sm:text-3xl font-extrabold leading-none"
      style={{ color: COLORS.primary }}
    >
      {value}
    </p>

    {/* Label (allows wrapping) */}
    <p
      className="relative z-10 mt-2 text-sm sm:text-base font-medium text-center text-wrap uppercase tracking-wider"
      style={{ color: COLORS.accent }}
    >
      {label}
    </p>

  </motion.div>
);

// ---

export default function InfiniteMetricsSection() {
  const [isPaused, setIsPaused] = useState(false);

  const metrics = [
    { value: '200+', label: 'B2B Clients', icon: Users },
    { value: '40%', label: 'Repeat Order Rate', icon: TrendingUp },
    { value: '12', label: 'Countries Served', icon: Globe },
    { value: '1.2M Liters', label: 'Water Saved Annually', icon: Droplets },
    { value: '30%', label: 'Energy Reduction via Solar', icon: Zap },
    { value: '99.2%', label: 'Defect-Free Output', icon: CheckCircle }
  ];

  const seamlessMetrics = [...metrics, ...metrics];

  return (
    <section className="py-24 sm:py-40 overflow-hidden" style={{ backgroundColor: COLORS.bgLight }} aria-label="Continuous Performance Metrics">

      <div className="text-center mb-12 max-w-4xl mx-auto px-6">
        <h2
          className="text-4xl font-extrabold tracking-tight sm:text-5xl"
          style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}
        >
          PROVEN PERFORMANCE DATA
        </h2>
        <p
          className="mt-4 text-xl"
          style={{ color: COLORS.primary, opacity: 0.8 }}
        >
          Continuous metrics that define industry leadership.
        </p>
      </div>

      <div
        className="relative w-full max-w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        <div
          className={`flex whitespace-nowrap animate-scroll ${isPaused ? 'animation-pause' : ''}`}
        >
          {seamlessMetrics.map((metric, index) => (
            <MetricCard
              key={index}
              value={metric.value}
              label={metric.label}
              Icon={metric.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
