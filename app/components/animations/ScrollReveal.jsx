
"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function ScrollReveal({
    children,
    className = '',
    delay = 0,
    duration = 0.8,
    y = 50,
    stagger = 0,
    start = 'top 85%',
}) {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            // Just show content immediately
            gsap.set(ref.current, { opacity: 1, y: 0 });
            return;
        }

        const element = ref.current;

        // Set initial state
        gsap.set(element, { opacity: 0, y });

        // Create animation
        const animation = gsap.to(element, {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start,
                toggleActions: 'play none none reverse',
            },
        });

        return () => {
            animation.kill();
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.vars.trigger === element) {
                    trigger.kill();
                }
            });
        };
    }, [delay, duration, y, start]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

export function StaggerReveal({
    children,
    className = '',
    childSelector = ':scope > *',
    stagger = 0.1,
    duration = 0.6,
    y = 40,
    start = 'top 85%',
}) {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            const childElements = ref.current.querySelectorAll(childSelector);
            gsap.set(childElements, { opacity: 1, y: 0 });
            return;
        }

        const element = ref.current;
        const childElements = element.querySelectorAll(childSelector);

        // Set initial state
        gsap.set(childElements, { opacity: 0, y });

        // Create staggered animation
        const animation = gsap.to(childElements, {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start,
                toggleActions: 'play none none reverse',
            },
        });

        return () => {
            animation.kill();
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.vars.trigger === element) {
                    trigger.kill();
                }
            });
        };
    }, [childSelector, stagger, duration, y, start]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

export function Parallax({
    children,
    className = '',
    speed = 0.5,
}) {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) return;

        const element = ref.current;

        const animation = gsap.to(element, {
            y: () => -100 * speed,
            ease: 'none',
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
        });

        return () => {
            animation.kill();
        };
    }, [speed]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}