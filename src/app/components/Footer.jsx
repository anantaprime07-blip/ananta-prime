'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Icon = ({ path, className = "w-5 h-5" }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {path === 'phone' && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6.72-6.72 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.73A15 15 0 0 0 15 15a15 15 0 0 0 6.08 2.18 2 2 0 0 1 1.92 1.74Z" />}
        {path === 'mail' && <><rect width="20" height="16" x="2" y="4" rx="2" ry="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>}
        {path === 'map-pin' && <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>}
        {path === 'truck' && <path d="M10 17l-3-3m0 0l3-3m-3 3h10M2 17h14l4-5V5H2v12zm18 0h-2V7h2M4 20h2m4 0h2m-6-3h6" />}
    </svg>
);

const Footer = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const containerVariants = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    };

    if (!isMounted) {
        return (
            <footer className="relative bg-[#0B0E3C] text-gray-200 font-sans min-h-[50vh] flex flex-col justify-end">
                <div className="absolute inset-0 bg-[#0B0E3C] opacity-80"></div>
                <div className="relative z-10 flex flex-col justify-end flex-grow">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-8 pb-6">
                        <div className="mt-6 sm:mt-8 pt-3 sm:pt-4 text-center">
                            <p className="text-xs sm:text-sm text-[#C99A2E]">
                                © {new Date().getFullYear()} Sonal Bhungaliya. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <motion.footer
            className="relative bg-[#0B0E3C] text-gray-200 font-sans 
                        min-h-[50vh] flex flex-col justify-end overflow-hidden
                        sm:min-h-[40vh] md:min-h-[45vh]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
        >

            {/* Background */}
            <div
                className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/60/77/2e/60772e83c368dd66a1d6571375d9cde0.jpg')] opacity-60
                         bg-center"
                style={{ zIndex: 0 }}
            />
            <div className="absolute inset-0 bg-[#C99A2E] opacity-30"></div>

            <div className="relative z-10 flex flex-col justify-end flex-grow">

                {/* MAIN FOOTER AREA */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl 
                                 pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-8">

                    <div className="bg-[#0B0E3C]/80 backdrop-blur-md border border-[#C99A2E]/20 
                                     rounded-2xl sm:rounded-3xl 
                                     p-6 sm:p-8 md:p-10 lg:p-12 
                                     shadow-2xl shadow-black/50">

                        <div className="grid grid-cols-1 sm:grid-cols-2 
                                         md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 lg:gap-16 
                                         pb-6 sm:pb-8">

                            {/* BRAND */}
                            <motion.div
                                className="col-span-1 sm:col-span-2 md:col-span-1 
                                             space-y-3 sm:space-y-4"
                                variants={itemVariants}
                            >
                                <div className="flex items-center space-x-2 text-white">
                                    <Icon path="truck" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#C99A2E] stroke-[3px]" />
                                    <span className="text-xl sm:text-2xl font-extrabold tracking-wider text-[#C99A2E]">
                                        Sonal Bhungaliya
                                    </span>
                                </div>

                                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                                    Building elegant and efficient digital solutions that inspire.
                                </p>
                            </motion.div>

                            {/* NAVIGATION */}
                            <motion.div className="space-y-3 sm:space-y-4" variants={itemVariants}>
                                <h3 className="text-base sm:text-lg font-semibold text-[#C99A2E] uppercase tracking-wider mb-2">
                                    Navigation
                                </h3>
                                <ul className="space-y-2 sm:space-y-3">
                                    <li><a href="/" className="text-sm text-gray-300 hover:text-[#C99A2E]">Home</a></li>
                                    <li><a href="/about" className="text-sm text-gray-300 hover:text-[#C99A2E]">About</a></li>
                                 </ul>
                            </motion.div>

                            {/* CONTACT */}
                            <motion.div className="space-y-3 sm:space-y-4" variants={itemVariants}>
                                <h3 className="text-base sm:text-lg font-semibold text-[#C99A2E] uppercase tracking-wider mb-2">
                                    Contact
                                </h3>

                                <a href="tel:+919925068543" className="flex items-start space-x-2 sm:space-x-3 text-sm sm:text-base text-gray-200 hover:text-[#C99A2E]">
                                    <Icon path="phone" className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A2E]" />
                                    <span>+91 99250 68543</span>
                                </a>

                                <a href="mailto:sonalbhungaliya@gmail.com" className="flex items-start space-x-2 sm:space-x-3 text-sm sm:text-base text-gray-200 hover:text-[#C99A2E]">
                                    <Icon path="mail" className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A2E]" />
                                    <span>sonalbhungaliya@gmail.com</span>
                                </a>
                            </motion.div>

                            {/* ADDRESS */}
                            <motion.div className="space-y-3 sm:space-y-4" variants={itemVariants}>
                                <h3 className="text-base sm:text-lg font-semibold text-[#C99A2E] uppercase tracking-wider mb-2">
                                    Address
                                </h3>

                                <div className="flex items-start space-x-2 sm:space-x-3 text-gray-400">
                                    <Icon path="map-pin" className="w-4 h-4 sm:w-5 sm:h-5 text-[#C99A2E]" />
                                    <address className="not-italic text-xs sm:text-sm leading-relaxed">
                                        Surat, Gujarat 394540, India.
                                    </address>
                                </div>
                            </motion.div>

                        </div>
                    </div>

                    {/* COPYRIGHT */}
                    <motion.div className="mt-6 sm:mt-8 pt-3 sm:pt-4 text-center" variants={itemVariants}>
                        <p className="text-xs sm:text-sm text-[#ffffff]">
                            © {new Date().getFullYear()} Ananta Prime Textile LLP. All rights reserved.
                        </p>
                    </motion.div>

                </div>
            </div>

        </motion.footer>
    );
};

export default Footer;
