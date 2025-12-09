'use client';

import React from "react";
import { motion } from "framer-motion";
import { Factory, Globe, Cpu } from "lucide-react"; 

// Define your specific custom colors
const COLORS = {
  primary: "#0B0E3C", // Deep Indigo/Navy (Text/Main Color)
  accent: "#C99A2E",  // Bold Gold/Mustard (Highlight Color)
  textLight: "#FFFFFF",
};

// Framer Motion variant for the section header
const headerVariant = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Framer Motion variant for staggered growth strategy items
const itemVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.2, // Staggered animation
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

// --- Growth Strategy Item Component ---
const StrategyItem = ({ title, description, Icon, index }) => (
  <motion.div 
    className="flex items-start space-x-4 p-6 rounded-lg border-l-4 h-full"
    style={{ borderColor: COLORS.accent }} // Gold border accent
    custom={index}
    variants={itemVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.5 }}
  >
    <div className="flex-shrink-0 p-3 rounded-full" style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <h3 className="text-xl font-bold mb-1" style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}>
        {title}
      </h3>
      <p className="text-gray-600">
        {description}
      </p>
    </div>
  </motion.div>
);

// --- Main Component ---
export default function VisionFuture() {
  const strategyItems = [
    { 
      title: 'Global Capacity Expansion', 
      description: 'Expanding capacity, entering strategic new markets like the EU & Middle East to capture a larger share of the international grey fabric demand.',
      icon: Globe,
    },
    { 
      title: 'Industry 4.0 Integration', 
      description: 'Integrating advanced technologies like AI and Blockchain into our production process for superior quality control and complete traceability.',
      icon: Cpu,
    },
    { 
      title: 'Operational Scalability', 
      description: 'Optimizing current infrastructure and implementing lean manufacturing processes to achieve new industry benchmarks in efficiency and scalability.',
      icon: Factory,
    }
  ];

  return (
    // Section Container: White background for contrast
    <section className="py-20 sm:py-32 bg-white" aria-labelledby="vision-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Headline & Vision Statement Block */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.h2 
            id="vision-heading"
            className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6"
            style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}
            variants={headerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Building the Future of Textiles
          </motion.h2>
          
          <motion.p 
            className="text-2xl font-medium max-w-3xl mx-auto italic border-y py-6"
            style={{ color: COLORS.primary, borderColor: COLORS.accent }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            "To become India’s most trusted and sustainable grey fabric manufacturer, pioneering innovation in textile production. We aim to set new industry benchmarks in quality, efficiency, and scalability."
          </motion.p>
        </div>

        {/* Growth Strategy Grid */}
        <div className="max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-10" style={{ color: COLORS.primary, fontFamily: 'var(--font-oswald)' }}>
                Our 3-Pillar Growth Strategy
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Note: Strategy items restructured to be 3 core pillars */}
              {strategyItems.map((item, index) => (
                <StrategyItem 
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  Icon={item.icon}
                  index={index}
                />
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}