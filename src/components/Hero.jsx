import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Activity, MapPin } from 'lucide-react';

const HEADLINES = [
  "Government bids move fast. Sentinel moves faster.",
  "1,267 agencies. 12 states. Zero missed opportunities.",
  "Infrastructure moves on intelligence. Sentinel delivers it first."
];

// Coordinates representing major nodes in the Western US states covered by Sentinel (X% and Y% on a relative grid)
const MAP_NODES = [
  { x: 12, y: 15, label: "Seattle, WA" },
  { x: 11, y: 25, label: "Portland, OR" },
  { x: 8, y: 45, label: "San Francisco, CA (North)" },
  { x: 10, y: 55, label: "Central Valley, CA" },
  { x: 13, y: 65, label: "Los Angeles, CA (South)" },
  { x: 19, y: 48, label: "Las Vegas, NV" },
  { x: 23, y: 35, label: "Boise, ID" },
  { x: 26, y: 45, label: "Salt Lake City, UT" },
  { x: 29, y: 60, label: "Phoenix, AZ" },
  { x: 38, y: 68, label: "Albuquerque, NM" },
  { x: 39, y: 48, label: "Denver, CO" },
  { x: 32, y: 22, label: "Missoula, MT" },
  { x: 15, y: 30, label: "Bend, OR" },
  { x: 13, y: 18, label: "Olympia, WA" },
  { x: 20, y: 28, label: "Spokane, WA" },
  { x: 25, y: 62, label: "Tucson, AZ" },
  { x: 36, y: 54, label: "Colorado Springs, CO" },
  { x: 27, y: 38, label: "Provo, UT" },
  { x: 17, y: 44, label: "Reno, NV" }
];

