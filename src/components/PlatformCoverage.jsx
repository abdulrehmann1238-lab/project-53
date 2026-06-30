import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MONITORED_PLATFORMS } from '../data/mockData';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function PlatformCoverage() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  // Compute total counts for percentages
  const maxCount = Math.max(...MONITORED_PLATFORMS.map(p => p.count));
  const totalCount = MONITORED_PLATFORMS.reduce((acc, p) => acc + p.count, 0);

  return (
    <section 
      id="coverage" 
      ref={ref}
      className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-background transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Integration Reach
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl font-sans">
            Platform Coverage & Scope
          </h2>
          <p className="mt-3 text-text-secondary">
            Sentinel targets and standardizes data feeds from diverse portal engines. Custom HTML scraping is our specialty, covering agencies that standard search tools miss.
          </p>
        </div>

        {/* Workspace Splitting Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side - Proportional Distribution Chart (8 columns on lg) */}
          <div className="lg:col-span-7 rounded-lg border border-border bg-surface p-6 transition-colors duration-300 select-none">
            <h3 className="text-base font-bold text-text-primary mb-2 font-sans">
              Agency Distribution by Engine
            </h3>
            <p className="text-xs text-text-secondary mb-6 font-sans">
              Proportional distribution of our {totalCount} currently cached agency endpoints. Custom scrapers represent our largest coverage area.
            </p>

            <div className="space-y-4">
              {MONITORED_PLATFORMS.map((platform, index) => {
                const percentage = (platform.count / maxCount) * 100;
                const shareOfTotal = ((platform.count / totalCount) * 100).toFixed(1);

                return (
                  <div key={platform.id} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-sans font-semibold text-text-primary">
                        {platform.name}
                      </span>
                      <div className="space-x-2 font-mono">
                        <span className="text-text-secondary/70">({shareOfTotal}%)</span>
                        <span className="font-bold text-text-primary">{platform.count} portals</span>
                      </div>
                    </div>
                    
                    {/* Bar track */}
                    <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border">
                      <motion.div
                        className="h-full bg-accent"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${percentage}%` } : { width: 0 }}
                        transition={{ duration: 1.0, delay: index * 0.08, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Features Grid & Text (5 columns on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Summary card */}
            <div className="rounded-lg border border-border bg-surface/50 p-6 transition-colors duration-300">
              <h3 className="text-base font-bold text-text-primary mb-3 font-sans">
                Why Custom Scrapers Matter
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed font-sans mb-4">
                Over 65% of municipal utilities and regional highway divisions post bid solicitations directly on their own custom HTML portals, avoiding standard software networks. 
              </p>
              
              <div className="space-y-2.5">
                {[
                  "No standard RSS feeds or alert triggers",
                  "Scanned via headless browser simulation 4x daily",
                  "Standardized into unified JSON/XML formats",
                  "PDF addenda downloaded and indexed automatically"
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-text-primary">
                    <CheckCircle2 className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                    <span className="font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border bg-surface p-4 text-center select-none">
                <span className="block text-[10px] uppercase font-mono tracking-wider text-text-secondary">Scraping Accuracy</span>
                <span className="text-xl font-bold font-mono text-sage mt-1 block">99.8%</span>
              </div>
              <div className="rounded-lg border border-border bg-surface p-4 text-center select-none">
                <span className="block text-[10px] uppercase font-mono tracking-wider text-text-secondary">Avg Scan Time</span>
                <span className="text-xl font-bold font-mono text-accent mt-1 block">&lt; 3.2s</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
