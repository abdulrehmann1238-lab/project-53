import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  "Scanning 1,267 agency portals...",
  "Querying OregonBuys & DemandStar...",
  "Caching Washington State DOT listings...",
  "Analyzing CivicEngage networks...",
  "Retrieving Clark County NV amendments...",
  "Indexing California transit solicitations...",
  "Compiling bid intelligence feed...",
  "Ready."
];

export default function LoadingScreen({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Progress bar fill animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2.5; // reaches 100 in about 2s
      });
    }, 50);

    // Rotating micro-copy steps
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < LOADING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 280);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setIsFinished(true);
        setTimeout(onComplete, 400); // Wait for fade-out animation
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D10] text-[#E8E9EB] select-none cursor-pointer"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          onClick={onComplete}
          title="Click to skip loading"
        >
          <div className="flex flex-col items-center max-w-sm w-full px-6">
            {/* SVG Logo Mark - Stylized S Signal Radar */}
            <div className="w-20 h-20 mb-8 flex items-center justify-center">
              <svg 
                className="w-full h-full text-[#5B8DEF]" 
                viewBox="0 0 100 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                {/* Outer Hexagon */}
                <polygon 
                  points="50,5 90,28 90,72 50,95 10,72 10,28" 
                  className="animate-stroke-draw" 
                  style={{ 
                    strokeDasharray: '300', 
                    strokeDashoffset: '300', 
                    animation: 'strokeDraw 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' 
                  }} 
                />
                
                {/* stylized S wave */}
                <path 
                  d="M32 40 C 38 30, 62 30, 68 40 C 74 48, 74 54, 68 60 C 62 66, 38 66, 32 60 C 26 54, 26 48, 32 40 Z" 
                  className="animate-stroke-draw" 
                  style={{ 
                    strokeDasharray: '250', 
                    strokeDashoffset: '250', 
                    animation: 'strokeDraw 1.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
                    animationDelay: '0.2s'
                  }} 
                />

                {/* Central radar signal emitter */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="5" 
                  className="fill-[#5B8DEF] animate-pulse" 
                />

                {/* Outer radar ping ring */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="15" 
                  strokeOpacity="0.3"
                  className="animate-ping-slow"
                  style={{ transformOrigin: 'center' }}
                />
              </svg>
            </div>

            {/* Brand Title */}
            <h1 className="text-xl font-bold tracking-tight text-[#E8E9EB] mb-1 font-sans">
              SENTINEL
            </h1>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9499A1] font-mono mb-8">
              Bid Intelligence Network
            </p>

            {/* Progress Line */}
            <div className="w-full h-[2px] bg-[#2A2E33] rounded-full overflow-hidden mb-4">
              <motion.div 
                className="h-full bg-[#5B8DEF]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>

            {/* Cycling Status Text */}
            <div className="h-6 flex items-center justify-center">
              <motion.span 
                key={currentStep}
                className="text-xs text-[#9499A1] font-mono tracking-wide"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
              >
                {LOADING_STEPS[currentStep]}
              </motion.span>
            </div>

            {/* Skip Indicator */}
            <div className="mt-12 text-[10px] text-[#2A2E33] hover:text-[#9499A1] transition-colors uppercase tracking-[0.15em]">
              Tap anywhere to bypass
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
