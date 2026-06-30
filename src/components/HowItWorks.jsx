import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, MessageSquare, ArrowUpRight } from 'lucide-react';

const STEPS = [
  {
    number: "01",
    title: "Continuous Monitoring",
    description: "Our distributed crawlers sync directly with 1,267 civil procurement platforms 4x daily, checking for updates, PDF addenda, and wage determinations.",
    icon: Database
  },
  {
    number: "02",
    title: "Change Detection",
    description: "Sentinel's delta-parser runs comparative analyses on HTML pages and document indices, identifying exactly what changed (dates, quantities, steel requirements).",
    icon: Cpu
  },
  {
    number: "03",
    title: "Real-Time Alerts",
    description: "The system matches changes against your state filters and dispatch thresholds, compiling SMS alerts and structured HTML emails sent within 5 minutes of publication.",
    icon: MessageSquare
  },
  {
    number: "04",
    title: "Actionable Review",
    description: "Access direct deep-links to official agency portals, download bid worksheets, review changes side-by-side, and submit your proposal with zero doubt.",
    icon: ArrowUpRight
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function HowItWorks() {
  return (
    <section 
      id="process" 
      className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-background/50 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Pipeline Architecture
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl font-sans">
            How Sentinel Works
          </h2>
          <p className="mt-3 text-text-secondary">
            A reliable, multi-state infrastructure tracking system engineered specifically for heavy civil contractors and subcontractors.
          </p>
        </div>

        {/* Steps Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {STEPS.map((step, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="relative group rounded-lg border border-border bg-surface p-6 hover:shadow-md hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 select-none flex flex-col justify-between"
            >
              <div>
                {/* Step Metadata */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm font-bold text-accent">
                    {step.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-background border border-border text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <step.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg font-bold text-text-primary font-sans mb-3 group-hover:text-accent transition-colors duration-300">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-sm text-text-secondary leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>

              {/* Connecting lines - desktop visual */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%-8px)] w-6 h-[1px] border-t border-dashed border-border group-hover:border-accent/40 z-10" />
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
