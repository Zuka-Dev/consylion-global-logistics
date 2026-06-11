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
  Plane,
  ShipIcon,
  Snowflake,
  File,
  Plug,
  DollarSign
} from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

// Asset Imports
import heroImg from "@/assets/hero-terminal.jpg";
import vid1 from "@/assets/vid1.mp4";
import pic1 from "@/assets/pic1.png";
import pic4 from "@/assets/pic4.png";
import pic5 from "@/assets/pic5.png";
import pic8 from "@/assets/pic8.png";
import pic15 from "@/assets/pic15.png";
import pic12 from "@/assets/pic12.png";
import pic14 from "@/assets/pic14.png";
import pic21 from "@/assets/pic21.png";
import pic20 from "@/assets/pic20.png";
import pic22 from "@/assets/pic22.png";
import { useState } from "react";
import CorridorScale from "@/components/CorridorScale";
import ConsylionStandardSection from "@/components/ConsylionStandardSection";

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
    <section className="relative h-[auto] py-20 flex items-center justify-start overflow-hidden">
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
              No handoffs | No fragmentation | No uncertainty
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
    <ConsylionStandardSection />

    {/* SECTION 4: GLOBAL OPERATING FOOTPRINT */}
    <CorridorScale />

    {/* SECTION 5: FOUR INTEGRATED CAPABILITIES (STORYBOARD PATTERN) */}
    <section className="py-24 bg-cream border-t border-divider">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="What We Do" 
          title="Four Integrated Capabilities"
          centered={false}
        />
      </div>
      <div className="grid grid-cols-1 xl:flex xl:flex-row w-full relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-navy">
  {[
    { 
      img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop", 
      title: "Freight Execution", 
      desc: "Air, ocean, and land freight managed as a complete movement — booking, carrier coordination, documentation, and exception handling. One operator. Full accountability.",
      clipClass: "xl:[clip-path:polygon(0_0,_100%_0,_82%_100%,_0%_100%)]"
    },
    { 
      img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
      title: "Trade Intelligence", 
      desc: "Customs advisory, Harmonized System code classification, duty optimization, denied-party screening, and regulatory intelligence. Delivered by specialists with operational depth on this corridor.",
      clipClass: "xl:[clip-path:polygon(18%_0,_100%_0,_82%_100%,_0%_100%)] xl:-ml-[5.1%]"
    },
    { 
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop", 
      title: "Platform Infrastructure", 
      desc: "The Consylion Logistics OS™ — six integrated modules providing quoting, tracking, cold chain monitoring, document management, Enterprise Resource Planning and Warehouse Management System integration, and consolidated billing in one interface.",
      clipClass: "xl:[clip-path:polygon(18%_0,_100%_0,_82%_100%,_0%_100%)] xl:-ml-[5.1%]"
    },
    { 
      img: pic20, 
      title: "Delivery Orchestration", 
      desc: "From port clearance to final delivery — national carrier network, cold chain continuity, proof of delivery capture, and full shipment archive in one platform record.",
      clipClass: "xl:[clip-path:polygon(18%_0,_100%_0,_100%_100%,_0%_100%)] xl:-ml-[5.1%]"
    },
  ].map((item, i) => (
    <motion.div 
      key={i} 
      className={`group border-l-2 border-l-gold rounded-l-lg relative h-[480px] xl:h-[550px] xl:flex-1 overflow-hidden transition-all duration-700 hover:z-30 [perspective:1200px] ${item.clipClass}`}
    >
      {/* 3D FLIP TRACKER LAYER */}
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        
        {/* ========================================================= */}
        {/* FRONT FACE: Title & Image Layer                           */}
        {/* ========================================================= */}
        <div className="absolute inset-0 [backface-visibility:hidden] overflow-hidden p-8 xl:p-12 pb-16 flex flex-col justify-end items-center text-center">
          {/* Background Asset Image Layer — Grayscale Removed */}
          <img 
            src={item.img} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-1000 pointer-events-none" 
            alt={item.title} 
          />
          
          {/* Deep Ambient Gradient Contrast Shading Shield */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/50 to-transparent z-10" />
          
          {/* Structural Line Dividers */}
          <div className="absolute inset-0 border-r border-white/10 hidden xl:block z-20 pointer-events-none" />

          {/* Centered Structural Text Block forced to exactly 3/4 layout height */}
          <div className="w-full h-16 flex flex-col justify-center items-start mb-4 relative z-20">
            <h3 className="text-white  font-heading text-lg xl:text-xl font-bold uppercase tracking-widest leading-snug max-w-[85%]">
              {item.title}
            </h3>
            {/* Centered Decorative Gold Accent Line */}
            <div className="h-[2px] w-12 bg-gold/60 mt-3" />
          </div>
        </div>

        {/* ========================================================= */}
        {/* BACK FACE: Description revealed on 3D Hover Flip          */}
        {/* ========================================================= */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-navy-light border border-gold/30 p-8 xl:p-12 flex flex-col justify-center items-center text-center z-20">
          <div className="w-full h-16 flex flex-col justify-center items-center mb-4">
            <h4 className="text-gold font-heading text-xs uppercase tracking-widest font-mono">
              Core Architecture
            </h4>
          </div>
          
          <div className="max-w-[90%]">
            <p className="text-white/90 font-body text-xs xl:text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>

          <div className="h-[2px] w-8 bg-gold/30 mt-6" />
        </div>

      </div>
    </motion.div>
  ))}
</div>
    </section>
 {/* SECTION 12: PLATFORM PREVIEW - STORYBOARD PATTERN */}
<section className="py-24 bg-navy relative overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
  
  <div className="container-wide relative z-10">
    <div className="mb-16">
      <SectionHeading 
        eyebrow="Technology Layer" 
        title="Logistics OS™: The Operating System of Trade"
        centered={false}
        light={true}
      />
      <p className="text-white/60 font-body max-w-2xl mt-6 leading-relaxed">
        The Consylion Logistics OS™ is the operational backbone of every shipment we manage. It is a full-stack logistics operating system connecting every stage of the supply chain into one intelligent workflow.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        {icon:<ShipIcon size={20} />, name: "FreightFlow™", img: pic22, d: "The core engine for global movement. Quote, book, and manage freight across every mode with pre-agreed rate frameworks for account holders and automated document initiation." },
        {icon:<Cpu size={20} />, name: "Track™", img: pic15, d: "Beyond simple milestones. Real-time visibility powered by verified milestones, Estimated Time of Arrival recalculation, customs status tracking, and automated exception alerts." },
        {icon:<Thermometer size={20} />, name: "ColdChain™", img: pic8, d: "Temperature governance for sensitive cargo. Continuous 15-minute logging, immediate deviation alerts, and automated compliance documentation for Canadian Food Inspection Agency and Canada Border Services Agency standards." },
        {icon:<File size={20} />, name: "Docs™", img: "https://images.unsplash.com/photo-1634638022845-1ab614a94128?q=80&w=764&auto=format&fit=crop", d: "Document infrastructure layer. Automated generation, structural version control, a fully audited digital archive, and shareable operational links for customs brokers and international regulators." },
        {icon:<Plug size={20} />, name: "Connect™", img: pic12, d: "Enterprise Resource Planning and Warehouse Management System integrations handled through unified Application Programming Interfaces and event webhooks. Includes pre-built software modules and a developer sandbox." },
        {icon:<DollarSign size={20} />, name: "Billing™", img: "https://images.unsplash.com/photo-1649209979970-f01d950cc5ed?q=80&w=1041&auto=format&fit=crop", d: "Consolidated invoicing management structured by cost centre, shipping period, or transit mode. Built-in dispute tracking mechanisms and automated Application Programming Interface ledger reconciliation." },
      ].map((m, idx) => (
        <motion.div 
          key={idx} 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.05 }}
          className="w-full h-[500px] [perspective:1200px] group"
        >
          {/* ========================================================= */}
          {/* 3D FLIP CONTAINER                                         */}
          {/* ========================================================= */}
          <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            
            {/* --------------------------------------------------------- */}
            {/* FRONT FACE: Locked structural alignment at 3/4 height      */}
            {/* --------------------------------------------------------- */}
            <div className="absolute inset-0 [backface-visibility:hidden] bg-navy border border-white/5 overflow-hidden p-10 flex flex-col justify-end">
              <img 
                src={m.img} 
                className="absolute inset-0 w-full h-full object-cover opacity-40 " 
                alt={m.name} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/20 to-transparent opacity-95" />
              
              {/* Layout Content wrapper forced to take up exactly the bottom 1/4th, 
                  leaving everything aligned perfectly at the 3/4ths height line above it */}
              <div className="relative z-10 h-[120px] flex flex-col justify-between w-full">
                {/* Micro Tech Branding Badge */}
                <div className="w-10 h-10 bg-gold flex items-center justify-center border border-gold/30 shrink-0">
                  {m.icon}
                </div>
                
                {/* Module Header Title */}
                <div className="w-full h-14 flex flex-col justify-end">
                  <h3 className="text-white font-heading text-3xl font-bold uppercase tracking-wider line-clamp-1">
                    {m.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* --------------------------------------------------------- */}
            {/* BACK FACE: Revealed cleanly on flip                       */}
            {/* --------------------------------------------------------- */}
            <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-navy-light/90 border border-gold/40 p-10 flex flex-col justify-between backdrop-blur-md z-20">
              {/* Geometric subtle detail overlay for premium look */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
              
              {/* Back Top Header Tracking Line */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h4 className="text-white/40 font-mono text-xs uppercase tracking-widest">System Overview</h4>
                <div className="text-gold">{m.icon}</div>
              </div>

              {/* Description (m.d) - Full un-clipped paragraph flow */}
              <div className="flex-1 flex items-center py-6">
                <p className="text-white/90 font-body text-sm leading-relaxed">
                  {m.d}
                </p>
              </div>
              
              {/* Footer CTA Trigger Block */}
              <div className="pt-4 border-t border-white/5">
                <Link to="/platform" className="text-gold text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2 hover:text-white transition-colors">
                  Deploy Module <ArrowRight size={14} />
                </Link>
              </div>
            </div>

          </div>
        </motion.div>
      ))}
    </div>

    {/* Platform summary bar */}
    <div className="mt-12 flex flex-col md:flex-row items-center justify-between p-8 bg-white/5 border border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-6 mb-6 md:mb-0">
        <div className="hidden sm:block p-3 bg-gold/20 rounded-full">
          <Shield className="text-gold" size={24} />
        </div>
        <div>
          <p className="text-white font-bold">One Platform. Every Shipment. Full Visibility.</p>
          <p className="text-white/50 text-xs">The operational backbone connecting every stage of your supply chain into one intelligent workflow.</p>
        </div>
      </div>
      <Button variant="hero-outline" asChild><Link to="/platform">Explore The Platform</Link></Button>
      <Button variant="hero-outline" asChild><Link to="/contact">Request Demo</Link></Button>
    </div>
  </div>