export default function Hero() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const canvasRef = useRef(null);
  const pingsRef = useRef([]);

  // Handle Canvas Drawing for Ambient Map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Visibility observer to throttle/pause when tab is not focused
    let isTabVisible = true;
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial connection lines between nearby map nodes
    const getDistance = (n1, n2) => {
      const dx = (n1.x - n2.x) * width / 100;
      const dy = (n1.y - n2.y) * height / 100;
      return Math.sqrt(dx * dx + dy * dy);
    };

    // Main animation loop
    const animate = () => {
      if (!isTabVisible) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      // Slightly fade previous frame for a trails effect
      ctx.fillStyle = document.documentElement.classList.contains('dark') 
        ? 'rgba(11, 13, 16, 0.15)' 
        : 'rgba(247, 246, 243, 0.15)';
      ctx.fillRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const nodeColor = isDark ? 'rgba(91, 141, 239, 0.25)' : 'rgba(61, 111, 209, 0.25)';
      const lineColor = isDark ? 'rgba(42, 46, 51, 0.2)' : 'rgba(235, 234, 230, 0.4)';
      const pulseColor = isDark ? 'rgba(91, 141, 239, 0.75)' : 'rgba(61, 111, 209, 0.75)';

      // Draw connection lines
      ctx.beginPath();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let i = 0; i < MAP_NODES.length; i++) {
        for (let j = i + 1; j < MAP_NODES.length; j++) {
          const dist = getDistance(MAP_NODES[i], MAP_NODES[j]);
          // Draw lines between relatively close nodes to resemble a net
          if (dist < width * 0.18) {
            ctx.moveTo(MAP_NODES[i].x * width / 100, MAP_NODES[i].y * height / 100);
            ctx.lineTo(MAP_NODES[j].x * width / 100, MAP_NODES[j].y * height / 100);
          }
        }
      }
      ctx.stroke();

      // Draw stationary agency nodes
      MAP_NODES.forEach(node => {
        const xPos = (node.x * width) / 100;
        const yPos = (node.y * height) / 100;
        ctx.beginPath();
        ctx.arc(xPos, yPos, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
      });

      // Update and draw active pings
      pingsRef.current = pingsRef.current.filter(ping => {
        ping.radius += ping.speed;
        ping.alpha -= 0.015;

        if (ping.alpha <= 0) return false;

        const xPos = (ping.x * width) / 100;
        const yPos = (ping.y * height) / 100;

        // Radial gradient for soft glowing pulse
        const grad = ctx.createRadialGradient(xPos, yPos, 2, xPos, yPos, ping.radius);
        grad.addColorStop(0, `rgba(91, 141, 239, ${ping.alpha})`);
        grad.addColorStop(0.3, `rgba(91, 141, 239, ${ping.alpha * 0.4})`);
        grad.addColorStop(1, 'rgba(91, 141, 239, 0)');

        ctx.beginPath();
        ctx.arc(xPos, yPos, ping.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Draw smaller inner hot spot
        ctx.beginPath();
        ctx.arc(xPos, yPos, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(91, 141, 239, ${ping.alpha})`;
        ctx.fill();

        return true;
      });

      // Randomly trigger new pings
      if (Math.random() < 0.018 && pingsRef.current.length < 5) {
        const randomNode = MAP_NODES[Math.floor(Math.random() * MAP_NODES.length)];
        pingsRef.current.push({
          x: randomNode.x,
          y: randomNode.y,
          radius: 4,
          speed: 1.2 + Math.random() * 0.8,
          alpha: 1.0
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationId);
    };
  }, []);
  const handleCTA = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-background transition-colors duration-300 min-h-[85vh] flex flex-col justify-between select-none">
      
      {/* Ambient Canvas Layer */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
        {/* Soft vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/40 to-background pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center">
        <div className="max-w-3xl text-left">
          
          {/* Tagline Pill & Interactive Headline Variation Selector */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center space-x-1.5 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-medium text-accent">
              <Activity className="h-3 w-3 animate-pulse" />
              <span>1,267 Agencies Monitored Live</span>
            </span>
            <div className="flex rounded-md border border-border bg-surface p-0.5 text-[10px] font-medium text-text-secondary">
              <span className="px-2 py-0.5 self-center text-[9px] uppercase tracking-wider text-text-secondary/60">
                Headline Test:
              </span>
              {HEADLINES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setHeadlineIndex(idx)}
                  className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${headlineIndex === idx ? 'bg-accent text-white font-semibold' : 'hover:text-text-primary'}`}
                >
                  v{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Headline */}
          <div className="h-[120px] sm:h-[160px] md:h-[180px] overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.h2
                key={headlineIndex}
                className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl md:text-6xl leading-[1.1] font-sans"
                style={{ letterSpacing: '-0.02em' }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {HEADLINES[headlineIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Subheading */}
          <p className="mt-4 text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl font-sans">
            Our platform checks government portal systems 4x daily across 12 US states. Watch mock detections occur live in the simulator below, and receive SMS and email notifications within minutes of any publication.
          </p>

          {/* CTA Group */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => handleCTA('dashboard')}
              className="inline-flex items-center justify-center space-x-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent/95 shadow-lg shadow-accent/20 cursor-pointer hover:scale-[1.02] active:scale-97 transition-all group"
            >
              <span>Launch Live Dashboard</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            
            <button
              onClick={() => handleCTA('process')}
              className="inline-flex items-center justify-center space-x-2 rounded-md border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-text-primary hover:bg-border/30 hover:border-text-secondary/50 cursor-pointer active:scale-97 transition-all"
            >
              <span>See How It Works</span>
            </button>
          </div>

        </div>
      </div>

      {/* Marquee Ticker Fold Banner */}
      <div className="relative z-10 w-full border-t border-border bg-surface/50 backdrop-blur-sm py-3 overflow-hidden select-none transition-colors duration-300">
        <div className="animate-marquee whitespace-nowrap">
          {/* Triple the items to ensure continuous fill */}
          {[1, 2, 3].map((setIndex) => (
            <React.Fragment key={setIndex}>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-sage mr-2 animate-pulse" />
                <span>[CHECK: SUCCESS] OregonBuys (ODOT Solicitations) synced 2 mins ago</span>
              </span>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-sage mr-2 animate-pulse" />
                <span>[NEW BID] City of Bend, OR — Water Treatment Plant Upgrade — Est. $4.5M</span>
              </span>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-sage mr-2 animate-pulse" />
                <span>[CHECK: SUCCESS] DemandStar (CDOT Portals) synced 12 mins ago</span>
              </span>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-amber mr-2" />
                <span>[AMENDMENT] Boise River Trail (Addendum #1) published 18 mins ago</span>
              </span>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-sage mr-2 animate-pulse" />
                <span>[CHECK: HEALTHY] Clark County NV (CivicEngage) checked 24 mins ago</span>
              </span>
              <span className="inline-flex items-center mx-6 font-mono text-xs text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-sage mr-2 animate-pulse" />
                <span>[NEW BID] Seattle Public Utilities — Cap Hill Main rehab — Est. $3.1M</span>
              </span>
            </React.Fragment>
          ))}
        </div>
        
        {/* Left/Right Fades */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>

    </section>
  );
}
