'use client';

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react"; 

// --- NEW SOPHISTICATED COLOR PALETTE ---
const COLORS = {
  bgLight: "#F9FAFB",  // Light background (Section Background)
  primary: "#C99A2E",  // Bold Gold/Mustard (Highlight/CTA)
  secondaryText: "#6B7280", // Gray for body text
  headingDark: "#111827", // Dark for main headings
  cardBg: "#FFFFFF", // White for card background
  lightAccent: "#F3F4F6", // Light accent for subtle highlights
  goldLight: "#E5B84E", // Lighter gold for hover states
};

// Framer Motion variant for the section header
const headerVariant = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// --- Contact Detail Card Component with New Shape ---
const ContactCard = ({ Icon, title, value, link, index }) => (
  <motion.div 
    className="relative flex flex-col items-start p-8 overflow-hidden group"
    style={{ 
      backgroundColor: COLORS.cardBg,
      boxShadow: `0 10px 30px rgba(0, 0, 0, 0.5)`,
      clipPath: 'polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%)', // Angled bottom-right corner
    }}
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, delay: index * 0.15 }}
    whileHover={{ y: -5, transition: { duration: 0.3 } }}
  >
    {/* Decorative light accent line */}
    <div 
      className="absolute top-0 left-0 w-1 h-full transition-all duration-300 group-hover:w-2"
      style={{ backgroundColor: COLORS.primary }}
    />
    
    {/* Light glow effect on hover */}
    <div 
      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
      style={{ backgroundColor: COLORS.lightAccent }}
    />
    
    <div className="relative z-10 flex items-center gap-4 mb-4">
      <div 
        className="p-4 transition-all duration-300 group-hover:scale-110"
        style={{ 
          backgroundColor: COLORS.primary, 
          color: COLORS.bgDark,
          clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' // Octagon shape
        }}
      >
        <Icon className="w-7 h-7" />
      </div>
      
      <h3 className="text-2xl font-bold" style={{ color: COLORS.headingLight, fontFamily: 'var(--font-oswald)' }}>
        {title}
      </h3>
    </div>
    
    <div className="relative z-10 ml-1">
      {link ? (
        <a 
          href={link} 
          className="text-lg font-medium transition-all duration-200 hover:translate-x-1 inline-block"
          style={{ color: COLORS.secondaryText }}
        >
          {value}
          <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1" style={{ color: COLORS.primary }}>→</span>
        </a>
      ) : (
        <p className="text-lg font-medium" style={{ color: COLORS.secondaryText }}>{value}</p>
      )}
    </div>
    
    {/* Corner accent */}
    <div 
      className="absolute bottom-0 right-0 w-16 h-16 opacity-20"
      style={{ 
        backgroundColor: COLORS.primary,
        clipPath: 'polygon(100% 0, 100% 100%, 0 100%)'
      }}
    />
  </motion.div>
);

// --- Main Component ---
export default function ContactUsSection() {
  return (
    // Section Container: Deep Dark Background with diagonal accent
    <section className="relative py-24 sm:py-36 overflow-hidden" style={{ backgroundColor: COLORS.bgDark }} aria-labelledby="contact-heading">
      {/* Decorative diagonal light accent */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 opacity-5"
        style={{ 
          backgroundColor: COLORS.lightAccent,
          clipPath: 'polygon(100% 0, 100% 100%, 0 0)'
        }}
      />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Headline & Invitation with new layout */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            className="inline-block mb-6 px-6 py-2"
            style={{ 
              backgroundColor: COLORS.cardBg,
              clipPath: 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)'
            }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: COLORS.primary }}>
              Get In Touch
            </span>
          </motion.div>
          
          <motion.h2 
            id="contact-heading"
            className="text-4xl sm:text-6xl font-extrabold tracking-tighter mb-6 leading-tight"
            style={{ color: COLORS.headingLight, fontFamily: 'var(--font-oswald)' }}
            variants={headerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Let's Build the Future of Textiles 
            <span style={{ color: COLORS.primary }}> Together</span>
          </motion.h2>
          
          <motion.p 
            className="text-xl leading-relaxed"
            style={{ color: COLORS.secondaryText }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Connect with us to explore strategic partnerships, discuss bulk orders, or discover our sustainable fabric solutions.
          </motion.p>
        </div>

        {/* Contact Information Grid with staggered layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <ContactCard 
            Icon={Phone} 
            title="Phone Support" 
            value="+91 99250 68543" 
            link="tel:+919925068543"
            index={0}
          />
          <ContactCard 
            Icon={Mail} 
            title="Email Inquiry" 
            value="sonalbhungaliya@gmail.com" 
            link="mailto:sonalbhungaliya@gmail.com"
            index={1}
          />
          <ContactCard 
            Icon={MapPin} 
            title="Headquarters" 
            value="Surat, Gujarat 394540" 
            link="#"
            index={2}
          />
        </div>
        
        {/* Final CTA Button with new shape */}
        <div className="flex justify-center">
          <motion.a 
            href="mailto:sonalbhungaliya@gmail.com?subject=Inquiry%20from%20Website"
            className="relative inline-flex items-center justify-center px-14 py-6 text-xl font-extrabold uppercase 
                       transition-all duration-300 overflow-hidden group"
            style={{ 
              backgroundColor: COLORS.primary, 
              color: COLORS.bgDark, 
              fontFamily: 'var(--font-oswald)',
              clipPath: 'polygon(5% 0, 100% 0, 95% 100%, 0 100%)'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Hover light effect */}
            <span 
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              style={{ backgroundColor: COLORS.lightAccent }}
            />
            
            <Send className="w-6 h-6 mr-3 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="relative z-10">Send Us an Email</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}