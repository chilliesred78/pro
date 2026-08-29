
"use client";

import React, { useState } from "react";
import "./Navbar.css"
import Image from "next/image";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: "Story", href: "#story" },
        { name: "Menu", href: "#menu" },
        { name: "Master", href: "#chefs" },
        { name: "Contact", href: "#reservations" },
    ];

    return (
        <nav className="navbar">
            {/* Logo */}
            <a href="#" className="navbar-logo">
                <Image
                    className={isOpen ? "open" : ""}
                    src="/images/logoSite.png"
                    alt="Restaurant Logo"
                    width={80} 
                    height={60} 
                    priority
                />
            </a>
            {/* Desktop Navigation */}
            <div className="desktop-nav">
                {navItems.map((item) => (
                    <a key={item.name} href={item.href} className="nav-link">
                        {item.name}
                        <span className="nav-line"></span>
                    </a>
                ))}
            </div>

            {/* Reservation Button */}
            <a href="#reservations" className="reserve-btn">
                Reserve
            </a>

            {/* Mobile Menu Button */}
            <button
                className={`menu-toggle ${isOpen ? "open" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation"
            >
                <span></span>
                <span></span>
            </button>

            {/* Mobile Navigation */}
            <div className={`mobile-nav ${isOpen ? "show" : ""}`}>
                {navItems.map((item, index) => (
                    <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        style={{ "--i": index }}
                    >
                        {item.name}
                    </a>
                ))}

                <a
                    href="#reservation"
                    className="mobile-reserve"
                    onClick={() => setIsOpen(false)}
                >
                    Reserve a Table
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
