'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaMoneyBillWave, FaRocket, FaChevronDown } from 'react-icons/fa';

// --- CONFIGURATION ---
const PRIMARY_BG_LIGHT = 'bg-white';
const ACCENT_CLASS = 'text-[#C99A2E]';
const ACCENT_BG_CLASS = 'bg-[#C99A2E]';
const TEXT_DARK = 'text-gray-900';
const TEXT_MUTED = 'text-gray-600';
const ACCENT_HEX = '#C99A2E'; // FIXED: Proper value for inline styles

// --- ANIMATION VARIANTS ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
            delayChildren: 0.2
        }
    }
};

const blockVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: "spring",
            stiffness: 80,
            damping: 15,
            duration: 0.8
        }
    }
};

// FIXED: Missing itemVariants (used in headline motion)
const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7 }
    }
};

// --- DATA STRUCTURE ---
const differentiators = [
    {
        icon: FaCheckCircle,
        title: 'Zero Defect Guarantee',
        stat: '99.2% Quality',
        detail: 'Superior precision that minimizes waste and ensures reliability.',
        comparison: 'vs. Industry 95%',
    },
    {
        icon: FaMoneyBillWave,
        title: 'Cost Advantage',
        stat: '30% Efficiency',
        detail: 'Vertical integration cuts middlemen and streamlines production for maximum savings.',
        comparison: 'Vertical Integration Savings',
    },
    {
        icon: FaRocket,
        title: 'Future-Ready',
        stat: 'AI-Driven Tech',
        detail: 'Leveraging AI and smart manufacturing for unmatched scalability and long-term reliability.',
        comparison: 'Tech-Driven Approach',
    },
];

// --- FLOW PATH BLOCK COMPONENT ---
const FlowPathBlock = ({ icon: Icon, title, stat, detail, comparison, index, isLast }) => (
    <motion.div
        variants={blockVariants}
        className="flex w-full relative"
    >
        {/* Flow Path Icons */}
        <div className="flex flex-col items-center mr-6">
            <div className={`p-3 rounded-full ${ACCENT_BG_CLASS} shadow-lg z-10 flex-shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
            </div>

            {!isLast && <div className="w-0.5 h-full bg-gray-300 my-1"></div>}

            {isLast && <FaChevronDown className="text-gray-300 w-4 h-4 mt-1" />}
        </div>

        {/* Content Card */}
        <div className="flex-grow p-6 sm:p-8 mb-8 bg-gray-50 rounded-xl border-l-4 border-r-4 border-transparent hover:border-r-[#C99A2E] transition-all duration-300 shadow-lg hover:shadow-xl">
            <h3 className={`text-2xl font-bold ${TEXT_DARK} mb-2`}>{title}</h3>

            <p className={`text-4xl font-extrabold ${ACCENT_CLASS} mb-3`}>
                {stat}
            </p>

            <p className={`text-base ${TEXT_MUTED} mb-4`}>{detail}</p>

            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 ${ACCENT_CLASS}`}>
                {comparison}
            </span>
        </div>
    </motion.div>
);

// --- MAIN COMPONENT ---
const ChooseAnantaPrime = () => {
    return (
        <section className={`py-16 sm:py-24 ${PRIMARY_BG_LIGHT} overflow-hidden`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">

                {/* HEADLINE */}
                <motion.div
                    className="text-center mb-16 max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <motion.div variants={itemVariants}>
                        <p className={`text-xs uppercase font-bold tracking-widest ${ACCENT_CLASS} mb-2`}>
                            Why Choose Ananta Prime?
                        </p>

                        <h2
                            className="text-4xl font-extrabold tracking-tight sm:text-5xl leading-tight"
                            style={{ fontFamily: 'var(--font-oswald)' }}
                        >
                            <span className="text-gray-800">
                                The Competitive Edge
                            </span>
                        </h2>

                        <p className={`text-lg sm:text-xl mt-5 ${TEXT_MUTED}`}>
                            We are not just a supplier; we are a partner in your growth, offering guarantees that redefine industry standards.
                        </p>
                    </motion.div>
                </motion.div>

                {/* FLOW BLOCKS */}
                <motion.div
                    className="flex flex-col items-start w-full"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {differentiators.map((diff, index) => (
                        <FlowPathBlock
                            key={index}
                            {...diff}
                            index={index}
                            isLast={index === differentiators.length - 1}
                        />
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                >
                    <a
                        href="#request-quote"
                        className={`inline-flex items-center justify-center px-10 py-4 border border-transparent 
                        text-lg font-medium rounded-lg text-white ${ACCENT_BG_CLASS} 
                        shadow-lg shadow-yellow-700/40 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5`}
                    >
                        Request a Quote and Start Saving Today →
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ChooseAnantaPrime;
