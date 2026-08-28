
"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

function generateRandomPath(width, height) {
  const startX = Math.random() * width * 0.3;
  const startY = Math.random() * height;
  const endX = width * 0.7 + Math.random() * width * 0.3;
  const endY = Math.random() * height;
  
  const cp1X = width * 0.25 + Math.random() * width * 0.25;
  const cp1Y = Math.random() * height;
  const cp2X = width * 0.5 + Math.random() * width * 0.25;
  const cp2Y = Math.random() * height;
  
  return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
}

function FloatingPaths({ position }) {
  const [paths, setPaths] = useState([]);
  
  useEffect(() => {
    const generatePaths = () => {
      const width = typeof window !== 'undefined' ? window.innerWidth : 1920;
      const height = typeof window !== 'undefined' ? window.innerHeight : 1080;
      
      const newPaths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: generateRandomPath(width, height),
        strokeWidth: 0.5 + Math.random() * 1.5,
        opacity: 0.02 + Math.random() * 0.06,
        duration: 15 + Math.random() * 25,
      }));
      
      setPaths(newPaths);
    };
    
    generatePaths();
    
    const handleResize = () => generatePaths();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [position]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#E6C158" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="url(#goldGradient)"
            strokeWidth={path.strokeWidth}
            strokeOpacity={path.opacity}
            strokeLinecap="round"
            fill="none"
            initial={{ 
              pathLength: 0,
              opacity: 0 
            }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, path.opacity, 0],
            }}
            transition={{
              duration: path.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: path.id * 0.3,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths({ 
  title = "Welcome to Red Chillies",
  subtitle = "Experience authentic flavors & nepali hospitality in Kawasoti"
}) {
  const words = useMemo(() => title.split(" "), [title]);
  
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Animated paths layer */}
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
      </div>
      
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/50 to-[#0A0A0A]" />
      
      {/* Content layer */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wide mb-6">
            {words.map((word, wordIndex) => {
              // Target the last two words for the gold color styling
              const isGoldWord = wordIndex >= words.length - 2;

              return (
                <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                  {word.split("").map((letter, letterIndex) => (
                    <motion.span
                      key={letterIndex}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: wordIndex * 0.2 + letterIndex * 0.03,
                        ease: [0.215, 0.61, 0.355, 1],
                      }}
                      className={`inline-block ${
                        isGoldWord 
                          ? "text-transparent bg-clip-text bg-[#d4af37] font-medium" 
                          : "text-white"
                      }`}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              );
            })}
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-lg md:text-xl text-[#CCCCCC] max-w-2xl mx-auto font-light tracking-wide"
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}