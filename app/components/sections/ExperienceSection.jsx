
"use client";

import Image from 'next/image';
import { ScrollReveal, StaggerReveal } from '../animations/ScrollReveal';
import { Calendar, Users, Award, ChefHat } from "lucide-react";

const stats = [
    { icon: Calendar, value: "11+", label: "Years of Hospitality" },
    { icon: Users, value: "10k+", label: "Happy Guests" },
    { icon: ChefHat, value: "50+", label: "Authentic Dishes" },
];

export function ExperienceSection() {
    return (
        <section id="experience" className="relative py-32 bg-[#0A0A0A]">
            {/* Decorative line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />

            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Image side */}
                    <ScrollReveal className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src="/images/redchilliesFrontView.jpeg"
                                alt="Red Chillies restaurant front view"
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                        </div>

                        {/* Floating accent box */}
                        <div className="absolute -bottom-8 lg:right-8 bg-[#111111] border border-[#D4AF37]/30 p-8 max-w-xs">
                            <p className="font-serif text-3xl text-[#D4AF37] mb-2">Est. 2015</p>
                            <p className="text-[#CCCCCC] text-sm tracking-wide">
                                A decade of culinary passion, local flavors, and genuine hospitality
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Content side */}
                    <div className="lg:pl-8" id="story">
                        <ScrollReveal>
                            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4">
                                Our Philosophy
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
                                Where Every Dish Tells a <span className="text-[#D4AF37]">Story</span>
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <p className="text-[#CCCCCC] text-lg leading-relaxed mb-6">
                                Our philosophy is centered on warmth and authenticity: source fresh local ingredients,
                                honor traditional Nepali spice blends, and serve every meal with genuine hospitality.
                                Every dish is crafted to celebrate rich culinary heritage and bring people together.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <p className="text-[#999999] leading-relaxed mb-12">
                                From the fertile plains of Nawalparasi to local organic farms, we select ingredients
                                at their peak freshness. Whether you are gathering with family for a festive feast or enjoying
                                a casual dinner with friends, we ensure every visit feels like coming home.
                            </p>
                        </ScrollReveal>

                        {/* Stats */}
                        <StaggerReveal className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10" stagger={0.15}>
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center lg:text-left">
                                    <stat.icon className="w-6 h-6 text-[#D4AF37] mx-auto lg:mx-0 mb-3" />
                                    <p className="font-serif text-3xl lg:text-4xl text-white mb-1">{stat.value}</p>
                                    <p className="text-[#999999] text-xs tracking-widest uppercase">{stat.label}</p>
                                </div>
                            ))}
                        </StaggerReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}