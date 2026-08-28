
"use client";

import { motion } from 'framer-motion';
import { BackgroundPaths } from '../ui/background-paths';
import { FloatingCulinary } from '../3d/FloatingCulinary';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
    return (
        <section className="relative min-h-screen overflow-hidden">
            <BackgroundPaths
                title="Welcome to Red Chillies"
                subtitle="Experience authentic flavors & nepali hospitality in Kawasoti"
            />

            {/* 3D Element - positioned on the right */}
            {/* <div className=" lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 pointer-events-none">
                <FloatingCulinary />
            </div> */}
            {/* 3D Element - positioned on the right */}
            <div className="lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 pointer-events-none z-20">
                <FloatingCulinary />
            </div>

            {/* CTA Buttons */}
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 hidden flex-col sm:flex sm:flex-row gap-4 w-full sm:w-auto px-6 sm:px-0">
                <motion.a
                    href="#reservations"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.8 }}
                    className="group relative px-10 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-medium tracking-widest text-sm uppercase overflow-hidden transition-all duration-500 hover:text-[#0A0A0A] text-center"
                >
                    <span className="relative z-10">Book a Table</span>
                    <div className="absolute inset-0 bg-[#D4AF37] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                </motion.a>

                <motion.a
                    href="#menu"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 2 }}
                    className="px-10 py-4 text-[#CCCCCC] font-medium tracking-widest text-sm uppercase border-2 border-transparent hover:border-[#CCCCCC]/30 transition-all duration-300 text-center"
                >
                    Explore Menu
                </motion.a>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-[#D4AF37]"
                >
                    <ChevronDown className="w-8 h-8" />
                </motion.div>
            </motion.div>
        </section>
    );
}