</section>

    {/* SECTION 6: INTEGRATED SERVICE LINES */}
<section className="py-24 bg-white relative overflow-hidden text-navy">
  {/* Custom Design Lattice: Interconnected micro-dots and thin vector grid lines */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#C59B27_1px,transparent_1px),linear-gradient(to_bottom,#C59B27_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.1] pointer-events-none" />
  <div className="absolute inset-0 bg-[radial-gradient(#C59B27_1.5px,transparent_1.5px)] bg-[size:4rem_4rem] bg-[position:0_0] opacity-[0.5] pointer-events-none" />
  
  <div className="container-wide relative z-10 w-full">
    <div className="flex flex-col gap-4 w-full">
      
      {/* ========================================================= */}
      {/* ROW 1: Heading Narrative (Expanded Width) + 2 Service Cards */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 w-full items-stretch">
        
        {/* Left Box: Transparent Background taking more layout width (xl:col-span-6) */}
        <div className="xl:col-span-6 border border-navy/10 rounded-2xl p-8 xl:p-12 flex flex-col justify-center space-y-6 bg-transparent">
          <SectionHeading 
            eyebrow="Integrated Service Lines" 
            title="Full-Spectrum Logistics. One Operator. No Gaps."
            centered={false}
            light={false} 
          />
          <p className="text-navy/70 text-sm xl:text-base font-body leading-relaxed max-w-xl">
            Consylion unites global transit frameworks, secure dual-corridor brokerage compliance, and strict temperature monitoring into a unified operating footprint. We eliminate multi-vendor friction to engineer complete chain accountability.
          </p>
        </div>

        {/* Card 1: Air Freight (xl:col-span-3) */}
        <Link 
          to="/services" 
          className="group relative h-[450px] xl:h-auto xl:min-h-[480px] xl:col-span-3 overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10"
        >
          <img src="https://images.unsplash.com/photo-1601901407385-b41051a01b7d?q=80&w=500&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Air Freight" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><Plane size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Time-Critical</p>
            </div>
            
            {/* Height-locked text container forces vertical alignment across sibling cards */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Air Freight
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                Consolidated and charter; certified origin handling; cold-chain air; pre-arrival customs filing.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

        {/* Card 2: Ocean Freight (xl:col-span-3) */}
        <Link 
          to="/services" 
          className="group relative h-[450px] xl:h-auto xl:min-h-[480px] xl:col-span-3 overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10 md:col-span-2 xl:col-span-3"
        >
          <img src="https://images.unsplash.com/photo-1670121180530-cfcba4438038?q=80&w=500&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Ocean Freight" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><Ship size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Global Volume</p>
            </div>
            
            {/* Height-locked text container forces vertical alignment across sibling cards */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Ocean Freight
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                Full Container Load and Less than Container Load; port operations; Bill of Lading management; inland coordination.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

      </div>

      {/* ========================================================= */}
      {/* ROW 2: Remaining 4 Cards (Perfectly Aligned Baseline)     */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
        
        {/* Card 3: Customs and Trade */}
        <Link 
          to="/services" 
          className="group relative h-[420px] overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10"
        >
          <img src="https://images.unsplash.com/photo-1713859272766-76751031af78?q=80&w=1974&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Customs and Trade" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><FileText size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Compliance</p>
            </div>
            
            {/* Fixed height boundary wrapper matches row elements across alternative trees */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Customs & Trade
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                Dual-corridor brokerage; Harmonized System code classification; duty optimization; 98%+ first-pass clearance.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

        {/* Card 4: Warehousing */}
        <Link 
          to="/services" 
          className="group relative h-[420px] overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10"
        >
          <img src="https://images.unsplash.com/photo-1672552226686-17ae189fbf2c?q=80&w=500&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Warehousing" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><Warehouse size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Coordination</p>
            </div>
            
            {/* Fixed height boundary wrapper matches row elements across alternative trees */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Warehousing
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                Origin consolidation; warehouse receipt; pick, pack, cross-dock; distribution.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

        {/* Card 5: Cold Chain */}
        <Link 
          to="/services" 
          className="group relative h-[420px] overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10"
        >
          <img src="https://plus.unsplash.com/premium_photo-1764099530464-a1f933e98b08?q=80&w=500&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Cold Chain" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><Thermometer size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Temperature Integrity</p>
            </div>
            
            {/* Fixed height boundary wrapper matches row elements across alternative trees */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Cold Chain
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                Certified origin; 1,300 data points per transit; Canadian Food Inspection Agency and Canada Border Services Agency compliant; zero-deviation standard.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

        {/* Card 6: Last-Mile */}
        <Link 
          to="/services" 
          className="group relative h-[420px] overflow-hidden bg-navy rounded-2xl flex flex-col justify-end p-8 transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-xl border border-navy/10"
        >
          <img src={pic20} className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[1000s] pointer-events-none" alt="Last-Mile" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 z-10" />
          
          <div className="relative z-20 flex flex-col w-full text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gold"><Truck size={22} /></span>
              <p className="text-gold font-mono text-[10px] uppercase tracking-[0.25em] font-bold">Final Delivery</p>
            </div>
            
            {/* Fixed height boundary wrapper matches row elements across alternative trees */}
            <div className="h-[150px] flex flex-col justify-start">
              <h3 className="font-heading text-xl xl:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Last-Mile
              </h3>
              <p className="text-white/70 font-body text-xs xl:text-sm leading-relaxed line-clamp-4">
                National coverage; cold-chain options; proof of delivery archived in Docs™ for institutional accountability.
              </p>
            </div>
            
            <div className="pt-2">
              <span className="text-gold/90 group-hover:text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                Explore Service <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
          <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-500 rounded-2xl pointer-events-none z-30" />
        </Link>

      </div>
    </div>
  </div>
</section>

    {/* SECTION 8: WHY CONSYLION (STORYBOARD PATTERN) */}
    <section className="py-24 bg-white">
  <div className="container-wide mb-12">
    <SectionHeading 
      eyebrow="Why Consylion" 
      title="A Different Standard of Logistics Execution."
      centered={false}
    />
  </div>
 <div className="flex flex-wrap justify-center gap-1 bg-white/5 p-1 border border-white/10">
  {[
    { 
      title: "Infrastructure Model", 
      desc: "We operate logistics infrastructure. The platform, the protocol, the coordination model, and the governance operate as one engineered system.",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop",
      icon: <Building size={24} />
    },
    { 
      title: "Digital-Physical Integration", 
      desc: "Platform intelligence and human coordination operate as one layer. Exceptions are managed in real time. Clients see what our team sees.",
      img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop",
      icon: <Cpu size={24} />
    },
    { 
      title: "Institutional Accountability", 
      desc: "Named account managers. Audit-ready documentation. Service Level Agreement-grade response standards. Structured pricing. Consolidated billing. No opaque fees.",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop",
      icon: <Users size={24} />
    },
    { 
      title: "Intelligence Layer", 
      desc: "Every shipment generates structured data: clearance timelines, temperature compliance, carrier performance. This intelligence refines corridor execution continuously.",
      img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
      icon: <Zap size={24} />
    },
    { 
      title: "Holdings-Grade Governance", 
      desc: "Operating as a division of Consylion Holdings Inc. provides institutional oversight and long-term capital direction. This framework ensures absolute operational stability and permanence across all registered global entities.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
      icon: <Shield size={24} />
    }
  ].map((item, idx) => (
    <motion.div 
      key={idx} 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      className="group relative h-[480px] overflow-hidden bg-navy border border-white/5 w-full md:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]"
    >
      <img 
        src={item.img} 
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700" 
        alt={item.title} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-colors duration-500 pointer-events-none z-20" />

      {/* Unified Content Box: Elevated together on hover to preserve horizontal alignment consistency */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-[130px] group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
        
        {/* SIDE-BY-SIDE ICON & TITLE CONTAINER WITH INCREASED FONT SCALE */}
        <div className="flex items-center gap-4 w-full min-h-[64px] mb-2 shrink-0">
          <div className="text-gold shrink-0 transition-transform duration-500 group-hover:scale-110">
            {item.icon}
          </div>
          <h4 className="font-heading text-xl xl:text-2xl font-bold text-white uppercase tracking-wider line-clamp-2 leading-tight">
            {item.title}
          </h4>
        </div>

        {/* DEMARKATING HORIZONTAL RULE LINE */}
        {/* Sits right beneath the header row and opens up visually on layout focus */}
        <hr className="border-t border-gold/40 my-4 w-full origin-left transform scale-x-75 group-hover:scale-x-100 transition-transform duration-500 shrink-0" />

        {/* DESCRIPTION CONTENT LAYER */}
        <div className="w-full min-h-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          <p className="text-white/80 font-body text-xs xl:text-sm leading-relaxed">
            {item.desc}
          </p>
        </div>

      </div>
    </motion.div>
  ))}
</div>
</section>

    {/* SECTION 7: OPERATIONAL VISIBILITY (VIDEO) */}
    {/* SECTION 7: OPERATIONAL VISIBILITY (VIDEO) */}
    <section className="relative py-32 bg-navy overflow-hidden">
     

      <div className="container-wide relative z-10 flex items-center justify-center">
        
        {/* Full-Width Video Housing (No Side Copy, Maximized Display Architecture) */}
        <div className="w-full max-w-6xl relative flex items-center justify-center bg-black/40 border border-white/10 p-2 shadow-2xl group min-h-[400px] md:min-h-[550px]">
          
          {/* Subtle Tech Sight-lines Framing the Video */}
          <div className="absolute top-0 left-0 border-t border-l border-gold/30 w-8 h-8 pointer-events-none m-4" />
          <div className="absolute bottom-0 right-0 border-b border-r border-gold/30 w-8 h-8 pointer-events-none m-4" />
          
          {/* object-contain completely stops the asset from cropping */}
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full max-h-[600px] object-contain opacity-70 group-hover:opacity-95 transition-opacity duration-700"
          >
            <source src={vid1} type="video/mp4" />
          </video>

          
          
        </div>

      </div>
    </section>
    

    {/* SECTION 9: CASE STUDY PREVIEW */}
    <section className="py-24 bg-cream border-t border-divider">
      <div className="container-wide">
        <SectionHeading 
          eyebrow="Execution On Record" 
          title="Cold Chain Integrity"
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
            { tag: "Trade Strategy", title: "Global Trade Corridors 2025: Volume Shifts, Regulatory Trends, and Emerging Risks" },
            { tag: "Cold Chain", title: "Temperature Compliance Across Long-Distance Supply Chains: A Technical Guide" },
            { tag: "Import Readiness", title: "Preparing for Border Agencies: Documentation, Classification, and Clearance Standards" }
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




export default Index;