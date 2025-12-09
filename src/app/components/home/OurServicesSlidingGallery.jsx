'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    FaBoxes,
    FaWarehouse,
    FaRecycle,
    FaIndustry,
    FaChevronRight,
} from 'react-icons/fa';

// --- COLORS ---
const BG_DARK = '#0B0E3C'; // Navy premium base
const ACCENT = '#C99A2E'; // Luxury Gold
const TEXT_LIGHT = 'text-gray-100';
const TEXT_MUTED = 'text-gray-400';

// --- SERVICES DATA ---
const services = [
    {
        icon: FaBoxes,
        title: 'B2B Fabric Supply',
        details:
            'High-quality grey fabric delivered to top apparel brands and exporters with guaranteed batch consistency.',
    },
    {
        icon: FaWarehouse,
        title: 'Wholesale & Bulk Orders',
        details:
            'Reliable high-volume fabric supply with scale advantages and priority shipping for manufacturers.',
    },
    {
        icon: FaRecycle,
        title: 'Sustainable Textile Solutions',
        details:
            'OEKO-TEX & GOTS-certified fabrics with 40% reduced water usage for eco-conscious brands.',
    },
    {
        icon: FaIndustry,
        title: 'Custom Weaving Services',
        details:
            'Technical textile development for medical, automotive, and industrial applications.',
    },
];

// --- ANIMATIONS ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 90, damping: 12 },
    },
};

// --- SERVICE CARD ---
const ServiceCard = ({ icon: Icon, title, details }) => (
    <motion.div variants={cardVariants} className="p-4 sm:p-6">
        <motion.div
            className="
        h-full p-8 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 
        shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300
      "
            whileHover={{ y: -8 }}
        >
            {/* ICON */}
            <div className="p-4 rounded-xl" style={{ backgroundColor: ACCENT }}>
                <Icon className="w-8 h-8 text-[#0B0E3C]" />
            </div>

            {/* TITLE */}
            <h3 className={`text-2xl font-extrabold mt-6 mb-4 ${TEXT_LIGHT}`}>
                {title}
            </h3>

            {/* DETAILS */}
            <p className={`text-base mb-6 ${TEXT_MUTED}`}>{details}</p>

            {/* CTA */}
            <a
                href="#details"
                className="inline-flex items-center text-sm font-semibold"
                style={{ color: ACCENT }}
            >
                Explore Solution <FaChevronRight className="w-3 h-3 ml-2" />
            </a>
        </motion.div>
    </motion.div>
);

// --- MAIN COMPONENT ---
export default function OurServicesGrid() {
    const backgroundImage =
        'https://png.pngtree.com/background/20210711/original/pngtree-gold-luxury-fabric-texture-background-picture-image_1168051.jpg';

    return (
        <section
            className="relative py-20 sm:py-28 overflow-hidden"
            style={{ backgroundColor: BG_DARK }}
        >
            {/* BG IMAGE */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            ></div>

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-[#0B0E3C]/50 backdrop-blur-sm"></div>

            {/* CONTENT WRAPPER */}
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                {/* HEADER */}
                <motion.div
                    className="text-center mb-16 max-w-3xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                     style={{ fontFamily: 'var(--font-oswald)' }}
                >
                    <motion.p
                        variants={cardVariants}
                        className="text-xs uppercase tracking-widest font-bold mb-10"
                        style={{ color: ACCENT }}
                    >
                        Our Services
                    </motion.p>

                    <motion.h2
                        variants={cardVariants}
                        className={`text-4xl sm:text-5xl font-extrabold mt-3 mb-4 ${TEXT_LIGHT}`}
                    >
                        Premium Grey Fabric for Every Need
                    </motion.h2>

                    <motion.p
                        variants={cardVariants}
                        className={`text-lg sm:text-xl ${TEXT_MUTED}`}
                    >
                        We provide tailored fabric solutions built for global manufacturing
                        demands with a commitment to quality, scale, and sustainability.
                    </motion.p>
                </motion.div>

                {/* GRID */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
