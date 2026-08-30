
"use client";

import { UtensilsCrossed, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaTiktok, FaFacebook } from 'react-icons/fa';
import { ScrollReveal } from '../animations/ScrollReveal';
import Link from 'next/link';

export function FooterSection() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-20 bg-[#0A0A0A] border-t border-white/5">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid md:grid-cols-4 gap-12 lg:gap-16 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <ScrollReveal>
                            <div className="flex items-center gap-3 mb-6">
                                <UtensilsCrossed className="w-10 h-10 text-[#D4AF37]" />
                                <span className="font-serif text-3xl text-white">Red Chillies</span>
                            </div>
                            <p className="text-[#999999] leading-relaxed max-w-md mb-6">
                                A culinary destination in Kawasoti bringing together rich local flavors,
                                authentic Nepali spices, and memorable dining experiences since 2015.
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star} className="text-[#D4AF37]">★</span>
                                    ))}
                                </div>
                                <span className="text-[#999999] text-sm">Authentic Dining Experience</span>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Quick links */}
                    <div>
                        <ScrollReveal delay={0.1}>
                            <h4 className="text-white font-medium tracking-wide mb-6">Experience</h4>
                            <ul className="space-y-3">
                                {[
                                    { name: 'Our Story', href: '#story' },
                                    { name: 'The Menu', href: '#menu' },
                                    { name: 'Signature Dishes', href: '#signature-dishes' },
                                    { name: 'Reviews', href: '#reviews' },
                                    { name: 'Reserve', href: '#reservations' },
                                ].map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-[#999999] hover:text-[#D4AF37] transition-colors duration-300 text-sm"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </ScrollReveal>
                    </div>

                    {/* Contact */}
                    <div>
                        <ScrollReveal delay={0.2}>
                            <h4 className="text-white font-medium tracking-wide mb-6">Contact</h4>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 flex-shrink-0" />
                                    <span className="text-[#999999] text-sm">
                                        J4WG+6XJ, Kawasoti 33000 <br />
                                        Kawasoti-2, Nawalpur, Nepal
                                    </span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                    <span className="text-[#999999] text-sm">078-540930 / +977 9812912129</span>
                                </li>
                            </ul>

                            {/* Direct Owner Contact for Issues */}
                            <div className="mt-4 pt-3 border-t border-white/10">
                                <p className="text-xs text-[#999999] mb-1">Having an issue reaching us?</p>
                                <a
                                    href="tel:+9779851121107"
                                    className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-medium"
                                >
                                    Contact Owner Directly: +977 9851121107
                                </a>
                            </div>

                            {/* Social */}
                            <div className="flex gap-3 mt-6">
                                <a
                                    href="https://web.facebook.com/red.chillies.393"
                                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#CCCCCC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                                    aria-label="Facebook"
                                    target='_blank'
                                    rel="noopener noreferrer"
                                >
                                    <FaFacebook className="w-4 h-4" />
                                </a>
                                <a
                                    href="https://www.tiktok.com/@redchillies02kawasoti"
                                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#CCCCCC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                                    aria-label="Facebook"
                                    target='_blank'
                                    rel="noopener noreferrer"
                                >
                                    <FaTiktok className="w-4 h-4" />
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-[#666666] text-sm">
                            © {currentYear} Red Chillies. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link href="privacy-policy" className="text-[#666666] hover:text-[#999999] text-sm transition-colors duration-300">
                                Privacy Policy
                            </Link>
                            <Link href="terms-of-services" className="text-[#666666] hover:text-[#999999] text-sm transition-colors duration-300">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative top border gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        </footer>
    );
}