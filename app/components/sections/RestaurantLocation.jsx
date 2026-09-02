
import React from 'react'
import { ScrollReveal } from '../animations/ScrollReveal'
import { MapPin, Navigation } from 'lucide-react'

const RestaurantLocation = () => {
    return (
        <section className="w-full min-h-[50vh] flex items-center justify-center p-6 bg-neutral-950">
            <ScrollReveal delay={0.2}>
                <div className="relative group p-8 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md max-w-md w-full text-center flex flex-col items-center gap-6 shadow-2xl transition-all duration-300 hover:border-[#D4AF37]/50">
                    
                    {/* Decorative Top Accent Glow */}
                    <div className="absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                    {/* Icon Badge */}
                    <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/30 group-hover:scale-105 transition-transform duration-300">
                        <MapPin className="w-7 h-7 text-[#D4AF37]" />
                    </div>

                    {/* Heading Text */}
                    <div className="space-y-2">
                        <h4 className="text-white font-serif text-2xl font-semibold tracking-wide">
                            Find Us on Google Maps
                        </h4>
                        <p className="text-[#999999] text-sm leading-relaxed">
                            Navigate directly to Red Chillies Family Restaurant for an authentic dining experience.
                        </p>
                    </div>

                    {/* Action Button */}
                    <a href="https://www.google.com/maps/place/Red+chillies+family+restaurant/@27.6455995,84.1273762,21z/data=!4m6!3m5!1s0x3994513c391b0007:0x425b3119c1519fa1!8m2!3d27.645596!4d84.1273873!16s%2Fg%2F11h7_k9kn3?entry=ttu&g_ep=EgoyMDI2MDgzMC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] hover:bg-[#c49f27] text-black font-semibold text-sm rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/25 active:scale-[0.98]"
                    >
                        <Navigation className="w-4 h-4 fill-current" />
                        Get Directions
                    </a>
                </div>
            </ScrollReveal>
        </section>
    )
}

export default RestaurantLocation
