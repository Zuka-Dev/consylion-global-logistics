import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ShieldCheck, Globe, Scale, Fingerprint, Zap, Landmark, ArrowRight, Eye, Activity, Layers } from "lucide-react";

// Asset Imports
import aboutHero from "@/assets/about-hero.jpg";
import globalRoutes from "@/assets/global-routes.jpg";
import pic1 from "@/assets/pic1.png"; // Used for Canadian Governance
import pic2 from "@/assets/pic2.png"; // Used for Nigerian Operations
import pic17 from "@/assets/pic17.png";
import pic6 from "@/assets/pic6.png";
import pic7 from "@/assets/pic7.png";
import pic16 from "@/assets/pic16.png";
import pic23 from "@/assets/pic23.png";
import pic19 from "@/assets/pic19.png";
import pic18 from "@/assets/pic18.png";
import SectionHeading from "@/components/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
const values = [
  {img:pic17, name: "Precision", meaning: "Every document, milestone, and temperature log must be correct the first time.", icon: Fingerprint },
  {img:"https://images.unsplash.com/photo-1593487063876-6814c04c665c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name: "Visibility", meaning: "Clients see what we see — in real time, without delay or interpretation.", icon: Globe },
  { img:"https://ceriusexecutives.com/wp-content/uploads/2020/10/Accountability-In-The-Workplace-1920x1280.jpg",name: "Accountability", meaning: "Named responsibility for every account, every shipment, every outcome.", icon: ShieldCheck },
  { img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDKZ43DtvY_vgjoogF9MobWowxKnsgibtQ1w&s",name: "Integrity", meaning: "Compliance is not optional. Documentation is not negotiable.", icon: Scale },
  { img:pic19,name: "Scalability", meaning: "Infrastructure must grow without compromising quality.", icon: Zap },
  { img:pic16,name: "Permanence", meaning: "We build systems designed to last, not temporary solutions.", icon: Landmark },
];
const items = [
    { title: "A Unified Operating System", desc: "Consolidating fragmented logistical networks, multi-modal workflows, and system data into a single, highly accountable environment." },
    { title: "Institutional-Grade Governance", desc: "Rigorous corporate oversight, regulatory alignment, and risk mitigation strategies tailored for complex enterprise supply chains." },
    { title: "Corridor-Level Intelligence", desc: "Deep operational insight, localized trade infrastructure networks, and strategic presence on critical international trade lanes." },
    { title: "Digital-Physical Integration", desc: "Bridging real-world field logistics directly with core application layers using enterprise-grade sensors and software frameworks." },
    { title: "Zero-Deviation Cold Chain", desc: "Continuous 15-minute climate logs, immediate threshold warnings, and automated environmental reporting for sensitive cargo." },
    { title: "98%+ First-Pass Customs Clearance", desc: "Accelerated international import and export workflows leveraging meticulous pre-arrival document filing and classification architecture." },
    { title: "Audit-Ready Documentation", desc: "Instantly generated, structural version-controlled document repositories accessible for compliance brokers and corporate regulators." },
    { title: "Named Accountability", desc: "Complete transparency with verified ownership metrics tracking every shipment stage, event milestone, and physical handoff." }
  ];
const pillars = [
  { 
    name: "Platform Architecture", 
    desc: "The Consylion Logistics OS™ is the backbone — connecting quoting, booking, customs, cold chain, documentation, and billing into one intelligent workflow." 
  },
  { 
    name: "Operational Coordination", 
    desc: "Our coordination teams operate in real time, managing exceptions, validating milestones, and ensuring institutional standards." 
  },
  { 
    name: "Governance and Accountability", 
    desc: "Every business account has a named logistics professional. Every shipment has a complete audit trail. Every document is version-controlled." 
  },
];

const About = () => (
  <Layout>
    {/* HERO SECTION - LEFT ALIGNED */}
    <section className="relative min-h-[70vh] flex items-center justify-start overflow-hidden">
      <img 
        src={aboutHero} 
        alt="Consylion Executive Boardroom" 
        className="absolute inset-0 h-full w-full object-cover" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
      
      <div className="relative z-10 container-wide py-20 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl text-left flex flex-col items-start"
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-4">
            The Institution Behind the Infrastructure
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            We Orchestrate <br />
            <span className="italic text-gold/90">Global Trade.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-4xl mb-4">
Consylion Global Logistics™ is the trade execution infrastructure company built for the world’s most complex and strategically significant supply chains. We operate at the intersection of logistics execution, digital systems engineering, and corridor-level intelligence — delivering a unified operating model that replaces fragmentation with orchestration          </p>
         <p className=" border-l border-gold/40 pl-4 font-mono font-bold text-sm italic text-gold/90 tracking-wider mb-8">
              "Our mandate is not to move freight.<br/>{" "} Our mandate is to run the system that moves global trade."
            </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-gold text-navy hover:bg-white rounded-none px-8 h-14 font-bold" asChild>
              <Link to="/platform">Explore the Platform</Link>
            </Button>
            <Button variant="outline" className="text-white border-white/20 hover:bg-white hover:text-navy rounded-none px-8 h-14 font-bold" asChild>
              <Link to="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* WHO WE ARE */}
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow text-gold mb-4">Infrastructure, Not Improvisation</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy mb-6">
              A Global Logistics Infrastructure Company.
            </h2>
            <p className="font-body text-charcoal/70 leading-relaxed mb-6">
              Consylion was founded on a simple premise: global trade requires infrastructure, not improvisation. We built a coherent, engineered, institutional-grade operating system that governs every stage of the shipment lifecycle.
            </p>
            
          </motion.div>

          <motion.div 
            className="bg-ivory p-8 md:p-12 border border-divider shadow-xl"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-xs font-bold text-navy uppercase tracking-widest mb-6">Our Infrastructure Integrates:</h3>
            <ul className="space-y-4">
              {[
                "Freight execution across air, ocean, and land",
                "Customs and regulatory coordination",
                "Temperature-controlled logistics",
                "Documentation and compliance",
                "Last-mile delivery",
                "Enterprise Resource Planning and Warehouse Management System integration",
                "Financial governance and cost control"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 font-body text-sm text-charcoal/80">
                  <ShieldCheck className="text-gold shrink-0" size={18} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-divider">
              <p className="font-heading text-xs font-bold text-gold uppercase tracking-tighter">Powered By Consylion Logistics OS™</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* PURPOSE BANNER */}
    <section className="relative py-32 bg-navy text-white overflow-hidden border-t border-divider">
      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: The Purpose Manifesto Statement */}
          <div className="lg:col-span-5 space-y-8 sticky top-32">
            <div className="space-y-3">
              <span className="font-mono text-xs text-gold uppercase tracking-[0.3em] block">
                Our Purpose
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
                To Raise the <br />
                Global Standard of <br />
                <span className="text-gold">Logistics Execution.</span>
              </h2>
            </div>

            <div className="space-y-4 font-body text-white/70 text-sm leading-relaxed border-l border-white/10 pl-6 py-2">
              <p>
                Global supply chains are becoming more regulated, more temperature-sensitive, more compliance-driven, and more operationally complex. Yet the logistics industry remains fragmented, inconsistent, and dependent on manual processes. Consylion exists to close that gap — permanently.
              </p>
            </div>

            {/* Custom Signature Editorial Block containing the exact first bullet point definition */}
            <div className="pt-4 border-t border-gold/20">
              <span className="font-mono text-[10px] text-gold uppercase tracking-[0.2em] block mb-2">The Consylion Standard</span>
              <p className="font-serif italic text-md text-gold leading-relaxed">
                "Infrastructure — platform, protocol, and people operating as one system"
              </p>
              <p className="text-white/50 text-xs font-body mt-2">
                Full-spectrum service lines unified under one platform and one standard
              </p>
            </div>
          </div>

          {/* Right Column: The Consylion Standard Storyboard Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/5 p-2 border border-white/10">
            {[
              {
                title: "Visibility",
                desc: "Complete real-time visibility at every stage",
                img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
                icon: <Eye size={18} />
              },
              {
                title: "Compliance",
                desc: "Institutional-grade compliance — first-submission standard",
                img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop",
                icon: <ShieldCheck size={18} />
              },
              {
                title: "Execution discipline",
                desc: "Execution discipline — coordinated, verified, and archived",
                img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop",
                icon: <Activity size={18} />
              },
              {
                title: "Institutional governance",
                desc: "Named accountability at every account and every shipment",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
                icon: <Landmark size={18} />
              }
            ].map((item, idx) => (
              <div key={idx} className="group relative h-[380px] overflow-hidden bg-navy border border-white/5">
                {/* Storyboard Background Image Layer */}
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-15 group-hover:scale-105 transition-all duration-700 grayscale"
                />
                
                {/* Cinematic Text-Shield Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-95" />
                
                {/* Top Metatag Anchor - Replaced numbers with corresponding Lucide Icons */}
                <div className="absolute top-6 left-6 text-gold/50 group-hover:text-gold transition-colors duration-300">
                  {item.icon}
                </div>

                {/* Interactive Dynamic Slide-Up Content Container */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white font-heading text-lg font-bold uppercase tracking-wider mb-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-white/0 group-hover:text-white/60 font-body text-xs leading-relaxed transition-opacity duration-500 delay-75">
                    {item.desc}
                  </p>

                  {/* Architecture Accent Line */}
                  <div className="h-[2px] w-8 bg-gold mt-4 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>

    {/* PILLARS GRID */}
  <section className="py-24 bg-ivory overflow-hidden border-y border-divider">
      <div className="container-wide">
        <div className="text-center mb-20">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-4">
            Operating Model
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy">
            The Three Pillars of <br /> <span className="italic text-gold/80">Consylion Infrastructure</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-stretch">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: "circOut" }}
              className="relative origin-bottom group"
            >
              {/* THE PILLAR STRUCTURE */}
              <div className="h-full bg-white border-x border-divider relative pt-16 pb-12 px-10 transition-colors duration-500 group-hover:bg-navy group-hover:border-navy">
                
                {/* 1. ARCHITECTURAL CAP (Top Detail) */}
                <div className="absolute top-0 left-0 w-full h-2 bg-navy group-hover:bg-gold transition-colors duration-500" />
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gold/30" />

                {/* 2. PILLAR NUMBER (Ghosted Background) */}
                <div className="absolute top-8 left-10 overflow-hidden">
                   <motion.span 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + (i * 0.2) }}
                    className="font-heading text-7xl font-bold text-navy/5 group-hover:text-gold/10 transition-colors block leading-none"
                   >
                    0{i + 1}
                  </motion.span>
                </div>

                {/* 3. CONTENT */}
                <div className="relative z-10">
                  <h3 className="font-heading text-xl font-bold text-navy group-hover:text-gold transition-colors mb-6 leading-tight">
                    {p.name}
                  </h3>
                  
                  {/* Decorative Divider */}
                  <div className="w-8 h-px bg-gold mb-6 group-hover:w-16 transition-all duration-500" />
                  
                  <p className="font-body text-charcoal/70 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                    {p.desc}
                  </p>
                </div>

                {/* 4. ARCHITECTURAL BASE (Bottom Detail) */}
                <div className="absolute bottom-0 left-0 w-full px-6">
                   <div className="h-1 bg-divider group-hover:bg-gold/20 transition-colors" />
                   <div className="h-3 w-full bg-ivory border-t border-divider" />
                </div>
              </div>

              {/* OUTLINE GLOW (Hover Effect) */}
              <div className="absolute -inset-2 border border-gold/0 group-hover:border-gold/20 transition-all duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    {/* SECTION: GLOBAL STANDARD - STORYBOARD PATTERN */}
    <section className="relative py-32 bg-cream overflow-hidden">

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Left Column: Narrative Content & Core Architecture */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <SectionHeading 
                eyebrow="Global Standard" 
                title="Engineered for Complexity. Built for Scale." 
                centered={false}
                light={false}
              />
              <div className="mt-6 space-y-6 font-body text-navy/90 text-base leading-relaxed max-w-2xl">
                <p>
                  Consylion’s infrastructure was designed to perform in environments where precision is non-negotiable — high-regulation, high-temperature-sensitivity, high-documentation-burden supply chains. This foundation is not tied to a geography. It is tied to a standard.
                </p>
                <p>
                  Our architecture scales horizontally across new corridors, new regulatory environments, new industries, new partners, and new volumes — without redesign or dilution of quality.
                </p>
              </div>
            </div>

            {/* High-Status Blockquote Frame */}
            <div className="relative pl-6 border-l-2 border-gold/70 py-3 bg-navy/[0.02]">
            <p className=" text-xl md:text-2xl font-normal italic tracking-wide text-gold font-serif leading-relaxed">
                "We built for complexity so we could operate anywhere. The infrastructure is proven. The scalability is inherent."
              </p>
            </div>
          </div>

          {/* Right Column: Premium Frameless Image Container */}
          <div className="lg:col-span-6 w-full h-[500px] relative group overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1603604342747-b285bb892e2f?q=80&w=1173&auto=format&fit=crop" 
              alt="Consylion global infrastructure scale" 
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
            />
            {/* Ambient vignette overlay matching the premium design language */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
    {/* GOVERNANCE & NIGERIAN OPERATIONS - ALTERNATING */}
    <section className="bg-white">
      {/* Canadian/Holdings Governance */}
      <div className="grid lg:grid-cols-2 items-stretch">
        <div className="p-12 lg:p-24 flex flex-col justify-center bg-navy text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-gold font-bold uppercase tracking-widest text-xs mb-4">Consylion Holdings Inc.</p>
            <h2 className="font-heading text-3xl md:text-5xl text-white font-bold mb-8">Holdings-Grade Governance and Corporate Structure.</h2>
            <p className="font-body text-white/70 leading-relaxed mb-6">
Consylion Global Logistics Inc. is federally incorporated under the Canada Business Corporations Act and provincially registered in Alberta, operating as a division of Consylion Holdings Inc. This structure provides long-term capital orientation, institutional governance, compliance discipline, strategic oversight, and enterprise-grade risk management across the full Consylion logistics network.</p>
            <p className="font-body text-white/70 leading-relaxed mb-8">
              The three registered entities — <span className="italic text-gold/90">Consylion Holdings Inc., Consylion Global Logistics Inc. (Canada), and Consylion Global Logistics Ltd. (Nigeria)</span> —  form a unified corporate structure designed for permanence, institutional accountability, and cross-border operational authority. This governance model ensures that our logistics infrastructure is built for permanence, not short-term optimization.
            </p>
          </motion.div>
        </div>
        <div className="relative min-h-[400px]">
          <img src={pic1} alt="Corporate Governance" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Nigerian Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch overflow-hidden relative border-y border-divider">
    {/* Left Side: Asymmetric High-Contrast Cinematic Image */}
    <div className="relative min-h-[500px] lg:order-1 order-2 bg-navy">
      <img 
        src={pic23} 
        alt="Nigerian Logistics Operations" 
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" 
      />
      <div className="absolute inset-0 bg-navy/20" />
      {/* Top Left Structural Marker Frame Accent */}
      <div className="absolute top-6 left-6 border-l border-t border-gold/40 w-12 h-12 pointer-events-none" />
    </div>

    {/* Right Side: Content with Ghost Map Watermark */}
    <div className="p-12 lg:p-24 flex flex-col justify-center bg-ivory text-navy lg:order-2 order-1 relative overflow-hidden">
      
      {/* GHOST MAP WATERMARK */}
      <div className="absolute right-[-10%] bottom-[-10%] w-2/3 opacity-[0.15] pointer-events-none select-none mix-blend-multiply">
          <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2f70b0b4-f5dd-4cdb-8474-5b3ac75c2101/dghdyhm-eed6077b-1bb1-499d-bb59-9ab7ca5a525b.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8yZjcwYjBiNC1mNWRkLTRjZGItODQ3NC01YjNhYzc1YzIxMDEvZGdoZHlobS1lZWQ2MDc3Yi0xYmIxLTQ5OWQtYmI1OS05YWI3Y2E1YTUyNWIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.cUIb4i8MaFRttEPppXQ3BDpuDnYzJ8gHf-EhlH4dOM8" alt="nig" />
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 30 }} 
        whileInView={{ opacity: 1, x: 0 }} 
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 space-y-8"
      >
        <div>
          <p className="text-gold font-mono font-bold uppercase tracking-[0.3em] text-[10px] mb-3">
            Consylion Global Logistics Limited
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-navy capitalise">
            Nigerian Operations — Consylion Global Logistics Ltd.
          </h2>
        </div>

        {/* First Paragraph Definition Block */}
        <p className="font-body text-navy/90 leading-relaxed text-sm bg-white/30 p-4 border-l-2 border-gold/40">
          Consylion Global Logistics Ltd. is our Nigerian-incorporated subsidiary, operating as a division of Consylion Global Logistics Inc. and formally registered to execute the full spectrum of international and domestic logistics services within and through Nigeria. The entity operates under Nigerian law and is authorized to carry out freight forwarding, haulage, cargo handling, customs clearing and forwarding, import and export agency services, warehousing, storage, packaging, and distribution of goods and commodities.
        </p>
        
        {/* Architectural Two-Part Sub-Bullet Structural Layout containing exact paragraph clauses */}
        <div className="space-y-4">
          
          {/* Card Module 01: Scope Authority */}
          <div className="flex gap-6 p-6 bg-white/60 backdrop-blur-sm border border-divider hover:border-gold/40 transition-colors duration-500">
            <div className="text-gold shrink-0 pt-0.5">
              <Scale size={20} strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-navy/50">
                Extended Scope and Operations
              </h4>
              <p className="text-xs font-body text-navy/80 leading-relaxed">
                The subsidiary is further authorized to engage in supply chain management, procurement, and logistics consulting; operate courier, express delivery, and last-mile delivery services locally and internationally; enter into contracts, partnerships, and agency arrangements with local and international organizations; and acquire, lease, or own vehicles, vessels, aircraft, equipment, and facilities necessary for its operations.
              </p>
            </div>
          </div>
          
          {/* Card Module 02: Strategic Architecture Placement */}
          <div className="flex gap-6 p-6 bg-white/60 backdrop-blur-sm border border-divider hover:border-gold/40 transition-colors duration-500">
            <div className="text-gold shrink-0 pt-0.5">
              <Layers size={20} strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-navy/50">
                Corridor Governance Alignment
              </h4>
              <p className="text-xs font-body text-navy/80 leading-relaxed">
                This Nigerian incorporation establishes a permanent, locally governed operating presence at the origin end of the Nigeria–Canada trade corridor — enabling customs coordination, freight origination, last-mile execution, and regulatory compliance to be managed with institutional precision from within Nigeria itself. Consylion Global Logistics Ltd. reports within the corporate structure of Consylion Global Logistics Inc., which in turn operates as a division of Consylion Holdings Inc.
              </p>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  </div>
    </section>

    {/* VALUES SECTION */}
    <section className="py-24 bg-white border-t border-divider overflow-hidden">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-4">
            Our Foundation
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy">
            The Consylion Values
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group h-[400px] overflow-hidden border border-divider"
            >
              {/* Background Image with Zoom Effect */}
              <motion.img
                src={v.img}
                alt={v.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[40%] group-hover:grayscale-0"
              />

              {/* Sophisticated Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
              
              {/* Gold Border Accent (Top) */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Content Container */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end z-20">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-10 h-10 border border-gold/50 flex items-center justify-center text-gold bg-navy/50 backdrop-blur-sm group-hover:bg-gold group-hover:text-navy transition-colors duration-500">
                    <v.icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white tracking-wide">
                    {v.name}
                  </h3>
                </div>

                {/* Animated Description Reveal */}
                <div className="overflow-hidden">
                  <p className="font-body text-white/70 text-sm leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {v.meaning}
                  </p>
                </div>
                
                {/* Institutional Tag */}
                <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  <div className="h-px w-8 bg-gold" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">Standard Verified</span>
                </div>
              </div>

              {/* Bottom Decorative Number */}
              <div className="absolute top-6 right-8 font-heading text-4xl font-bold text-white/5 pointer-events-none select-none">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="relative py-32 bg-navy overflow-hidden">
      {/* Structural Background Ghost Watermark */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 font-heading text-[12vw] font-black text-white/[0.01] tracking-widest select-none pointer-events-none uppercase">
        GOVERNANCE // VALUE
      </div>

      <div className="container-wide relative z-10">
        
        {/* Top Segment: Asymmetric Section Heading and High-Status Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-end">
          <div className="lg:col-span-12 text-center ">
            <SectionHeading 
              eyebrow="Why Organizations Choose Consylion" 
              title="The Difference Is Structural." 
              centered={true}
              light={true}
            />
            <p className="text-white/60 font-body text-center mt-6 leading-relaxed">
              Organizations choose Consylion for the underlying infrastructure, technical precision,<br /> and absolute corporate governance we deliver across every movement.
            </p>
          </div>
          
          
        </div>

        {/* Bottom Segment: Controlled Component Accordion Stack */}
        <div className="max-w-4xl mx-auto border-t border-white/10">
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full divide-y divide-white/10">
            {items.map((item, idx) => (
              <AccordionItem 
                key={idx} 
                value={`item-${idx}`}
                className="border-none group transition-colors duration-500 hover:bg-white/[0.01]"
              >
                {/* Trigger header manages its own open/close state transitions internally */}
                <AccordionTrigger className="w-full py-8 flex items-center justify-between text-left px-4 hover:no-underline [&_svg]:hidden">
                  <div className="flex items-center gap-8">
                    {/* Monospaced Blueprint Index Indicator */}

                    <h3 className="text-white font-heading text-lg md:text-xl font-bold uppercase tracking-wider group-data-[state=open]:text-gold group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  
                  {/* Premium Cross-Mechanical Icon Customization */}
                  <div className="relative w-6 h-6 flex items-center justify-center border border-white/10 group-data-[state=open]:border-gold/40 group-hover:border-gold/40 transition-colors duration-300 shrink-0">
                    <div className="absolute w-3 h-[1px] bg-white/60 group-data-[state=open]:bg-gold group-hover:bg-gold transition-colors duration-300" />
                    <div className="absolute w-[1px] h-3 bg-white/60 group-data-[state=open]:scale-y-0 group-hover:bg-gold transition-all duration-300 ease-in-out" />
                  </div>
                </AccordionTrigger>

                {/* Content containment utilizing internal state-driven max-height transitions */}
                <AccordionContent className="pb-8 pt-0 px-4 border-none">
                  <div className="pl-16 md:pl-20 pr-4 md:pr-12">
                    <p className="text-white/60 font-body text-sm md:text-base leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="lg:col-span-5 w-full text-center mt-6">
            <div className="relative pl-6 border-l-2 border-gold/70 py-3 bg-white/[0.02] pr-4 border-y border-r border-white/5">
              <p className="text-xl md:text-2xl font-normal italic tracking-wide text-gold font-serif leading-relaxed">
                "This is logistics infrastructure."
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
    {/* FINAL FOOTER CTA */}
     <section className="relative h-[80vh] flex items-center justify-center text-center">
      <img src={pic2} alt="Lanes" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm" />
      <div className="relative z-10 max-w-3xl px-6">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">The Infrastructure is Ready</p>
<h2 className="text-white font-heading text-4xl md:text-6xl font-bold mb-8">          The Infrastructure of Global Trade.
        </h2>
        <p className="font-body text-white/60 mb-12 text-lg">
         Consylion is the institution behind the operating system that moves global supply chains.
If your organization requires precision, compliance, and complete visibility — the infrastructure is ready.
</p>
        <div className="flex flex-wrap justify-center gap-6">
          <Button size="lg" className="bg-gold text-navy hover:bg-white rounded-none px-12 h-16 font-bold flex items-center gap-2" asChild>
            <Link to="/track">Contact Our Team <ArrowRight size={18}/></Link>
          </Button>
          <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/business-accounts">Open Business Account</Link>
          </Button>
          <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;