
"use client";

import Image from 'next/image';
import { ScrollReveal, StaggerReveal } from '../animations/ScrollReveal';

import { Award, ChefHat, Star } from 'lucide-react';

const chefs = [
    {
        name: "Bhesh Bahadur Adhikari",
        role: "Owner / Managing Director",
        specialty: "Authentic Himalayan & Fusion Cuisine",
        accolades: "Culinary Visionary of the Year",
        image: "/images/owner.jpg",
        bio: "A true visionary dedicated to showcasing the warmth of Nepali hospitality, Bhesh leads with passion to create unforgettable dining experiences rooted in excellence.",
    },
    {
        name: "Birendra Sangyabo Tamang",
        role: "Executive Head Chef",
        specialty: "Artisanal Desserts & Modern Gastronomy",
        accolades: "National Pastry Excellence Award",
        image: "/images/chefbirendra.jpeg",
        bio: "Blending rich Himalayan traditions with contemporary techniques, Birendra crafts every dish into a stunning masterpiece of flavor and artistry.",
    },
    {
        name: "Amit Basnet",
        role: "Sous Chef",
        specialty: "Traditional Pan-Asian & Local Flavors",
        accolades: "Master of Flavor Craft",
        image: "/images/amitbasnetcook.png",
        bio: "With over 15 years of dedicated culinary practice, Amit brings authenticity, precision, and immense heart to every meal he prepares.",
    },
];

export function ChefsSection() {
    return (
        <section id="chefs" className="relative py-32 bg-[#0A0A0A]">
            {/* Background texture */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                    }}
                />
            </div>

            <div className="container mx-auto px-6 lg:px-16 relative z-10">
                {/* Section header */}
                <div className="text-center mb-20">
                    <ScrollReveal>
                        <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4">
                            Meet Our Team
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                            Crafted by <span className="text-[#D4AF37]">Masters</span>
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <p className="text-[#CCCCCC] text-lg max-w-2xl mx-auto">
                            Our world-renowned chefs bring decades of experience and a passion
                            for perfection to every dish they create.
                        </p>
                    </ScrollReveal>
                </div>

                {/* Chefs grid */}
                <StaggerReveal
                    className="grid md:grid-cols-3 gap-8 lg:gap-12"
                    stagger={0.2}
                >
                    {chefs.map((chef, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            {/* Image container */}
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-[#111111]">
                                <Image
                                    src={chef.image}
                                    alt={chef.name}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />

                                {/* Accolade badge */}
                                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                                    <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                                    <span className="text-[#D4AF37] text-sm font-medium">{chef.accolades}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="relative">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-serif text-2xl text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                                            {chef.name}
                                        </h3>
                                        <p className="text-[#D4AF37] text-sm tracking-wide">{chef.role}</p>
                                    </div>
                                    <ChefHat className="w-6 h-6 text-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-colors duration-300" />
                                </div>

                                <p className="text-[#999999] text-sm mb-3">{chef.specialty}</p>
                                <p className="text-[#CCCCCC] text-sm leading-relaxed">{chef.bio}</p>

                                {/* Hover line */}
                                <div className="absolute -bottom-4 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-500" />
                            </div>
                        </div>
                    ))}
                </StaggerReveal>

                {/* Decorative element */}
                <div className="flex justify-center mt-20">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
                        <Award className="w-8 h-8 text-[#D4AF37]" />
                        <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
                    </div>
                </div>
            </div>
        </section>
    );
}