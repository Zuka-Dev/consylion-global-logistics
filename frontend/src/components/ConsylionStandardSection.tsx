import React from 'react';
import SectionHeading from './SectionHeading';
import logo from "@/assets/consylogo.svg";
import { File, Radar, Server, Shield, Snowflake, User2 } from 'lucide-react';

// ─── SVG Coordinate Space Config ──────────────────────────────────────────────
// Expanded canvas boundaries to handle larger cards and wider radial spacing
const TOTAL = 6;
const CX = 410; // Re-centered anchor for the 820x820 workspace
const CY = 410;
const R = 290;  // Increased radius for enhanced breathing room

function getCardPosition(index: number) {
  const angleDeg = (index * (360 / TOTAL) + 270) % 360;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + Math.cos(rad) * R,
    y: CY + Math.sin(rad) * R,
  };
}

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
      
      {/* Background Rotating Outer Accent Ring */}
      <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-gold/5 rounded-full hidden xl:block pointer-events-none animate-[spin_240s_linear_infinite]" />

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
          <div className="xl:col-span-8 relative flex items-center justify-center min-h-[650px] xl:h-[820px] xl:w-[820px] mx-auto xl:mr-0">
            
            {/* ── RESPONSIVE COMPONENT SWITCHBOARD ── */}
            {/* MOBILE / TABLET GRID VIEW (hidden on xl) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:hidden w-full">
              {metricsData.map((item, i) => (
                <div
                  key={i}
                  className="group relative min-h-[220px] overflow-hidden rounded-xl border border-[rgba(197,155,39,0.3)] hover:border-gold transition-all duration-300 flex flex-col justify-center items-center p-6 text-center cursor-pointer bg-gradient-to-br from-navy to-navy/90"
                >
                  <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
                  <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/95 transition-colors duration-500" />

                  <div className="relative z-10 flex flex-col items-center gap-2 group-hover:opacity-0 group-hover:-translate-y-2 transition-all duration-300">
                    <div className="text-gold">
                      {React.isValidElement(item.iconPath) && React.cloneElement(item.iconPath, { className: "w-8 h-8 stroke-[1.5]" })}
                    </div>
                    <span className="font-heading font-black text-base bg-gradient-to-r from-[#E6C667] to-[#C59B27] bg-clip-text text-transparent">{item.metric}</span>
                    <h4 className="text-[11px] font-semibold uppercase tracking-widest text-white/70">{item.title}</h4>
                  </div>

                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-navy/95">
                    <p className="text-white/85 text-xs leading-relaxed text-center">{item.desc}</p>
                    <span className="block mt-3 h-[2px] w-8 rounded-full" style={{ background: "linear-gradient(90deg,#E6C667,#C59B27)" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP ORBITAL STAGE (hidden on mobile/tablet) */}
            <div className="hidden xl:block relative w-[820px] h-[820px]">
              
              {/* 1. SVG INFRASTRUCTURE LAYER */}
              <svg
                width="820"
                height="820"
                viewBox="0 0 820 820"
                className="absolute inset-0 pointer-events-none overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  {/* Gold Connector Gradients */}
                  {metricsData.map((_, i) => {
                    const { x, y } = getCardPosition(i);
                    return (
                      <linearGradient
                        key={i}
                        id={`line-gold-${i}`}
                        x1={CX} y1={CY} x2={x} y2={y}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#C59B27" stopOpacity=".85" />
                        <stop offset="100%" stopColor="#E6C667" stopOpacity=".15" />
                      </linearGradient>
                    );
                  })}
                </defs>

                {/* Concentric Orbit Paths */}
                <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(197,155,39,0.08)" strokeWidth="1" strokeDasharray="6 10" />
                <circle cx={CX} cy={CY} r={R + 14} fill="none" stroke="rgba(197,155,39,0.03)" strokeWidth="6" />

                {/* Vector Connector Lines */}
                {metricsData.map((_, i) => {
                  const { x, y } = getCardPosition(i);
                  return (
                    <g key={i}>
                      <line
                        x1={CX} y1={CY} x2={x} y2={y}
                        stroke={`url(#line-gold-${i})`}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        style={{
                          strokeDasharray: '450',
                          strokeDashoffset: '450',
                          animation: `drawOrbitLine 0.9s ease-out ${0.1 + i * 0.1}s forwards`,
                        }}
                      />
                      <circle cx={x} cy={y} r={3} fill="#C59B27" opacity=".6" />
                    </g>
                  );
                })}
              </svg>

              {/* 2. CENTRAL EMBEDDED LOGO INTERSECT ANCHOR */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-gradient-to-br from-[#E6C667] via-[#C59B27] to-[#967009] p-[2px] shadow-[0_0_50px_rgba(197,155,39,0.15)] z-30 items-center justify-center flex"
                style={{ left: `${(CX / 820) * 100}%`, top: `${(CY / 820) * 100}%` }}
              >
                <div className="w-full h-full rounded-full bg-navy flex items-center justify-center p-6 relative group overflow-hidden border border-white/5">
<div className="absolute inset-0 bg-gradient-to-br from-[#FFF0A0] via-[#C59B27] to-[#7A5400] opacity-90" />
                  <div className="w-24 h-24 relative z-10  transition-transform duration-700 group-hover:scale-105 flex items-center justify-center">
                    <img 
                      src={logo} 
                      alt="Consylion Logo" 
                      className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. CLIPPED GEOMETRIC ORBITAL CARDS */}
              {metricsData.map((item, i) => {
                const { x, y } = getCardPosition(i);
                const leftPct = (x / 820) * 100;
                const topPct = (y / 820) * 100;

                return (
                  <div
                    key={i}
                    className="group"
                    style={{
                      position: "absolute",
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: "translate(-50%, -50%)",
                      width: 260,  // Increased width
                      height: 160, // Increased height
                      zIndex: 2,
                    }}
                  >
                    {/* Layered Structural Under-Card */}
                    <div 
                      className="absolute inset-0 bg-navy/40 border border-white/5 transition-all duration-500 ease-out translate-x-2 translate-y-2 pointer-events-none -z-10 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-gold/20"
                      style={{
                        clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
                      }}
                    />

                    {/* Main Foreground Card Canvas */}
                    <div
                      className="relative w-full h-full overflow-hidden cursor-pointer border border-[rgba(197,155,39,0.25)] transition-all duration-500 hover:-translate-y-1 hover:-translate-x-0.5"
                      style={{ 
                        background: "linear-gradient(135deg, #0A1424 0%, #12223B 100%)", // Explicit dark corporate navy spectrums
                        clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
                      }}
                    >
                      {/* Background Visual Specimen with enhanced baseline visibility */}
                      <img
                        src={item.img}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-10 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                      />

                      {/* Protective Ambient Veil Layer */}
                      <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/95 transition-colors duration-500" />

                      {/* Default View State Container */}
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 px-4 text-center transition-all duration-400 group-hover:opacity-0 group-hover:-translate-y-2 group-hover:pointer-events-none">
                        <div className="text-gold mb-0.5">
                          {React.isValidElement(item.iconPath) &&
                            React.cloneElement(item.iconPath as React.ReactElement<any>, {
                              className: "w-7 h-7 stroke-[1.3]",
                            })}
                        </div>
                        <h4 className="text-[10px] font-heading font-black uppercase tracking-[0.15em] text-white/90 max-w-[210px] leading-snug">
                          {item.title}
                        </h4>
                        <span className="font-heading text-xs font-extrabold tracking-wide bg-gradient-to-r from-[#E6C667] to-[#C59B27] bg-clip-text text-transparent mt-0.5">
                          {item.metric}
                        </span>
                      </div>

                      {/* Hover Structural Insight Container */}
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 opacity-0 translate-y-2 pointer-events-none transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto bg-navy/95">
                        <p className="text-white/85 text-[11px] font-body leading-relaxed text-center">
                          {item.desc}
                        </p>
                        <span className="block mt-3 h-[1px] w-8 bg-gradient-to-r from-[#E6C667] to-[#C59B27] rounded-full" />
                      </div>

                      {/* Micro Edge Laser Sweep */}
                      <div className="absolute top-0 left-0 h-[2px] w-0 bg-[#C59B27] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* Embedded Animation System Controls */}
      <style>{`
        @keyframes drawOrbitLine {
          from { stroke-dashoffset: 450; }
          to   { stroke-dashoffset: 0;   }
        }
        @media (min-width: 1280px) {
          .group:hover {
            z-index: 40 !important;
          }
        }
      `}</style>
    </section>
  );
}