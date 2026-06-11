import SectionHeading from './SectionHeading';
import logo from "@/assets/consylogo.svg";
import { File, Radar, Server, Shield, Snowflake, User2 } from 'lucide-react';
import React from 'react';

export default function ConsylionStandardSection() {
  const metricsData = [
    { 
      metric: "98%+", 
      title: "Customs First-Pass Rate", 
      desc: "Every shipment filed correctly the first time — no holds caused by documentation error.", 
      img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop",
      iconPath: <Shield />
    },
    { 
      metric: "Zero Deviations", 
      title: "Cold Chain Compliance", 
      desc: "Over 1,300 data points logged per transit; automated alerts triggered before any temperature deviation occurs.", 
      img: "https://images.unsplash.com/photo-1580795478762-1f6b61f2fae7?q=80&w=600&auto=format&fit=crop",
      iconPath: <Snowflake />
    },
    {
      metric: "100%",
      title: "Shipment Visibility",
      desc: "Every movement tracked from origin pickup through to proof of delivery.",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
      iconPath: <Radar />
    },
    { 
      metric: "First Submission", 
      title: "Documentation Accuracy", 
      desc: "No returns, no re-filings, no holds caused by documentation error.",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
      iconPath: <File />
    },
    {
      metric: "Within One Hour",
      title: "Account Manager Response",
      desc: "Named professional response for all active business account shipment matters.",
      img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=600&auto=format&fit=crop",
      iconPath: <User2 />
    },
    { 
      metric: "99.9% Uptime", 
      title: "Platform Availability", 
      desc: "The Consylion Logistics OS™ operates continuously across all six modules.", 
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
      iconPath: <Server />
    }
  ];

  return (
    <section className="py-32 bg-navy text-white relative overflow-hidden min-h-screen flex items-center">
      {/* Subtle Architectural Dot Matrix Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      
      {/* Structural Orbital Accent Ring Backgrounds — Perfectly aligned with new card radius metrics */}
      <div className="absolute top-1/2 left-[70%] -translate-x-[70%] -translate-y-1/2 w-[660px] h-[660px] border-2 border-gold rounded-full hidden xl:block pointer-events-none" />
      <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-gold/5 rounded-full hidden xl:block pointer-events-none animate-[spin_240s_linear_infinite]" />

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 items-center">
          
          {/* ========================================================= */}
          {/* LEFT COLUMN: NARRATIVE TEXT FRAMEWAY                       */}
          {/* ========================================================= */}
          <div className="xl:col-span-4 space-y-6 text-center xl:text-left max-w-xl mx-auto xl:mx-0">
            <SectionHeading 
              eyebrow="The Standard" 
              title="The Consylion Standard"
              light={true}
              centered={false}
            />
            <p className="text-gold font-mono text-xs uppercase tracking-widest leading-relaxed pt-2">
              "These are not marketing claims. They are operational requirements."
            </p>
            <p className="text-white/60 text-sm md:text-base font-body leading-relaxed">
              Every data profile mapping across our six strategic sectors is systematically audited to preserve high-fidelity supply lines, execution stability, and end-to-end institutional accuracy.
            </p>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: RE-CENTERED ORBIT MECHANICS CONTAINER       */}
          {/* ========================================================= */}
          <div className="xl:col-span-8 relative flex items-center justify-center min-h-[600px] xl:h-[750px] w-full">
            
            {/* CENTRAL EMBEDDED LOGO DIV ANCHOR USING IMPORTED BRAND SVG */}
            <div className="hidden xl:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-gradient-to-br from-[#E6C667] via-[#C59B27] to-[#967009] p-[2px] shadow-[0_0_40px_rgba(197,155,39,0.2)] z-30 items-center justify-center">
              <div className="w-full h-full rounded-full bg-navy flex items-center justify-center p-8 relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold via-gold to-[#967009] opacity-80" />
                <div className="w-24 h-24 relative z-10 transition-transform duration-700 group-hover:scale-105 flex items-center justify-center">
                  <img 
                    src={logo} 
                    alt="Consylion Logo" 
                    className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                  />
                </div>
              </div>
            </div>

            {/* ORBITAL CARDS RESPONSIVE WRAPPER */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:block w-full h-full relative">
              {metricsData.map((item, i) => {
                // Expanded Radius parameter to provide beautiful horizontal breathing space and line synchronization
                const totalItems = 6;
                const angle = (i * (360 / totalItems) + 270) % 360;
                const radius = 330; 
                
                const xPos = Math.cos((angle * Math.PI) / 180) * radius;
                const yPos = Math.sin((angle * Math.PI) / 180) * radius;

                return (
                  <div 
                    key={i} 
                    className="group relative min-h-[200px] xl:h-[160px] xl:w-[250px] overflow-hidden bg-navy-light/10 border border-white/10 backdrop-blur-md rounded-lg transition-all duration-500 hover:border-gold flex flex-col justify-center items-center p-6 text-center shadow-brand-xl xl:absolute"
                    style={{
                      '--xl-left': `calc(50% + ${xPos}px)`,
                      '--xl-top': `calc(50% + ${yPos}px)`,
                    } as React.CSSProperties}
                    data-orbit-item={i}
                  >
                    {/* Background Asset with Increased Default Visibility */}
                    <img 
                      src={item.img} 
                      className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-10 group-hover:scale-105 transition-all duration-700 pointer-events-none" 
                      alt={item.title} 
                    />
                    
                    {/* Protective Visual Vignette Mask Layer */}
                    <div className="absolute inset-0 bg-navy/60 group-hover:bg-navy/95 transition-colors duration-500 z-0" />
                    
                    {/* ========================================================= */}
                    {/* DEFAULT VIEW STATE LAYER                                  */}
                    {/* ========================================================= */}
                    <div className="relative z-10 flex flex-col justify-center items-center w-full h-full transition-all duration-500 group-hover:opacity-0 group-hover:scale-95 group-hover:pointer-events-none">
                      
                      {/* Dynamic Clone Injector to flawlessly upscale Lucide component vectors */}
                      <div className="text-gold mb-4 text-center flex items-center justify-center">
                        {React.isValidElement(item.iconPath) && 
                          React.cloneElement(item.iconPath as React.ReactElement<any>, { 
                            className: "w-9 h-9 stroke-[1.5]",
                          })
                        }
                      </div>

                      {/* Title: Unclipped, full sizing output parameters */}
                      <h4 className="text-white font-heading text-xs md:text-sm font-bold uppercase tracking-wider mb-2 px-1">
                        {item.title}
                      </h4>

                      {/* Metric: Aligned center below title in brushed gold gradient style */}
                      <span className="font-heading text-sm md:text-base font-black tracking-wide bg-gradient-to-r from-[#E6C667] to-[#C59B27] bg-clip-text text-transparent">
                        {item.metric}
                      </span>
                    </div>

                    {/* ========================================================= */}
                    {/* HOVER REVEAL DESC LAYER                                   */}
                    {/* ========================================================= */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-center items-center bg-navy/95 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-105 group-hover:scale-100 pointer-events-none group-hover:pointer-events-auto">
                      <p className="text-white/90 font-body text-xs leading-relaxed text-center">
                        {item.desc}
                      </p>
                      <div className="w-8 h-px bg-gold mt-3" />
                    </div>

                    {/* Linear Micro Border Edge Reveal on Hover */}
                    <div className="absolute top-0 left-0 w-0 h-[2px] bg-gold transition-all duration-500 group-hover:w-full" />
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* Stylesheet override mechanism handles responsive matrix mechanics cleanly */}
      <style>{`
        @media (min-width: 1280px) {
          [data-orbit-item] {
            left: var(--xl-left) !important;
            top: var(--xl-top) !important;
            transform: translate(-50%, -50%) !important;
          }
          [data-orbit-item]:hover {
            transform: translate(-50%, -54%) scale(1.04) !important;
            box-shadow: 0 30px 60px rgba(0,0,0,0.7), 0 0 30px rgba(197,155,39,0.2) !important;
          }
        }
      `}</style>
    </section>
  );
}