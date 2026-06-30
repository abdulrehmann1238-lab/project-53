import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ExternalLink, Calendar, Bell, ChevronDown, 
  ChevronUp, Database, Map, Clock, ArrowRight, ShieldCheck, AlertCircle 
} from 'lucide-react';
import { 
  MONITORED_PLATFORMS, INITIAL_LISTINGS, INITIAL_AMENDMENTS, 
  INCOMING_LISTINGS, INCOMING_AMENDMENTS 
} from '../data/mockData';

// Simple CountUp Hook
function useCountUp(target, duration = 1500, trigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const end = parseInt(target, 10);
    const stepTime = Math.max(Math.floor(duration / end), 12);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration, trigger]);

  return count;
}

export default function DashboardPreview() {
  const [feedType, setFeedType] = useState('listings'); // 'listings' or 'amendments'
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [amendments, setAmendments] = useState(INITIAL_AMENDMENTS);
  const [expandedId, setExpandedId] = useState(null);
  const [newlyAddedId, setNewlyAddedId] = useState(null);
  const [inView, setInView] = useState(false);
  
  const containerRef = useRef(null);
  const incomingListingsIndex = useRef(0);
  const incomingAmendmentsIndex = useRef(0);

  // Intersection Observer for CountUp trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // Run CountUps
  const agenciesCount = useCountUp(1267, 1200, inView);
  const statesCount = useCountUp(12, 1000, inView);

  // Live Feed Simulation
  useEffect(() => {
    const feedInterval = setInterval(() => {
      if (feedType === 'listings') {
        const pool = INCOMING_LISTINGS;
        const index = incomingListingsIndex.current;
        if (index < pool.length) {
          const item = {
            ...pool[index],
            id: `live-list-${Date.now()}`,
            time: 'Just now'
          };
          setListings(prev => [item, ...prev.slice(0, 5)]);
          setNewlyAddedId(item.id);
          setExpandedId(null);
          incomingListingsIndex.current = index + 1;
        } else {
          // Reset and loop pool for continuous movement
          incomingListingsIndex.current = 0;
        }
      } else {
        const pool = INCOMING_AMENDMENTS;
        const index = incomingAmendmentsIndex.current;
        if (index < pool.length) {
          const item = {
            ...pool[index],
            id: `live-amend-${Date.now()}`,
            time: 'Just now'
          };
          setAmendments(prev => [item, ...prev.slice(0, 5)]);
          setNewlyAddedId(item.id);
          setExpandedId(null);
          incomingAmendmentsIndex.current = index + 1;
        } else {
          // Reset and loop
          incomingAmendmentsIndex.current = 0;
        }
      }
    }, 9000); // Feed new alert every 9 seconds

    return () => clearInterval(feedInterval);
  }, [feedType]);

  // Fade out highlights after 3 seconds
  useEffect(() => {
    if (newlyAddedId) {
      const timeout = setTimeout(() => {
        setNewlyAddedId(null);
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [newlyAddedId]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const currentFeed = feedType === 'listings' ? listings : amendments;

  return (
    <section 
      id="dashboard" 
      ref={containerRef}
      className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-background transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-12 text-center md:text-left md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Platform Demo
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl font-sans">
              Bid-Intelligence Terminal
            </h2>
            <p className="mt-3 text-text-secondary">
              Experience the core system interfaces in action. Watch simulated live alerts emerge in real-time as government sites are queried.
            </p>
          </div>
          
          {/* Feed Filter Toggle */}
          <div className="mt-6 md:mt-0 flex justify-center">
            <div className="flex rounded-md bg-surface border border-border p-1">
              <button
                onClick={() => { setFeedType('listings'); setExpandedId(null); }}
                className={`px-4 py-2 text-xs font-semibold rounded cursor-pointer transition-all ${feedType === 'listings' ? 'bg-accent text-white shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
              >
                New Bid Listings
              </button>
              <button
                onClick={() => { setFeedType('amendments'); setExpandedId(null); }}
                className={`px-4 py-2 text-xs font-semibold rounded cursor-pointer transition-all ${feedType === 'amendments' ? 'bg-accent text-white shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
              >
                Bid Amendments
              </button>
            </div>
          </div>
        </div>

        {/* Top Stat Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Agencies Monitored", value: inView ? `${agenciesCount.toLocaleString()}` : "0", sub: "8 distinct portal types", icon: Database },
            { label: "States Covered", value: inView ? `${statesCount}` : "0", sub: "Expanding to 27 by Q4", icon: Map },
            { label: "Last Check Cycle", value: "06:00 AM", sub: "Checking 4x daily", icon: Clock, isMono: true },
            { label: "Next Scheduled Check", value: "11:00 AM", sub: "ETA in 2 hours", icon: Bell, isMono: true }
          ].map((stat, i) => (
            <div key={i} className="rounded-lg border border-border bg-surface/50 p-4 transition-colors duration-300">
              <div className="flex items-center justify-between text-text-secondary">
                <span className="text-xs font-medium">{stat.label}</span>
                <stat.icon className="h-4 w-4 text-accent/70" />
              </div>
              <div className={`mt-2 text-2xl font-bold text-text-primary ${stat.isMono ? 'font-mono' : 'font-sans'}`}>
                {stat.value}
              </div>
              <div className="text-[10px] text-text-secondary/70 font-mono mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Browser Chrome Simulator */}
        <div className="rounded-lg border border-border bg-surface overflow-hidden shadow-2xl transition-all duration-300">
          
          {/* Chrome Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/50 select-none">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#E57373]/80" />
              <div className="w-3 h-3 rounded-full bg-[#FFD54F]/80" />
              <div className="w-3 h-3 rounded-full bg-[#81C784]/80" />
              <span className="ml-4 text-xs font-mono text-text-secondary/60">
                https://terminal.sentinel.net/feed
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center text-[10px] uppercase font-mono tracking-wider font-semibold text-sage bg-sage/10 px-2 py-0.5 rounded border border-sage/20 animate-pulse">
                🟢 Engine Live
              </span>
            </div>
          </div>

          {/* Browser Workspace Layout */}
          <div className="flex flex-col lg:flex-row h-[550px] lg:h-[500px]">
            
            {/* Left Sidebar - Platform Feeds list */}
            <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-border bg-background/30 p-4 overflow-y-auto select-none">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">
                <span>Monitored Platforms</span>
                <span>Portals</span>
              </div>
              <div className="space-y-1.5">
                {MONITORED_PLATFORMS.map((platform) => (
                  <div
                    key={platform.id}
                    className="group flex items-center justify-between p-2 rounded-md border border-transparent hover:border-border hover:bg-surface/40 transition-all text-xs"
                  >
                    <div className="flex items-center space-x-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${platform.status === 'healthy' ? 'bg-sage animate-pulse' : 'bg-amber animate-pulse'}`} />
                      <span className="font-sans font-medium text-text-primary">{platform.name}</span>
                    </div>
                    <span className="font-mono font-semibold text-text-secondary bg-background px-1.5 py-0.5 rounded border border-border">
                      {platform.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Panel - Detections Feed */}
            <div className="flex-1 flex flex-col min-w-0">
              
              {/* Filter Sub-bar */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-background/10 select-none">
                <div className="flex items-center space-x-2">
                  <Search className="h-3.5 w-3.5 text-text-secondary" />
                  <input
                    type="text"
                    disabled
                    placeholder="Search recent bid detections... (Visual Mock)"
                    className="bg-transparent border-0 text-xs text-text-primary focus:ring-0 w-48 sm:w-64 cursor-not-allowed"
                  />
                </div>
                <div className="flex items-center space-x-2 text-xs text-text-secondary font-mono">
                  <span>Filtered: </span>
                  <span className="text-text-primary font-semibold">{feedType === 'listings' ? 'Active Listings' : 'Amendments'}</span>
                </div>
              </div>

              {/* Detections List/Feed */}
              <div className="flex-grow overflow-y-auto">
                <div className="divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {currentFeed.map((item) => {
                      const isExpanded = expandedId === item.id;
                      const isNewlyAdded = newlyAddedId === item.id;

                      return (
                        <motion.div
                          key={item.id}
                          layout="position"
                          initial={{ opacity: 0, y: -20, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.45, ease: "easeOut" }}
                          className={`group transition-all duration-500 overflow-hidden ${isNewlyAdded ? 'bg-accent/10 border-l-2 border-l-accent' : ''}`}
                        >
                          <div 
                            onClick={() => toggleExpand(item.id)}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-surface/30 transition-all select-none"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <span className="font-mono text-[10px] font-bold text-accent px-1.5 py-0.5 rounded border border-accent/20 bg-accent/5">
                                  {item.state}
                                </span>
                                <span className="text-xs font-semibold text-text-secondary truncate max-w-[150px] sm:max-w-[200px]">
                                  {item.agency}
                                </span>
                                <span className="text-[10px] font-mono text-text-secondary/70">
                                  {item.platform}
                                </span>
                                {isNewlyAdded && (
                                  <span className="inline-flex items-center text-[9px] font-bold text-urgency animate-pulse">
                                    <span className="w-1 h-1 rounded-full bg-urgency mr-1" />
                                    JUST DETECTED
                                  </span>
                                )}
                              </div>
                              <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors truncate pr-4">
                                {item.title}
                              </h3>
                            </div>

                            {/* Feed Item Right Meta */}
                            <div className="flex items-center justify-between sm:justify-end space-x-3 mt-2 sm:mt-0 text-text-secondary font-mono text-xs select-none">
                              {item.changeType && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded border border-urgency/20 text-urgency bg-urgency/5">
                                  {item.changeType}
                                </span>
                              )}
                              {item.estValue && (
                                <span className="text-xs font-bold text-sage">
                                  {item.estValue}
                                </span>
                              )}
                              <span className="text-[10px] text-text-secondary/60">
                                {item.time}
                              </span>
                              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4 opacity-50 group-hover:opacity-100" />}
                            </div>
                          </div>

                          {/* Expanded Details Drawer */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="border-t border-border bg-background/50 p-4 text-xs select-text"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <div className="md:col-span-2 space-y-2">
                                    <div className="font-bold text-text-primary uppercase tracking-wider text-[10px]">
                                      Soliciation Details
                                    </div>
                                    <p className="text-text-secondary leading-relaxed font-sans">
                                      {item.details}
                                    </p>
                                    {item.changeDescription && (
                                      <div className="p-2.5 rounded bg-urgency/5 border border-urgency/20 mt-2">
                                        <div className="font-bold text-urgency uppercase text-[9px] mb-1">
                                          Change Summary
                                        </div>
                                        <p className="text-text-secondary font-sans leading-normal">
                                          {item.changeDescription}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                  <div className="space-y-3 bg-surface p-3 rounded border border-border">
                                    <div>
                                      <span className="block text-text-secondary/70 uppercase tracking-widest text-[9px] font-bold">Category</span>
                                      <span className="text-text-primary font-medium">{item.category || (item.changeType ? 'Procurement Amendment' : 'Uncategorized')}</span>
                                    </div>
                                    <div>
                                      <span className="block text-text-secondary/70 uppercase tracking-widest text-[9px] font-bold">Detected On</span>
                                      <span className="text-text-primary font-mono">{item.timestamp}</span>
                                    </div>
                                    <div>
                                      <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center space-x-1 text-accent font-semibold hover:underline"
                                      >
                                        <span>View Agency Source Portal</span>
                                        <ExternalLink className="h-3.5 w-3.5" />
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              {/* Feed Bottom Status bar */}
              <div className="p-3 border-t border-border bg-background/30 flex items-center justify-between text-xs text-text-secondary font-mono select-none">
                <span className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-sage mr-2 animate-ping" />
                  Simulated Live Feeds (Adding checks automatically every 9s)
                </span>
                <span className="hidden sm:inline">
                  Records: 6 displayed / 15 pool
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
