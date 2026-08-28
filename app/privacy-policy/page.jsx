
import React from 'react';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#CCCCCC] py-16 px-6 sm:px-12 lg:px-24 font-sans">
            <div className="max-w-4xl mx-auto space-y-10">

                {/* Header */}
                <header className="border-b border-[#D4AF37]/20 pb-8 text-center sm:text-left">
                    <h1 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-wide mb-3">
                        Privacy Policy
                    </h1>
                    <p className="text-sm text-[#999999]">
                        Effective Date: Est. 2015 | Last Updated: 2026
                    </p>
                </header>

                {/* Introduction */}
                <section className="space-y-4">
                    <p className="leading-relaxed">
                        At <span className="text-[#D4AF37] font-medium">Red Chillies Hotel & Restaurant</span> (Kawasoti, Nepal), we value your trust and are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information when you visit our website or make reservations.
                    </p>
                </section>

                {/* Key Points Grid */}
                <div className="grid gap-8 sm:grid-cols-2">

                    {/* Information We Collect */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">01.</span> Information We Collect
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            When you reserve a table, book a room, or contact us, we collect basic details such as your full name, phone number, email address, and dining/stay preferences.
                        </p>
                    </div>

                    {/* How We Use Your Data */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">02.</span> How We Use Your Data
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            Your information is strictly used to process reservations, improve our culinary and hospitality services, and communicate essential updates regarding your booking.
                        </p>
                    </div>

                    {/* Data Protection */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">03.</span> Data Protection & Sharing
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            We never sell or rent your personal information to third parties. We enforce reasonable security measures to keep your data safe from unauthorized access.
                        </p>
                    </div>

                    {/* Cookies & Analytics */}
                    <div className="bg-[#141414] border border-white/5 rounded-xl p-6">
                        <h2 className="text-white text-xl font-medium mb-3 flex items-center gap-2">
                            <span className="text-[#D4AF37]">04.</span> Cookies & Web Usage
                        </h2>
                        <p className="text-sm leading-relaxed text-[#999999]">
                            We use basic functional cookies to ensure smooth website navigation and analyze traffic to improve user experience. You can manage cookies via your browser settings.
                        </p>
                    </div>

                </div>

                {/* Contact Section */}
                <section className="border-t border-[#D4AF37]/20 pt-8 mt-12 text-center sm:text-left">
                    <h2 className="text-white text-2xl font-serif mb-2">Questions or Concerns?</h2>
                    <p className="text-sm text-[#999999] mb-4">
                        If you have questions about your personal data or wish to update your booking information, please reach out to our team directly.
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