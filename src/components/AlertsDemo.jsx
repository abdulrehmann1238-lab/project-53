import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Mail, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export default function AlertsDemo() {
  return (
    <section 
      id="alerts" 
      className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-background/50 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Component 3: Notifications
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl font-sans">
            Instant Alert System
          </h2>
          <p className="mt-3 text-text-secondary">
            Never miss an amendment. Sentinel dispatches structured SMS and high-fidelity HTML emails within minutes of change detection, highlighting exactly what modified.
          </p>
        </div>

        {/* Dual Mockup Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Columns - Device Mockups (7 columns on lg) */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-center justify-center gap-8 relative">
            
            {/* Phone Mockup (SMS) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-[280px] h-[520px] rounded-[36px] border-8 border-[#2A2E33] bg-[#0B0D10] shadow-2xl overflow-hidden shrink-0 select-none"
            >
              {/* Speaker Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#2A2E33] rounded-b-2xl z-20 flex items-center justify-center">
                <div className="w-12 h-1 bg-[#15181C] rounded-full" />
              </div>

              {/* Status bar */}
              <div className="h-10 pt-6 px-6 flex justify-between items-center text-[10px] font-mono text-[#9499A1] z-10 relative">
                <span>9:41 AM</span>
                <span className="flex items-center space-x-1">
                  <span>5G</span>
                  <span className="inline-block w-4 h-2 border border-[#9499A1] rounded-sm p-[1px]"><span className="block h-full w-3/4 bg-[#9499A1]" /></span>
                </span>
              </div>

              {/* Screen Content - SMS List */}
              <div className="px-4 py-3 h-[calc(100%-40px)] flex flex-col justify-between">
                <div>
                  <div className="text-center mb-6">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9499A1]">Today</span>
                  </div>

                  {/* SMS Bubble */}
                  <div className="space-y-4">
                    <div className="flex flex-col items-start max-w-[85%]">
                      <div className="text-[9px] font-semibold text-[#9499A1] ml-2 mb-1 uppercase tracking-wider">
                        Sentinel Alert System
                      </div>
                      <div className="rounded-2xl rounded-tl-sm bg-[#15181C] border border-[#2A2E33] p-3 text-xs text-[#E8E9EB] font-sans leading-relaxed">
                        ⚠️ <strong className="text-accent">AMENDMENT DETECTED</strong>
                        <span className="block mt-1">
                          <strong>Oregon DOT</strong> has published <strong>Addendum #2</strong> for I-84 bridge rehab.
                        </span>
                        <span className="block mt-1 text-[#9499A1]">
                          Deadline extended from July 24 to August 14. Wage rates updated.
                        </span>
                        <span className="block mt-2 font-mono text-[10px] text-[#5B8DEF] underline">
                          sentinel.net/a/or-i84-add2
                        </span>
                      </div>
                      <span className="text-[9px] text-[#9499A1]/60 font-mono mt-1 ml-2">9:41 AM</span>
                    </div>

                    <div className="flex flex-col items-start max-w-[85%]">
                      <div className="text-[9px] font-semibold text-[#9499A1] ml-2 mb-1 uppercase tracking-wider">
                        Sentinel Alert System
                      </div>
                      <div className="rounded-2xl rounded-tl-sm bg-[#15181C] border border-[#2A2E33] p-3 text-xs text-[#E8E9EB] font-sans leading-relaxed">
                        🟢 <strong className="text-sage">NEW BID DETECTED</strong>
                        <span className="block mt-1">
                          <strong>City of Bend, OR</strong>: Water Treatment Plant Upgrade (Phase II).
                        </span>
                        <span className="block mt-1 text-[#9499A1]">
                          Est. Value: $4.2M - $4.8M. Bids due Aug 28.
                        </span>
                        <span className="block mt-2 font-mono text-[10px] text-[#5B8DEF] underline">
                          sentinel.net/b/or-bend-wtp
                        </span>
                      </div>
                      <span className="text-[9px] text-[#9499A1]/60 font-mono mt-1 ml-2">9:43 AM</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Input */}
                <div className="border-t border-[#2A2E33] pt-2 pb-4 flex items-center space-x-2">
                  <div className="flex-1 bg-[#15181C] border border-[#2A2E33] rounded-full px-3 py-1.5 text-[10px] text-[#9499A1] font-sans">
                    Read-only notification line
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Email Mockup (Card) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="relative w-full max-w-[340px] border border-border bg-surface rounded-lg shadow-xl p-4 overflow-hidden select-text text-left"
            >
              {/* Email Top Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-border mb-4 select-none">
                <div className="flex items-center space-x-2">
                  <div className="h-7 w-7 rounded bg-accent/10 flex items-center justify-center text-accent">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-text-primary">Sentinel Alerts</span>
                    <span className="block text-[10px] text-text-secondary/70 font-mono">alerts@sentinel.net</span>
                  </div>
                </div>
                <span className="text-[10px] text-text-secondary font-mono">Just Now</span>
              </div>

              {/* Email Body */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-urgency uppercase tracking-widest font-mono">
                    ⚠️ Amendment Notification
                  </span>
                  <span className="text-[9px] bg-background border border-border px-1.5 py-0.5 rounded font-mono text-text-secondary">
                    ID: ODOT-4881A
                  </span>
                </div>
                
                <h4 className="text-xs font-bold text-text-primary font-sans leading-tight">
                  I-84 Bridge Rehabilitation - Structural Joint Sealant Updates & Bid Date Extension
                </h4>

                <div className="divide-y divide-border border-t border-b border-border py-1.5 font-sans">
                  <div className="flex justify-between py-1 text-[11px]">
                    <span className="text-text-secondary">Issuing Agency</span>
                    <span className="font-semibold text-text-primary">Oregon DOT (DAS)</span>
                  </div>
                  <div className="flex justify-between py-1 text-[11px]">
                    <span className="text-text-secondary">Project Category</span>
                    <span className="font-semibold text-text-primary">Bridge/Highway Paving</span>
                  </div>
                  <div className="flex justify-between py-1 text-[11px]">
                    <span className="text-text-secondary">Action Required</span>
                    <span className="font-semibold text-urgency">Review Plan Sheet C-4</span>
                  </div>
                </div>

                <p className="text-[11px] text-text-secondary leading-relaxed font-sans">
                  The state has issued Addendum #2 to update prevailing wage specifications. Additionally, structural steel requirements have been revised to mandate 100% domestic iron under Buy America guidelines.
                </p>

                {/* Email Buttons */}
                <div className="pt-2 flex flex-col gap-2 select-none">
                  <a 
                    href="#dashboard"
                    className="inline-flex items-center justify-center space-x-1 bg-accent text-white font-semibold text-xs py-2 rounded hover:bg-accent/95 transition-all text-center"
                  >
                    <span>Analyze Delta Comparison</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                  <a 
                    href="#dashboard"
                    className="inline-flex items-center justify-center space-x-1 border border-border text-text-primary hover:bg-border/30 text-xs py-2 rounded transition-all text-center"
                  >
                    <span>Download Official Addendum PDF</span>
                  </a>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Columns - Feature Copy (5 columns on lg) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-border bg-surface p-6 transition-colors duration-300">
              <h3 className="text-base font-bold text-text-primary mb-3 font-sans">
                Engineered for Estimation Teams
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed font-sans mb-6">
                Most estimators spend hours manual-checking state portals every morning. Sentinel turns that into a background system, delivering targeted alerts only when your pre-configured parameters match.
              </p>

              <div className="space-y-4">
                {[
                  { title: "Filtered Notifications", desc: "Configure filter matrices by state, minimum project value, and keyword categories (e.g. only bridge painting in Oregon)." },
                  { title: "Delta Highlight Summary", desc: "No need to read the whole 80-page document. Our alert summaries highlight only what actually modified in the spec sheets." },
                  { title: "Direct Portal Routing", desc: "Access direct download links to files hosted on state portals, avoiding multi-click navigation loops." }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent shrink-0 mt-0.5">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-text-primary font-sans">{feature.title}</h4>
                      <p className="text-xs text-text-secondary leading-normal font-sans mt-0.5">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
