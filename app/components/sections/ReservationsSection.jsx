
"use client";

import { useActionState } from "react";
import Image from "next/image";
import { ScrollReveal } from "../animations/ScrollReveal";
import { MapPin, Phone, Mail, Clock, Wine } from "lucide-react";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import { createReservation } from "@/actions/reservation";

export function ReservationsSection() {
  const [state, formAction, isPending] = useActionState(createReservation, null);

  return (
    <section id="reservations" className="relative py-32 bg-[#111111] overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1474722883778-792e7990302f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Wine cellar ambiance"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]" />
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10" id="reservations">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Reservation form */}
          <div>
            <ScrollReveal>
              <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4">
                Book Your Experience
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
                Reserve Your <span className="text-[#D4AF37]">Table</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-[#CCCCCC] text-lg mb-10">
                Join us for an unforgettable gastronomic journey. Each evening, we welcome only 24 guests to ensure an intimate experience.
              </p>
            </ScrollReveal>

            {/* Reservation form */}
            <ScrollReveal delay={0.3}>
              <form action={formAction} className="space-y-6">
                {state?.message && (
                  <div
                    className={`p-4 border text-sm ${state.success
                      ? "border-emerald-500/50 text-emerald-400 bg-emerald-950/20"
                      : "border-rose-500/50 text-rose-400 bg-rose-950/20"
                      }`}
                  >
                    {state.message}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                      Phone No.
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                      placeholder="+977 (9*********)"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                      Date
                    </label>
                    <input
                      name="date"
                      type="date"
                      required
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                      Guests
                    </label>
                    <select
                      name="guests"
                      defaultValue="2"
                      className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#999999] text-sm mb-2 tracking-wide uppercase">
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    required
                    rows={3}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Any food allergies, birthday/anniversary, or special preferences?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] font-medium tracking-widest text-sm uppercase hover:bg-[#E6C158] disabled:opacity-50 transition-colors duration-300"
                >
                  {isPending ? "Submitting..." : "Request Reservation"}
                </button>

                <p className="text-[#999999] text-xs text-center">
                  Reservations are confirmed within 24 hours
                </p>
              </form>
            </ScrollReveal>
          </div>

          {/* Right side - Contact info */}
          <div className="lg:pl-16">
            <ScrollReveal delay={0.2}>
              <div className="border border-white/10 p-8 lg:p-12 bg-[#0A0A0A]/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-8">
                  <Wine className="w-8 h-8 text-[#D4AF37]" />
                  <span className="font-serif text-2xl text-white">Red Chillies</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white mb-1">Location</p>
                      <p className="text-[#999999] text-sm">
                        J4WG+6XJ, Kawasoti 33000<br />
                        Kawasoti-2, Nawalpur, Nepal
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white mb-1">Reservations</p>
                      <p className="text-[#999999] text-sm">078-540930 / +977 9812912129</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white mb-1">Email</p>
                      <p className="text-[#999999] text-sm">chilliesred78@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white mb-1">Hours</p>
                      <p className="text-[#999999] text-sm">
                        Time: 9:00 AM – 9:00 PM<br />
                        All Day Open
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-[#999999] text-sm mb-4">Follow Us</p>
                  <div className="flex gap-4">
                    <a
                      href="https://web.facebook.com/red.chillies.393"
                      target="_blank"
                      className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#CCCCCC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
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
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}