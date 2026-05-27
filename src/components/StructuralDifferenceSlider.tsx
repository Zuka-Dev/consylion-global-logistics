import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export default function StructuralDifferenceSlider() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // High-status structured content array
  const pillars = [
    { text: "A unified operating system", highlight: "operating system" },
    { text: "Institutional-grade governance", highlight: "governance" },
    { text: "Corridor-level intelligence", highlight: "intelligence" },
    { text: "Digital-physical integration", highlight: "integration" },
    { text: "Zero-deviation cold chain", highlight: "cold chain" },
    { text: "98%+ first-pass customs clearance", highlight: "customs clearance" },
    { text: "Audit-ready documentation", highlight: "documentation" },
    { text: "Named accountability", highlight: "accountability" }
  ];

  const handleNext = () => {
    setCurrent((prev) => (prev === pillars.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? pillars.length - 1 : prev - 1));
  };

  // Auto-play effect block (moves every 4 seconds unless hovered)
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered]);

  // Helper function to safely split and colorize specific core business keywords
  const renderHighlightedText = (fullText: string, highlight: string) => {
    if (!highlight) return fullText;
    const parts = fullText.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} className="text-gold font-bold tracking-normal">{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <section className="relative py-32 bg-navy overflow-hidden">
      {/* Structural matrix background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="container-wide relative z-10 max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-20">
          <p className="text-gold font-mono text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Why Organizations Choose Consylion
          </p>
          <h2 className="text-white font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            The Difference Is Structural.
          </h2>
          <p className="text-white/60 font-body max-w-2xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
            Organizations choose Consylion for the infrastructure, precision, and governance we deliver:
          </p>
        </div>

        {/* Core Canvas Layer (Tracks hover states to pause the slider timeline) */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative min-h-[260px] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 p-8 md:p-16 flex flex-col justify-between overflow-hidden backdrop-blur-sm group/card transition-all duration-500 hover:border-white/10"
        >
          {/* Watermark Quote Block Background Accent */}
          <div className="absolute top-6 left-6 text-white/[0.01] group-hover/card:text-white/[0.02] pointer-events-none transition-colors duration-700">
            <Quote size={140} strokeWidth={1} />
          </div>

          <div className="relative z-10 my-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                {/* Clean, high-end crosshair symbol replacement */}
                <div className="md:col-span-1 flex justify-start md:justify-center">
                  <span className="text-gold font-mono text-2xl select-none font-light opacity-80 group-hover/card:scale-110 transition-transform duration-500">
                    ✓
                  </span>
                </div>

                {/* White text container with isolated gold highlighted keywords */}
                <div className="md:col-span-11">
                  <p className="text-white font-heading text-3xl md:text-3.5xl font-light tracking-wide leading-relaxed pl-6 border-l border-white/10 italic group-hover/card:border-gold/30 transition-colors duration-500">
                    "{renderHighlightedText(pillars[current].text, pillars[current].highlight)}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Control Bar Footer Area */}
          <div className="relative z-10 flex items-center justify-between mt-12 pt-8 border-t border-white/5">
            
            {/* Architectural Timeline Pagination Bar */}
            <div className="flex items-center gap-4">
              <div className="font-mono text-xs tracking-widest text-white/40">
                <span className="text-gold font-bold">0{current + 1}</span> / 0{pillars.length}
              </div>
              <div className="hidden sm:block w-32 h-[1px] bg-white/10 relative overflow-hidden">
                <motion.div 
                  className="absolute left-0 top-0 h-full bg-gold/60"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((current + 1) / pillars.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Navigation Triggers */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 border border-white/10 bg-navy/20 hover:border-gold/40 flex items-center justify-center text-white/40 hover:text-gold transition-all duration-300"
                aria-label="Previous insight"
              >
                <ArrowLeft size={14} />
              </button>
              <button 
                onClick={handleNext}
                className="w-10 h-10 border border-white/10 bg-navy/20 hover:border-gold/40 flex items-center justify-center text-white/40 hover:text-gold transition-all duration-300"
                aria-label="Next insight"
              >
                <ArrowRight size={14} />
              </button>
            </div>

          </div>
        </div>

        {/* Bottom Anchor Placement */}
        <div className="max-w-xl mx-auto text-center mt-12">
          <div className="relative pl-6 border-l-2 border-gold/70 py-4 bg-white/[0.01] pr-4 border-y border-r border-white/5">
            <p className="text-lg md:text-xl font-normal italic tracking-wide text-gold font-serif leading-relaxed">
              "This is logistics infrastructure."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}