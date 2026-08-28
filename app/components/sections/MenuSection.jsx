

"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ScrollReveal, StaggerReveal } from '../animations/ScrollReveal';
import { Leaf, Flame, Fish } from 'lucide-react';

const menuItems = [
    {
        name: "Truffle Risotto",
        description: "Arborio rice, black truffle, aged parmesan, micro herbs",
        price: "€48",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        icon: Leaf,
        category: "Signature",
    },
    {
        name: "Wagyu A5 Tenderloin",
        description: "Japanese wagyu, bone marrow jus, seasonal vegetables",
        price: "€125",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        icon: Flame,
        category: "From the Grill",
    },
    {
        name: "Mediterranean Sea Bass",
        description: "Line-caught bass, saffron beurre blanc, fennel",
        price: "€68",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        icon: Fish,
        category: "Ocean",
    },
];

export function MenuSection() {
    return (
        <section id="menu" className="relative py-32 bg-[#111111]">
            <div className="container mx-auto px-6 lg:px-16">
                {/* Section header */}
                <div className="text-center mb-20">
                    <ScrollReveal>
                        <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4">
                            Curated Selection
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                            Our <span className="text-[#D4AF37]">Signature</span> Dishes
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <p className="text-[#CCCCCC] text-lg max-w-2xl mx-auto">
                            Each dish is crafted with precision and passion, using only the finest
                            seasonal ingredients sourced from around the world.
                        </p>
                    </ScrollReveal>
                </div>

                {/* Menu grid */}
                <StaggerReveal
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    stagger={0.15}
                >
                    {menuItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className="group relative bg-[#0A0A0A] border border-white/5 overflow-hidden"
                            whileHover={{ y: -8 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            {/* Image */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />

                                {/* Category badge */}
                                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0A0A0A]/80 backdrop-blur-sm px-3 py-1.5 border border-[#D4AF37]/30">
                                    <item.icon className="w-3.5 h-3.5 text-[#D4AF37]" />
                                    <span className="text-[#D4AF37] text-xs tracking-widest uppercase">{item.category}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-serif text-2xl text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                                        {item.name}
                                    </h3>
                                    <span className="font-serif text-xl text-[#D4AF37]">{item.price}</span>
                                </div>
                                <p className="text-[#999999] text-sm leading-relaxed">
                                    {item.description}
                                </p>

                                {/* Hover underline effect */}
                                <div className="mt-6 pt-4 border-t border-white/5">
                                    <span className="inline-flex items-center text-[#CCCCCC] text-sm tracking-wide group-hover:text-[#D4AF37] transition-colors duration-300">
                                        View Details
                                        <svg
                                            className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </div>
                            </div>

                            {/* Hover border effect */}
                            <div className="absolute inset-0 border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/30 transition-colors duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </StaggerReveal>

                {/* View full menu button */}
                <ScrollReveal delay={0.5} className="text-center mt-16">
                    <a
                        href="#full-menu"
                        className="inline-block px-12 py-4 border border-[#D4AF37] text-[#D4AF37] font-medium tracking-widest text-sm uppercase hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300"
                    >
                        View Full Menu
                    </a>
                </ScrollReveal>
            </div>
        </section>
    );
}