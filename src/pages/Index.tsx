import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SectionHeading from "../components/SectionHeading";
import { 
  ArrowRight, Play, Globe, Shield, Cpu, 
  CheckCircle2, FileText, Zap, Clock, Users, Building, 
  Warehouse,
  Truck,
  ShieldAlert,
  Thermometer,
  Ship,
  Plane
} from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

// Asset Imports
import heroImg from "@/assets/hero-terminal.jpg";
import vid1 from "@/assets/vid1.mp4";
import pic1 from "@/assets/pic1.png";
import pic4 from "@/assets/pic4.png";
import pic5 from "@/assets/pic5.png";
import pic15 from "@/assets/pic15.png";
import pic12 from "@/assets/pic12.png";
import pic14 from "@/assets/pic14.png";
import pic21 from "@/assets/pic21.png";
import pic20 from "@/assets/pic20.png";
import pic22 from "@/assets/pic22.png";
import { useState } from "react";

// Framer Motion Animation Variants
// import { fadeIn, staggerContainer } from "@/lib/motion"; 
// Fallback local animation definitions if not imported from lib:
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Index = () => (
  <Layout>
    {/* SECTION 1: HERO SECTION */}
    <section className="relative h-screen flex items-center justify-start overflow-hidden">
      <img 
        src={heroImg} 
        alt="Terminal Execution Infrastructure" 
        className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent" />
      
      <div className="relative z-10 container-wide w-full">
        <div className="max-w-4xl text-left flex flex-col items-start">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">
GLOBAL TRADE. DIGITALLY ORCHESTRATED.
          </p>
          
          <h1 className="font-heading text-5xl md:text-8xl font-bold text-white leading-[1.1] mb-6">
            Global Trade.<br />
            <span className="italic text-gold/90">
              <Typewriter
                words={["Digitally Orchestrated.", "Precision Executed.", "Institutional Grade."]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={3000}
              />
            </span>
          </h1>

          <div className="text-white/90 font-body text-lg md:text-xl mb-6 max-w-2xl leading-relaxed space-y-4">
            <p>
              Consylion Global Logistics™ operates the trade execution infrastructure that moves 
              goods across the world's most complex and strategically significant supply chains.
            </p>
            <p className=" border-l border-gold/40 pl-4 font-mono font-bold text-sm italic text-gold/90 tracking-wider">
              "We do not move freight. We orchestrate trade."
            </p>
            <p className="text-white/80 text-base">
              From origin pickup to final delivery, every movement runs through the Consylion Logistics OS™ — delivering
              visibility, compliance, and execution discipline at an institutional standard.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" className="px-8" asChild>
              <Link to="/contact">Get a Quote</Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="px-8" asChild>
              <Link to="/business-accounts">Open Business Account</Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="px-8 border-gold text-gold hover:bg-gold/10" asChild>
              <Link to="/platform">Request Platform Access</Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="px-8" asChild>
              <Link to="/track">Track Shipment</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 2: POSITIONING BLOCK */}
    <section className="relative py-32 bg-cream overflow-hidden border-y border-divider">
    {/* Large Structural Ghost Watermark */}
    <div className="absolute left-12 bottom-6 font-heading text-[12vw] font-black text-navy/[0.02] tracking-tighter select-none pointer-events-none uppercase font-mono">
      A NEW STANDARD FOR GLOBAL LOGISTICS
    </div>

    <div className="container-wide relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        
        {/* Left Column: High-Contrast Visual Architecture */}
        <div className="lg:col-span-5 relative h-[550px] w-full overflow-hidden border border-navy/10 shadow-2xl bg-navy group">
          <img 
            src={pic4} 
            alt="Consylion Execution Architecture" 
            className="w-full h-full object-cover opacity-75 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 object-center" 
          />
          {/* Architectural Overlay Lines */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          <div className="absolute top-6 left-6 border-l border-t border-gold/40 w-12 h-12" />
          <div className="absolute bottom-6 right-6 border-r border-b border-gold/40 w-12 h-12" />
          
          <div className="absolute bottom-8 left-8 font-mono text-xs text-white/70 uppercase tracking-[0.3em] bg-navy/90 px-4 py-2 border border-white/10 backdrop-blur-md">
            Execution Infrastructure
          </div>
        </div>

        {/* Right Column: Editorial Positioning & Signature Quotes */}
        <div className="lg:col-span-7 space-y-8 lg:pl-4">
          <div>
            <SectionHeading 
              eyebrow="Architectural Shift" 
              title="A New Standard For Global Logistics"
              centered={false}
            />
          </div>

          {/* Signature Callout Quote */}
          <div className="relative pl-6 border-l-2 border-gold/70 py-3 bg-navy/[0.02]">
            <h3 className="font-heading text-2xl md:text-3xl font-normal italic tracking-wide text-navy font-serif leading-relaxed">
              "Logistics is not a service. It is <span className="text-gold not-italic font-sans font-bold uppercase text-xl tracking-wider block mt-1">an operating system."</span>
            </h3>
          </div>

          {/* Core Descriptive Copy */}
          <div className="space-y-6 text-navy/80 font-body text-base leading-relaxed">
            <p>
              Consylion operates a unified execution architecture — connecting quoting, booking, customs, cold chain
              monitoring, documentation, and last-mile delivery into one accountable workflow.
            </p>
            
            <div className="inline-block bg-navy px-4 py-2 text-gold font-mono text-xs font-bold uppercase tracking-[0.2em]">
              No handoffs. No fragmentation. No uncertainty.
            </div>
            
            <p className="text-sm text-navy/70 border-t border-divider pt-4">
              For organizations operating in high-stakes supply chains, this distinction is material. It means fewer compliance
              failures, fewer exceptions, and a supply chain that behaves like infrastructure — governed to institutional standard.
            </p>
          </div>

          {/* Closing Editorial Quote */}
          <div className="border-t border-gold/30 pt-6">
            <p className="font-serif italic text-xl text-gold font-medium leading-relaxed">
              "Consylion delivers a fully orchestrated system of execution — built to institutional standard."
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>

    {/* SECTION 3: PERFORMANCE STANDARDS STRIP */}
    <section className="py-24 bg-navy text-white relative overflow-hidden">
    {/* Subtle Architectural Dot Matrix Background */}
    <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px]" />
    
    <div className="container-wide relative z-10">
      <div className="mb-16">
        <SectionHeading 
          eyebrow="The Standard" 
          title="The Consylion Standard — Quantified"
          light={true}
          centered={false}
        />
        <p className="text-gold font-mono text-xs uppercase tracking-widest mt-2">
          "These are not marketing claims. They are operational requirements."
        </p>
      </div>

      {/* Storyboard Grid Integration */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-white/5 border border-white/10 p-1">
        {[
          { 
            metric: "98%+", 
            title: "Customs First-Pass Rate", 
            desc: "Every shipment filed correctly the first time — no holds caused by documentation error.", 
            img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop" 
          },
          { 
            metric: "Zero Deviations", 
            title: "Cold Chain Compliance", 
            desc: "Over 1,300 data points logged per transit; automated alerts triggered before any temperature deviation occurs.", 
            img: "https://images.unsplash.com/photo-1580795478762-1f6b61f2fae7?q=80&w=600&auto=format&fit=crop" 
          },
          { 
            metric: "100%", 
            title: "Shipment Visibility", 
            desc: "Every movement tracked from origin pickup through to proof of delivery.", 
            img: pic15 
          },
          { 
            metric: "First Submission", 
            title: "Documentation Accuracy", 
            desc: "No returns, no re-filings, no holds caused by documentation error",
            img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" 
          },
          { 
            metric: "Within One Hour", 
            title: "Account Manager Response", 
            desc: "Named professional response for all active business account shipment matters.", 
            img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=600&auto=format&fit=crop" 
          },
          { 
            metric: "99.9% Uptime", 
            title: "Platform Availability", 
            desc: "The Consylion Logistics OS™ operates continuously across all six modules", 
            img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop" 
          }
        ].map((item, i) => (
          <div key={i} className="group relative h-[450px] overflow-hidden bg-navy">
            {/* Background Storyboard Image */}
            <img 
              src={item.img} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 group-hover:scale-105 transition-all duration-700 grayscale" 
              alt={item.title} 
            />
            
            {/* Cinematic High-Contrast Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-90" />
            
            {/* Content Container (Title + Description) tucked to the left */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
              <div className="pr-24"> {/* Prevents text from overlapping the right-aligned metric */}
                <h3 className="text-white font-heading text-lg font-bold mb-3 uppercase tracking-wider">
                  {item.title}
                </h3>
                
                <p className="text-white/0 group-hover:text-white/70 font-body text-xs leading-relaxed transition-opacity duration-500 delay-75">
                  {item.desc}
                </p>
              </div>
              
              {/* Architecture Accent Line */}
              <div className="h-[2px] w-12 bg-gold mt-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            </div>

            {/* Metric Badge: Shifted to bottom-right, clean monospaced font, small and integrated */}
            <div className="absolute bottom-8 right-8 z-20">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold border-b border-gold/30 pb-1">
                {item.metric}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

    {/* SECTION 4: GLOBAL OPERATING FOOTPRINT */}
    <CorridorScale />

    {/* SECTION 5: FOUR INTEGRATED CAPABILITIES (STORYBOARD PATTERN) */}
    <section className="py-24 bg-cream border-t border-divider">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="Operational Pillars" 
          title="Four Integrated Capabilities"
          centered={false}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
        {[
          { 
            img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop", 
            title: "Freight Execution", 
            desc: "Air, ocean, and land freight managed as a complete movement — booking, carrier coordination, documentation, and exception handling. One operator. Full accountability." 
          },
          { 
            img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
            title: "Trade Intelligence", 
            desc: "Customs advisory, Harmonized System code classification, duty optimization, denied-party screening, and regulatory intelligence. Delivered by specialists with operational depth on this corridor." 
          },
          { 
            img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop", 
            title: "Platform Infrastructure", 
            desc: "The Consylion Logistics OS™ — six integrated modules providing quoting, tracking, cold chain monitoring, document management, Enterprise Resource Planning and Warehouse Management System integration, and consolidated billing in one interface." 
          },
          { 
            img: pic20, 
            title: "Delivery Orchestration", 
            desc: "From port clearance to final delivery — national carrier network, cold chain continuity, proof of delivery capture, and full shipment archive in one platform record." 
          },
        ].map((item, i) => (
          <div key={i} className="group relative h-[500px] overflow-hidden bg-navy">
            <img 
              src={item.img} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700 grayscale" 
              alt={item.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white font-heading text-2xl font-bold mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-white/0 group-hover:text-white/80 font-body text-xs leading-relaxed transition-opacity duration-500">
                {item.desc}
              </p>
              <div className="h-1 w-8 bg-gold mt-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* SECTION 6: INTEGRATED SERVICE LINES */}
    <section className="py-24 bg-white">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="Integrated Service Lines" 
          title="Full-Spectrum Logistics. One Operator. No Gaps."
          centered={false}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {[
          { img: "https://images.unsplash.com/photo-1601901407385-b41051a01b7d?q=80&w=500&auto=format&fit=crop", title: "Air Freight", label: "Time-Critical", desc: "Consolidated and charter; certified origin handling; cold-chain air; pre-arrival customs filing." },
          { img: "https://images.unsplash.com/photo-1670121180530-cfcba4438038?q=80&w=500&auto=format&fit=crop", title: "Ocean Freight", label: "Global Volume", desc: "Full Container Load and Less than Container Load; port operations; Bill of Lading management; inland coordination" },
          { img: "https://images.unsplash.com/photo-1713859272766-76751031af78?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Customs and Trade", label: "Compliance", desc: "Dual-corridor brokerage; Harmonized System code classification; duty optimization; 98%+ first-pass clearance." },
          { img: "https://images.unsplash.com/photo-1672552226686-17ae189fbf2c?q=80&w=500&auto=format&fit=crop", title: "Warehousing", label: "Coordination", desc: "Origin consolidation; warehouse receipt; pick, pack, cross-dock; distribution." },
          { img: "https://plus.unsplash.com/premium_photo-1764099530464-a1f933e98b08?q=80&w=500&auto=format&fit=crop", title: "Cold Chain", label: "Temperature Integrity", desc: "Certified origin; over 1,300 data points per transit; Canadian Food Inspection Agency and Canada Border Services Agency compliant; zero-deviation standard" },
          { img: pic20, title: "Last-Mile", label: "Final Delivery", desc: "National coverage; cold-chain options; proof of delivery archived in Docs™ for institutional accountability." },
        ].map((item, i) => (
          <Link to="/services" key={i} className="group relative h-[450px] overflow-hidden bg-navy">
            <img 
              src={item.img} 
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" 
              alt={item.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-gold font-bold text-xs uppercase tracking-widest mb-2">{item.label}</p>
              <h3 className="text-white font-heading text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/0 group-hover:text-white/80 font-body text-xs leading-relaxed transition-opacity duration-500">
                {item.desc}
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* SECTION 7: OPERATIONAL VISIBILITY (VIDEO) */}
    <section className="relative py-32 bg-navy overflow-hidden">
    {/* Large Structural Background Ghost Watermark */}
    <div className="absolute left-6 top-1/2 -translate-y-1/2 font-heading text-[12vw] font-black text-white/[0.01] tracking-widest select-none pointer-events-none uppercase ">
      PROTOCOL // LIVE
    </div>

    <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-20 items-center relative z-10">
      
      {/* Left Column: Fixed Video Housing (No Cropping) */}
      <div className="lg:col-span-6 relative flex items-center justify-center bg-black/40 border border-white/10 p-2 shadow-2xl group min-h-[350px] md:min-h-[400px]">
        
        {/* Subtle Tech Sight-lines Framing the Video */}
        <div className="absolute top-0 left-0 border-t border-l border-gold/30 w-8 h-8 pointer-events-none m-4" />
        <div className="absolute bottom-0 right-0 border-b border-r border-gold/30 w-8 h-8 pointer-events-none m-4" />
        
        {/* object-contain completely stops the asset from cropping */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full max-h-[480px] object-contain opacity-70 group-hover:opacity-95 transition-opacity duration-700"
        >
          <source src={vid1} type="video/mp4" />
        </video>

        {/* Play Action Layer */}
        <div className="absolute inset-0 flex items-center justify-center bg-navy/10 group-hover:bg-transparent transition-colors duration-500">
          <div className="w-16 h-16 border border-gold/40 rounded-full flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:border-gold transition-all duration-500 cursor-pointer shadow-lg bg-navy/40">
            <Play className="text-gold fill-gold ml-1" size={24} />
          </div>
        </div>

        {/* Monospaced Metadata Label */}
        <div className="absolute bottom-6 left-6 font-mono text-[9px] text-white/40 uppercase tracking-widest bg-navy/80 px-2 py-1 border border-white/5">
          Stream // Continuous_Execution
        </div>
      </div>

      {/* Right Column: Editorial Copy & Metrics */}
      <div className="lg:col-span-6 space-y-8">
        <div>
          <SectionHeading 
            eyebrow="The Protocol" 
            title="Cold Chain Continuity" 
            centered={false}
            light={true}
          />
          <p className="text-white/70 font-body text-base leading-relaxed mt-4">
            Consylion transforms logistics from a fragmented service into a fully orchestrated system of execution. 
            Our platform provides 15-minute temperature logging and real-time deviation alerts for sensitive pharma and perishable goods.
          </p>
        </div>

        {/* Minimal High-Contrast Metric Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 bg-white/[0.02] border border-white/10 relative group hover:border-gold/30 transition-colors duration-300">
            <div className="flex items-center gap-3 text-gold mb-3">
              <Shield size={18} />
              <h4 className="text-white font-heading text-xs font-bold uppercase tracking-wider">Integrity Verified</h4>
            </div>
            <p className="text-white/50 text-xs font-body leading-relaxed">100% product integrity documented across every transit layer.</p>
          </div>

          <div className="p-6 bg-white/[0.02] border border-white/10 relative group hover:border-gold/30 transition-colors duration-300">
            <div className="flex items-center gap-3 text-gold mb-3">
              <Globe size={18} />
              <h4 className="text-white font-heading text-xs font-bold uppercase tracking-wider">Global Reach</h4>
            </div>
            <p className="text-white/50 text-xs font-body leading-relaxed">Connected infrastructure operating across all major maritime and air corridors.</p>
          </div>
        </div>

        <div className="pt-2">
          <Button variant="hero" asChild>
            <Link to="/case-studies" className="font-mono text-xs uppercase tracking-widest">
              View Case Study →
            </Link>
          </Button>
        </div>
      </div>

    </div>
  </section>

    {/* SECTION 8: WHY CONSYLION (STORYBOARD PATTERN) */}
    <section className="py-24 bg-white">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="Systemic Paradigm" 
          title="Why Consylion — A Different Standard of Logistics Execution."
          centered={false}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-1 bg-white/5 p-1 border border-white/10">
  {[
  { 
    title: "Infrastructure Model", 
    desc: "We operate logistics infrastructure. The platform, the protocol, the coordination model, and the governance operate as one engineered system.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop",
    icon: <Building size={20} />
  },
  { 
    title: "Digital-Physical Integration", 
    desc: "Platform intelligence and human coordination operate as one layer. Exceptions are managed in real time. Clients see what our team sees.",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop",
    icon: <Cpu size={20} />
  },
  { 
    title: "Institutional Accountability", 
    desc: "Named account managers. Audit-ready documentation. Service Level Agreement-grade response standards. Structured pricing. Consolidated billing. No opaque fees.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop",
    icon: <Users size={20} />
  },
  { 
    title: "Intelligence Layer", 
    desc: "Every shipment generates structured data: clearance timelines, temperature compliance, carrier performance. This intelligence refines corridor execution continuously.",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
    icon: <Zap size={20} />
  },
  { 
    title: "Holdings-Grade Governance", 
    desc: "Consylion Global Logistics Inc. operates as a division of Consylion Holdings Inc. — a structure that provides institutional governance, long-term capital orientation, and corporate permanence across all registered entities, including Consylion Global Logistics Ltd. in Nigeria.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
    icon: <Shield size={20} />
  }
].map((item, idx) => (
    <div key={idx} className="group relative h-[480px] overflow-hidden bg-navy border border-white/5">
      {/* Background Storyboard Image */}
      <img 
        src={item.img} 
        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700 grayscale" 
        alt={item.title} 
      />
      
      {/* Heavy Cinematic Gradient for perfect text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Gold Ambient Border Flash on Hover */}
      <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-colors duration-500 pointer-events-none z-20" />

      {/* Structural Ghost Tracking Number instead of Icon Box */}
      <div className="absolute top-8 right-8 z-10 font-mono text-xs font-bold tracking-widest text-gold/40 group-hover:text-gold transition-colors duration-500">
        {item.icon}
      </div>

      {/* Dynamic Slide-Up Content Block */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500 z-10">
        <h4 className="font-heading text-md font-bold text-white uppercase tracking-wider mb-4 leading-snug">
          {item.title}
        </h4>
        
        <p className="text-white/0 group-hover:text-white/70 font-body text-xs leading-relaxed transition-opacity duration-500 delay-75">
          {item.desc}
        </p>
        {/* Minimal Architecture Accent Line */}
        <div className="h-[2px] w-8 bg-gold mt-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
      </div>
    </div>
  ))}
</div>
    </section>

    {/* SECTION 9: CASE STUDY PREVIEW */}
    <section className="py-24 bg-cream border-t border-divider">
      <div className="container-wide">
        <SectionHeading 
          eyebrow="Verification On Record" 
          title="Execution On Record — Cold Chain Integrity"
          centered={false}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4 items-stretch">
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            <p className="font-heading text-xl font-bold text-gold/90 italic  tracking-wide">
              "A temperature-sensitive shipment requiring continuous 2°C–4°C control across a multi-modal international movement."
            </p>
            <p className="font-body text-navy/80 text-base leading-relaxed">
Consylion executed the full operation — certified origin pickup, continuous ColdChain™ monitoring, pre-arrival Canadian Food Inspection Agency documentation, first-pass clearance, and temperature-controlled last-mile delivery.
            </p>

            <li className="font-body text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-accent mt-0.5">✓</span>Zero Deviations
                    </li>
            <li className="font-body text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-accent mt-0.5">✓</span>100% product integrity.
                    </li>
            <li className="font-body text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-accent mt-0.5">✓</span>Quarterly recurring shipments under a structured Business Account.
                    </li>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="default" asChild><Link to="/case-studies">Read Full Case Study</Link></Button>
              <Button variant="outline" asChild><Link to="/contact">Start Your Shipment</Link></Button>
            </div>
          </div>
          
          <div className="lg:col-span-5 bg-navy text-white p-10 flex flex-col justify-between border border-navy shadow-xl">
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold block mb-1">Metric Result 01</span>
                <span className="font-heading text-2xl font-bold uppercase tracking-wider block">Zero Deviations.</span>
              </div>
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold block mb-1">Metric Result 02</span>
                <span className="font-heading text-2xl font-bold uppercase tracking-wider block">100% Product Integrity.</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold block mb-1">Contract Status</span>
                <p className="text-white/80 font-body text-sm leading-relaxed">Quarterly recurring shipments under a structured Business Account.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* SECTION 10: BUSINESS ACCOUNTS */}
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container-wide">
        <div className="max-w-4xl border border-divider p-12 bg-ivory/20 shadow-sm relative z-10">
          <SectionHeading 
            eyebrow="Enterprise Engagement" 
            title="For Organizations That Operate At Scale"
            centered={false}
          />
          <div className="mt-6 space-y-4 max-w-2xl font-body text-navy/80 text-base leading-relaxed">
            <p className="font-heading text-lg font-bold uppercase text-navy tracking-tight">
              A logistics partnership engineered for institutional supply chains.
            </p>
            <p>
              A Consylion Business Account provides structured pricing, named account management, full platform access, consolidated billing, and a single point of accountability across your entire logistics program.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            <Button variant="default" className="px-8" asChild><Link to="/business-accounts">Open a Business Account</Link></Button>
            <Button variant="outline" className="px-8" asChild><Link to="/contact">Speak to Our Team</Link></Button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block">
          <img src={pic14} alt="Network Architecture" className="w-full h-full object-cover opacity-10 grayscale" />
        </div>
      </div>
    </section>

    {/* SECTION 11: INSIGHTS PREVIEW */}
    <section className="py-24 bg-cream border-t border-divider">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <SectionHeading 
            eyebrow="Intelligence Desk" 
            title="The Consylion Intelligence Desk"
            subtitle="Trade intelligence delivered with institutional depth."
            centered={false}
          />
          <Button variant="outline" asChild><Link to="/insights">View All Insights</Link></Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { tag: "Analysis", title: "Global Trade Corridors 2025: Volume Shifts, Regulatory Trends, and Emerging Risks" },
            { tag: "Technical Guide", title: "Temperature Compliance Across Long-Distance Supply Chains: A Technical Guide" },
            { tag: "Compliance Blueprint", title: "Preparing for Border Agencies: Documentation, Classification, and Clearance Standards" }
          ].map((art, idx) => (
            <div key={idx} className="p-8 bg-white border border-divider shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-64">
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-gold">{art.tag}</span>
              <h4 className="font-heading text-lg font-bold text-navy uppercase tracking-tight mt-4 mb-auto hover:text-gold transition-colors">
                <Link to="/insights">{art.title}</Link>
              </h4>
              <Link to="/insights" className="text-xs font-bold uppercase tracking-wider text-navy flex items-center gap-2 group mt-4">
                Read Article <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION 12: PLATFORM PREVIEW - STORYBOARD PATTERN */}
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="mb-16">
          <SectionHeading 
            eyebrow="Technology Layer" 
            title="Logistics OS™: The Operating System of Trade"
            centered={false}
            light={true}
          />
          <p className="text-white/60 font-body max-w-2xl mt-6 leading-relaxed">
            Consylion Logistics OS™ is a full-stack execution architecture. We have digitised the core layers of global trade—connecting quoting, booking, real-time telemetry, and institutional documentation into a single, accountable environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border border-white/10 bg-white/5">
          {[
            { name: "FreightFlow™", img: pic22, d: "The core engine for global movement. Quote, book, and manage air, ocean, and land freight across every mode with carrier-direct capacity and automated exception handling." },
            { name: "Track™", img: pic15, d: "Beyond simple milestones. Real-time visibility powered by verified GPS data, recalculated ETAs, and direct port-operation feeds for absolute certainty in transit." },
            { name: "ColdChain™", img: pic12, d: "Temperature governance for sensitive cargo. Continuous 15-minute logging, immediate deviation alerts, and automated compliance documentation for CFIA and CBSA standards." },
          ].map((m, idx) => (
            <div key={idx} className="group relative h-[500px] overflow-hidden bg-navy border-x border-white/5">
              <img src={m.img} className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt={m.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                <div className="w-10 h-10 bg-gold/10 flex items-center justify-center mb-6 border border-gold/30">
                  <Cpu className="text-gold" size={20} />
                </div>
                <h3 className="text-white font-heading text-3xl font-bold mb-4">{m.name}</h3>
                <p className="text-white/0 group-hover:text-white/80 font-body text-sm leading-relaxed transition-opacity duration-500 delay-100">
                  {m.d}
                </p>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <Link to="/platform" className="text-gold text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                     Deploy Module <ArrowRight size={14} />
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between p-8 bg-white/5 border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
             <div className="hidden sm:block p-3 bg-gold/20 rounded-full">
                <Shield className="text-gold" size={24} />
             </div>
             <div>
                <p className="text-white font-bold">Docs™ Integration</p>
                <p className="text-white/50 text-xs">Every shipment generates a structured, audit-ready digital archive.</p>
             </div>
          </div>
          <Button variant="hero-outline" asChild><Link to="/platform">Explore Full OS Architecture</Link></Button>
        </div>
      </div>
    </section>

    {/* SECTION 13: INSTITUTIONAL STANDARDS */}
    <section className="py-32 bg-cream border-t border-divider">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <SectionHeading 
              eyebrow="The Standard" 
              title="Built for Permanent Institutional Work"
              centered={false}
            />
            <Link to="/about" className="text-navy font-bold flex items-center gap-4 group mb-4">
              Our Governance Protocol <div className="w-12 h-12 bg-gold flex items-center justify-center group-hover:bg-navy group-hover:text-gold transition-colors"><ArrowRight /></div>
            </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { img: "https://images.unsplash.com/photo-1539186607619-df476afe6ff1?q=80&w=600&auto=format&fit=crop", title: "Engineered Flow", body: "We move beyond transaction-based shipping to provide a unified execution architecture for modern enterprise." },
            { img: "https://images.unsplash.com/photo-1580795478762-1f6b61f2fae7?q=80&w=600&auto=format&fit=crop", title: "Customs Advisory", body: "Our intelligence layer refines corridor execution, ensuring documentation is audit-ready and correctly filed the first time." },
            { img: pic21, title: "Risk Governance", body: "Consylion operates under institutional governance, providing long-term capital orientation and corporate permanence." },
          ].map((item, i) => (
            <div key={i} className="space-y-6 group">
              <div className="overflow-hidden border border-navy/5">
                <img src={item.img} className="w-full h-72 object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} />
              </div>
              <h4 className="font-heading text-2xl font-bold text-navy uppercase tracking-tighter">{item.title}</h4>
              <p className="text-navy/70 font-body leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION 14: FINAL CALL TO ACTION */}
    <section className="relative h-[85vh] flex items-center justify-center text-center">
      <img src={pic1} alt="Lanes Execution Map" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy/95 backdrop-blur-sm" />
      <div className="relative z-10 max-w-4xl px-6">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">READY TO MOVE</p>
        <h2 className="text-white font-heading text-4xl md:text-6xl font-bold mb-6">The infrastructure is ready. Is your supply chain using it?</h2>
        <p className="text-white/75 font-body text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
          Consylion is not a vendor you engage for a shipment. It is the infrastructure you build your logistics program on — platform, protocol, people, and institutional standard.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="hero" size="xl" asChild className="px-8">
            <Link to="/contact?type=quote">Get a Quote</Link>
          </Button>
          <Button variant="hero-outline" size="xl" asChild className="px-8">
            <Link to="/business-accounts">Open Business Account</Link>
          </Button>
          <Button variant="hero-outline" size="xl" asChild className="px-8 border-gold text-gold hover:bg-gold/10">
            <Link to="/platform">Request Platform Access</Link>
          </Button>
          <Button variant="hero-outline" size="xl" asChild className="px-8">
            <Link to="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

const CorridorScale = () => {
  // Manage interactive active module states for the capability presentation
  const [activeModule, setActiveModule] = useState<number>(0);

  const modules = [
    { 
      label: "Air Freight", 
      value: "Consolidated and full-charter; IATA-certified origin handling; cold-chain air options.",
      standard:"Pre-arrival Canada Border Services Agency filing; Track™ visibility from acceptance to delivery",
      icon: <Plane size={18} />
    },
    { 
      label: "Ocean Freight", 
      value: "Full Container Load and Less than Container Load; all major port operations; Bill of Lading management",
      standard:"Container tracking via Track™; inland coordination to final delivery point",
      icon: <Ship size={18} />
    },
    { 
      label: "Cold Chain", 
      value: "Continuous 15-minute monitoring; Canadian Food Inspection Agency and Canada Border Services Agency documentation auto-generated",
      standard:"Zero-deviation target; threshold alerts; full temperature archive",
      icon: <Thermometer size={18} />
    },
    { 
      label: "Customs and Trade", 
      value: "Dual-corridor brokerage; Harmonized System code classification; denied-party screening.",
      standard:"98%+ first-pass clearance; pre-arrival filing standard",
      icon: <ShieldAlert size={18} />
    },
    { 
      label: "Warehousing", 
      value: "Origin consolidation; warehouse receipt; pick, pack, cross-dock.",
      standard:"Inventory visibility via Connect™; full Docs™ integration",
      icon: <Warehouse size={18} />
    },
    {
      label: "Last-Mile",
      value: "National coverage; cold-chain options; scheduled delivery",
      standard:"Proof of delivery captured and archived in Docs™ within minutes of confirmation",
      icon: <Truck size={18} />
    },
  ];

  return (
    <section className="relative py-32 bg-white overflow-hidden border-b border-divider">
      {/* Structural Ghost Watermark */}
      <div className="absolute right-12 bottom-6 font-heading text-[10vw] font-black text-navy/[0.015] tracking-tighter select-none pointer-events-none uppercase font-mono">
        CORRIDOR // SCALABILITY
      </div>

      <div className="container-wide relative z-10">
        
        {/* Top Segment: Content & Asymmetric Side-by-Side Image Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading 
              eyebrow="Corridor Scale" 
              title="Built for Complexity. Ready for Any Corridor."
              centered={false}
            />
            <div className="space-y-4 font-body text-navy/80 text-base leading-relaxed max-w-xl">
              <p>
                Our infrastructure is engineered for environments where precision, compliance, and visibility determine outcomes.
              </p>
              <p>
                Our operating model supports any origin, any destination, across air, ocean, cold chain, and last-mile networks — 
                with institutional-grade execution at every stage. We built for complexity so we could operate anywhere. The
infrastructure is proven. The scalability is inherent.
              </p>
            </div>
          </div>

          {/* High-Status Dual Corridor Banner Container */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 items-stretch bg-cream border border-divider shadow-xl overflow-hidden min-h-[220px]">
            <div className="sm:col-span-4 relative min-h-[150px] bg-navy overflow-hidden">
              <img 
                src={pic5} 
                alt="Trade corridor global infrastructure" 
                className="w-full h-full object-cover opacity-60 grayscale" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-cream/10" />
            </div>
            <div className="sm:col-span-8 p-8 flex flex-col justify-center space-y-3">
              <div className="flex items-center gap-3">
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Nigeria Origin Presence — Consylion Global Logistics Ltd.
                </h4>
              </div>
              <p className="font-body text-navy/70 text-xs leading-relaxed">
                Consylion Global Logistics Inc. (Canada) and its Nigerian subsidiary Consylion Global Logistics Ltd. provide permanent, locally governed operations on both ends of the Nigeria–Canada trade corridor — delivering freight forwarding, customs clearing, warehousing, and last-mile execution with institutional-grade precision at origin and destination.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Segment: Interactive Capability Architecture */}
        <div className="border-t border-navy/20 pt-8">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs uppercase text-navy/60 tracking-widest">
              [ Operational Architecture Capabilities ]
            </span>
            <span className="font-mono text-[10px] uppercase text-gold tracking-widest hidden sm:block">
              Select Modules to Inspect Core Systems
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Left Stack Selectors (Updated to handle icons) */}
            <div className="lg:col-span-5 space-y-2">
              {modules.map((row, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveModule(idx)}
                  className={`w-full text-left p-5 transition-all duration-300 flex items-center justify-between border-l-2 font-heading ${
                    activeModule === idx
                      ? "bg-cream border-gold text-navy pl-8 shadow-xs"
                      : "bg-transparent border-transparent text-navy/50 hover:text-navy hover:bg-cream/40"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`transition-colors duration-300 ${activeModule === idx ? "text-gold" : "text-navy/40"}`}>
                      {row.icon}
                    </span>
                    <span className="uppercase text-xs font-bold tracking-widest">{row.label}</span>
                  </div>
                  <span className={`font-mono text-xs transition-transform duration-300 ${activeModule === idx ? "text-gold rotate-90" : "text-navy/30"}`}>
                    →
                  </span>
                </button>
              ))}
            </div>

            {/* Micro Dynamic Details Display Box */}
            <div className="lg:col-span-7 bg-cream/30 border border-divider p-8 min-h-[340px] flex flex-col justify-between relative overflow-hidden">
              {/* Dynamic Icon Silhouette Watermark */}
              <div className="absolute right-6 bottom-6 text-navy/[0.02] scale-[6] select-none pointer-events-none transform origin-bottom-right transition-all duration-500">
                {modules[activeModule].icon}
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-2 text-gold">
                  {modules[activeModule].icon}
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] block">
                    Active Operational Scope // Architecture
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-navy font-medium italic border-b border-divider pb-4">
                  {modules[activeModule].label}
                </h3>
                <p className="text-navy/80 font-mono text-sm leading-relaxed pt-2">
                  {modules[activeModule].value}
                </p>
                <p className="font-mono italic text-gold/90 text-sm leading-relaxed pt-2">
                  {modules[activeModule].standard}
                </p>
              </div>

              <div className="pt-6 border-t border-divider/60 flex items-center justify-between font-mono text-[10px] text-navy/40 uppercase tracking-widest relative z-10">
                <span>System Verified // Institutional Standard</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};


export default Index;