'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaHourglassHalf, FaRegThumbsDown, FaShippingFast, FaPalette, FaLeaf } from 'react-icons/fa';

// --- CONFIGURATION ---
const PRIMARY_BG_LIGHT = 'bg-gray-50';
const CARD_BG_LIGHT = 'bg-white';
const ACCENT_COLOR = '#C99A2E';
const TEXT_DARK = 'text-gray-800';
const TEXT_MUTED = 'text-gray-500';

const COLORS = {
    primary: '#0B0E3C'
};

// --- ANIMATION VARIANTS ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.3
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 10
        }
    }
};

// --- DATA STRUCTURE ---
const challenges = [
    {
        icon: FaHourglassHalf,
        title: 'Slow Turnaround',
        description: '45-60 day lead times cripple your speed to market, causing lost sales and missed trends.',
        problem: '45-60 day lead times',
        solutionMetric: 'Speed to Market'
    },
    {
        icon: FaRegThumbsDown,
        title: 'Inconsistent Quality',
        description: 'Up to 15% rejection rates increase your costs, destroy efficiency, and cause significant delays.',
        problem: 'Up to 15% rejection rates',
        solutionMetric: 'Cost & Delays'
    },
    {
        icon: FaShippingFast,
        title: 'Fragmented Supply Chain',
        description: 'Lack of end-to-end control and coordination leads to frequent, unpredictable 30% production delays.',
        problem: 'Fragmented supply chain',
        solutionMetric: 'Production Delays'
    },
    {
        icon: FaPalette,
        title: 'Limited Customization',
        description: 'Rigid, large-scale production lines resist small-batch innovation, stifling creativity and agility.',
        problem: 'Rigid production lines',
        solutionMetric: 'Small-Batch Innovation'
    },
    {
        icon: FaLeaf,
        title: 'Unsustainable Practices',
        description: 'Higher carbon and water footprints harm the planet, impacting your brand reputation and compliance.',
        problem: 'High carbon/water footprints',
        solutionMetric: 'Brand & Planet'
    },
];

// --- CHALLENGE CARD COMPONENT ---
const ChallengeCard = ({ icon: Icon, title, description, problem }) => (
    <motion.div
        variants={itemVariants}
        className={`${CARD_BG_LIGHT} border border-gray-200 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl 
                        transition-all duration-300 ease-in-out transform hover:scale-[1.02]
                        flex flex-col space-y-4`}
    >
        <div className="flex items-center space-x-4">
            {/* Icon Container */}
            <div
                className="p-3 rounded-full"
                style={{ backgroundColor: `${ACCENT_COLOR}20` }}
            >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: ACCENT_COLOR }} />
            </div>

            <h3 className={`text-xl font-bold ${TEXT_DARK}`}>
                {title}
            </h3>
        </div>

        <p className={`text-sm ${TEXT_MUTED} flex-grow`}>
            {description}
        </p>

        <div className="pt-2 border-t border-gray-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                Core Issue: <span style={{ color: ACCENT_COLOR }} className="font-normal normal-case">{problem}</span>
            </p>
        </div>
    </motion.div>
);

// --- MAIN COMPONENT ---
const ProblemAndOpportunity = () => {
    return (
        <section className={`py-16 sm:py-24 ${PRIMARY_BG_LIGHT} overflow-hidden`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                {/* HEADLINE */}
                <motion.div
                    className="text-center mb-12 sm:mb-16 md:mb-20 max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2
                        className="text-4xl font-extrabold tracking-tight sm:text-5xl leading-tight"
                        style={{ fontFamily: 'var(--font-oswald)' }}
                    >
                        <span style={{ color: ACCENT_COLOR, display: "block", marginBottom: "8px" }}>
                            The Textile Industry is Evolving.
                        </span>

                        <span className="text-gray-800">
                            Are Your Suppliers?
                        </span>
                    </h2>
                    <p className={`text-lg sm:text-xl mt-5 ${TEXT_MUTED}`}>
                        The global textile market is booming, but traditional manufacturing struggles to keep up with modern demands for speed, customization, and sustainability.
                    </p>
                </motion.div>

                {/* --- NEW BALANCED GRID (2-1-1-1 layout) --- */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {/* Card 1: HIGHLIGHTED (Spans 2 columns) */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <ChallengeCard {...challenges[0]} />
                    </motion.div>

                    {/* Card 2: Takes the remaining 1 column in the first row */}
                    <ChallengeCard {...challenges[1]} />
                    {challenges.slice(2).map((challenge, index) => (
                        <ChallengeCard key={index} {...challenge} />
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default ProblemAndOpportunity;