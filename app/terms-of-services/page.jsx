
import React from 'react';

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#CCCCCC] py-16 px-6 sm:px-12 lg:px-24 font-sans">
            <div className="max-w-4xl mx-auto space-y-10">

                {/* Header */}
                <header className="border-b border-[#D4AF37]/20 pb-8 text-center sm:text-left">
                    <h1 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-wide mb-3">
                        Terms of Service
                    </h1>
                    <p className="text-sm text-[#999999]">
                        Effective Date: Est. 2015 | Last Updated: 2026
                    </p>
                </header>

                {/* Introduction */}
                <section className="space-y-4">
                    <p className="leading-relaxed">
                        Welcome to <span className="text-[#D4AF37] font-medium">Red Chillies Hotel & Restaurant</span>. By accessing our website or booking our restaurant and hotel services, you agree to comply with and be bound by the following terms and conditions.
                    </p>
                </section>

                {/* Key Sections Grid */}
                <div className="grid gap-8 sm:grid-cols-2">

                    {/* Section 1 */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">01.</span> Reservations & Cancellations
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            Table and room reservations are subject to availability. Please inform us at least 2 hours in advance for table cancellations or updates to guest counts to help us serve you better.
                        </p>
                    </div>

                    {/* Section 2 */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">02.</span> Acceptable Use
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            Guests and visitors are expected to use our facilities and website respectfully. Misuse, unauthorized commercial scraping, or fraudulent booking requests are strictly prohibited.
                        </p>
                    </div>

                    {/* Section 3 */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">03.</span> Pickup Requests & Messages
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            Food preparation requests sent via contact forms or messaging are subject to manual staff confirmation. We do not guarantee immediate order preparation without verbal or written confirmation from our team. For urgent pickup requests, guests are strongly advised to call the restaurant directly.
                        </p>
                    </div>

                    {/* Section 4 */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">04.</span> Limitation of Liability
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            Red Chillies is not liable for temporary website downtime or indirect damages arising from the use of our online services. All service bookings remain subject to management confirmation.
                        </p>
                    </div>

                </div>

                {/* Contact Section */}
                <section className="border-t border-[#D4AF37]/20 pt-8 mt-12 text-center sm:text-left">
                    <h2 className="text-white text-2xl font-serif mb-2">Questions Regarding Our Terms?</h2>
                    <p className="text-sm text-[#999999] mb-4">
                        If you have any questions or require clarification regarding our terms of service, please contact us directly.
                    </p>
                    <div className="text-[#D4AF37] font-medium text-sm space-y-1">
                        <p>Red Chillies Hotel & Restaurant</p>
                        <p>Kawasoti, Nawalpur, Nepal</p>
                    </div>
                </section>

            </div>
        </div>
    );
}