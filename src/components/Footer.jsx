import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
      }, 4000);
    }, 1500);
  };

  return (
    <footer className="bg-[#080A0C]/50 border-t border-border pt-16 pb-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300 select-none">
      <div className="mx-auto max-w-7xl">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-border pb-12">
          
          {/* Brand Col (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-accent text-white">
                <svg className="h-4.5 w-4.5" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
                  <polygon points="50,5 90,28 90,72 50,95 10,72 10,28" />
                  <path d="M35 45 C 40 35, 60 35, 65 45 C 70 52, 70 58, 65 65 C 60 72, 40 72, 35 65" />
                  <circle cx="50" cy="53" r="6" fill="currentColor" />
                </svg>
              </div>
              <span className="font-sans text-base font-bold tracking-tight text-text-primary">
                SENTINEL
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed font-sans max-w-xs">
              Never miss a bid again. The industry-leading infrastructure bid-intelligence network, scanning 1,267 civil portals 4x daily.
            </p>
          </div>

          {/* Links columns (4 cols on lg) */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4 select-none">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider font-sans">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs text-text-secondary">
                {['Live Dashboard', 'Platform Coverage', 'Alert System', 'How It Works'].map((link) => (
                  <li key={link}>
                    <a href={`#${link === 'Live Dashboard' ? 'dashboard' : link === 'Platform Coverage' ? 'coverage' : link === 'Alert System' ? 'alerts' : 'process'}`} className="hover:text-text-primary transition-colors font-sans">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider font-sans">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-text-secondary">
                {['About Sentinel', 'Data Methodology', 'Security Standards', 'System Status'].map((link) => (
                  <li key={link}>
                    <a href="#alerts" className="hover:text-text-primary transition-colors font-sans">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Micro-Form (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider font-sans flex items-center space-x-1.5">
                <Mail className="h-3.5 w-3.5 text-accent" />
                <span>Request Proposal Context</span>
              </h4>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                Connect with our architecture team to discuss deploying Sentinel for your specific bid regions.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="bg-surface border border-border rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-accent w-full transition-colors select-text"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="bg-surface border border-border rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-accent w-full transition-colors select-text"
                />
              </div>
              <textarea
                rows="2"
                placeholder="Target states or portal requirements..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="bg-surface border border-border rounded px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-accent w-full transition-colors resize-none select-text"
              />
              
              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full py-2.5 rounded text-xs font-semibold text-white shadow-sm flex items-center justify-center space-x-2 transition-all select-none ${
                  status === 'success' 
                    ? 'bg-sage hover:bg-sage' 
                    : status === 'sending' 
                    ? 'bg-accent/85 cursor-wait' 
                    : 'bg-accent hover:bg-accent/95 cursor-pointer active:scale-97'
                }`}
              >
                {status === 'success' ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Inquiry Sent! We'll reach out shortly.</span>
                  </>
                ) : status === 'sending' ? (
                  <>
                    <span className="h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1" />
                    <span>Transmitting inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3 w-3" />
                    <span>Submit Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] text-text-secondary/70 font-mono select-none">
          <span>
            © 2026 Sentinel. Built for contractors who can't afford to miss a bid.
          </span>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-accent cursor-pointer transition-colors">GitHub</span>
            <span className="hover:text-accent cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-accent cursor-pointer transition-colors">Contact</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
