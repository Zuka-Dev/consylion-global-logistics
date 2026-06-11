import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Landmark, Quote } from 'lucide-react';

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

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered]);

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
      
      {/* ========================================================= */}
      {/* FULL SECTION BACKGROUND IMAGE & MASK LAYERS               */}
      {/* ========================================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop" 
          alt="" 
          className="w-full h-full object-cover object-center opacity-70 select-none"
        />
        {/* Multiplying corporate navy base filters across the asset texture */}
        <div className="absolute inset-0 bg-navy mix-blend-multiply opacity-90" />
        {/* Deep vignette edge-shading to frame component boundaries */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-transparent to-navy" />
      </div>

      {/* Structural matrix background lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="container-wide relative z-10 max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center mb-20">
          <p className="text-gold font-mono text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Why Organizations Choose Consylion
          </p>
          <h2 className="text-white font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            The Difference Is <span className='text-gold'>Structural.</span>
          </h2>
          <p className="text-white/60 font-body max-w-2xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
            Organizations choose Consylion for the infrastructure, precision, and governance we deliver:
          </p>
        </div>

        {/* ========================================================= */}
        {/* CORE CANVAS SLIDER CONTAINER                              */}
        {/* ========================================================= */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative min-h-[320px] bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent border border-white/5 p-8 md:p-16 flex flex-col justify-between overflow-hidden backdrop-blur-md group/card transition-all duration-500 hover:border-white/10 rounded-2xl shadow-2xl"
        >
          <div className="relative z-10 my-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full"
              >
                {/* Upside Down Filled Closing Quote Container */}
                <div className="md:col-span-1 flex justify-start md:justify-center">
                  <span className="text-gold border rounded-full p-3 border-gold/40 bg-navy/60 backdrop-blur-sm select-none transition-transform duration-500 transform rotate-180 group-hover/card:scale-110 flex items-center justify-center">
                    <Quote size={28} strokeWidth={0} fill="#C59B27" className="text-gold" />
                  </span>
                </div>

                {/* Typography Block */}
                <div className="md:col-span-11">
                  <p className="text-white font-heading text-2xl md:text-3xl xl:text-3.5xl font-light tracking-wide leading-relaxed pl-6 border-l border-white/10 italic group-hover/card:border-gold/30 transition-colors duration-500">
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
                  className="absolute left-0 top-0 h-full bg-gold"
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
                className="w-10 h-10 border rounded-full border-white/10 bg-navy/60 backdrop-blur-sm hover:border-gold/40 flex items-center justify-center text-white/40 hover:text-gold transition-all duration-300"
                aria-label="Previous insight"
              >
                <ArrowLeft size={14} />
              </button>
              <button 
                onClick={handleNext}
                className="w-10 h-10 border rounded-full border-white/10 bg-navy/60 backdrop-blur-sm hover:border-gold/40 flex items-center justify-center text-white/40 hover:text-gold transition-all duration-300"
                aria-label="Next insight"
              >
                <ArrowRight size={14} />
              </button>
            </div>

          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM ANCHOR PLACEMENT                                   */}
        {/* ========================================================= */}
        <div className="w-full max-w-3xl mx-auto mt-20 flex items-center justify-center gap-4 px-4">
          <div className='flex-1 h-[1px] bg-gradient-to-r from-transparent to-gold/40' />
          
          <div className="flex flex-row items-center gap-6 px-8 py-5 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-md border-l-2 border-l-gold/80 max-w-xl shadow-2xl">
            <div className="text-gold p-1 shrink-0">
              <Landmark size={36} strokeWidth={1.5} />
            </div>
            <div className='flex flex-col items-start justify-center space-y-1'>
              <span className="text-[10px] tracking-[0.25em] font-bold text-white/40 font-mono uppercase">
                Built For What Matters
              </span>
              <p className="text-base md:text-lg font-light italic tracking-wide text-white/90 font-heading">
                "This is logistics infrastructure."
              </p>
            </div>
          </div>
          
          <div className='flex-1 h-[1px] bg-gradient-to-l from-transparent to-gold/40' />
        </div>

      </div>
    </section>
  );
}