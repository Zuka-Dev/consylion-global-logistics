import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SectionHeading from "../components/SectionHeading";
import { ArrowRight, Play, Globe, Shield, Cpu } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";

// Asset Imports
import heroImg from "@/assets/hero-terminal.jpg";
import vid1 from "@/assets/vid1.mp4";
import pic1 from "@/assets/pic1.png";
import pic2 from "@/assets/pic2.png";
import pic3 from "@/assets/pic3.png";
import pic4 from "@/assets/pic4.png";
import pic5 from "@/assets/pic5.png";
import pic6 from "@/assets/pic6.png";
import pic7 from "@/assets/pic7.png";
import pic8 from "@/assets/pic8.png";
import pic9 from "@/assets/pic9.png";
import pic10 from "@/assets/pic10.png";
import pic11 from "@/assets/pic11.png";
import pic12 from "@/assets/pic12.png";

const Index = () => (
  <Layout>
{/* HERO SECTION */}
    <section className="relative h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image with Cinematic Zoom */}
      <img 
        src={heroImg} 
        alt="Terminal" 
        className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom" 
      />
      
      {/* High-Contrast Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
      
      <div className="relative z-10 container-wide w-full">
        <div className="max-w-4xl text-left flex flex-col items-start">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6 fade-in">
            Execution Infrastructure
          </p>
          
          <h1 className="font-heading text-6xl md:text-8xl font-bold text-white leading-[1.1] mb-8">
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

          <p className="text-white/80 font-body text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
            Consylion Global Logistics™ operates the trade execution infrastructure that moves 
            goods across the world's most complex and strategically significant supply chains.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" className="px-8" asChild>
              <Link to="/contact">Get a Quote</Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="px-8" asChild>
              <Link to="/track">Track Shipment</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* CORE SERVICES STORYBOARD */}
    <section className="py-24 bg-white">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="Integrated Service Lines" 
          title="Full-Spectrum Logistics. One Operator. No Gaps."
          subtitle=""
          centered={false}
        />
      </div>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
  {[
    { 
      img: "https://images.unsplash.com/photo-1601901407385-b41051a01b7d?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
      title: "Air Freight", 
      label: "Time-Critical", 
      path: "/services", 
      desc: "Consolidated and charter; certified origin handling; cold-chain air; pre-arrival customs filing." 
    },
    { 
      img: "https://images.unsplash.com/photo-1670121180530-cfcba4438038?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
      title: "Ocean Freight", 
      label: "Global Volume", 
      path: "/services", 
      desc: "Full Container Load and Less than Container Load; port operations; Bill of Lading management; inland coordination." 
    },
    { 
      img: pic4, 
      title: "Customs and Trade", 
      label: "Compliance", 
      path: "/services", 
      desc: "Dual-corridor brokerage; Harmonized System code classification; duty optimization; 98%+ first-pass clearance." 
    },
    { 
      img: "https://images.unsplash.com/photo-1672552226686-17ae189fbf2c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
      title: "Warehousing", 
      label: "Coordination", 
      path: "/services", 
      desc: "Origin consolidation; warehouse receipt; pick, pack, cross-dock; distribution." 
    },
    { 
      img: "https://plus.unsplash.com/premium_photo-1764099530464-a1f933e98b08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
      title: "Cold Chain", 
      label: "Temperature Integrity", 
      path: "/services", 
      desc: "Certified origin; over 1,300 data points per transit; CFIA and CBSA compliant; zero-deviation standard." 
    },
    { 
      img: pic1, 
      title: "Last-Mile", 
      label: "Final Delivery", 
      path: "/services", 
      desc: "National coverage; cold-chain options; proof of delivery archived in Docs™ for institutional accountability." 
    },
  ].map((item, i) => (
    <Link to={item.path} key={i} className="group relative h-[600px] overflow-hidden bg-navy">
      <img 
        src={item.img} 
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" 
        alt={item.title} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
      
      <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-gold font-bold text-xs uppercase tracking-widest mb-2">{item.label}</p>
        <h3 className="text-white font-heading text-3xl font-bold mb-4">{item.title}</h3>
        <p className="text-white/0 group-hover:text-white/80 font-body text-sm leading-relaxed transition-opacity duration-500 delay-100">
          {item.desc}
        </p>
        <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            Explore <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  ))}
</div>
    </section>

    {/* OPERATIONAL VISIBILITY (VIDEO) */}
    <section className="relative py-32 bg-navy overflow-hidden">
      <div className="container-wide grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative aspect-video bg-black rounded-sm overflow-hidden group shadow-2xl border border-white/10">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity">
            <source src={vid1} type="video/mp4" />
          </video>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-20 h-20 border border-gold/50 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                <Play className="text-gold fill-gold" size={32} />
             </div>
          </div>
        </div>
        <div>
          <SectionHeading 
            eyebrow="The Protocol" 
            title="Cold Chain Continuity" 
            centered={false}
            light={true}
            subtitle=""
          />
          <p className="text-white/70 font-body text-lg leading-relaxed mb-8">
            Consylion transforms logistics from a fragmented service into a fully orchestrated system of execution. 
            Our platform provides 15-minute temperature logging and real-time deviation alerts for sensitive pharma and perishable goods.
          </p>
          <div className="grid grid-cols-2 gap-6 mb-8">
             <div className="p-6 bg-white/5 border border-white/10">
                <Shield className="text-gold mb-4" size={24} />
                <h4 className="text-white font-bold mb-2">Integrity Verified</h4>
                <p className="text-white/50 text-xs">100% product integrity documented across every transit.</p>
             </div>
             <div className="p-6 bg-white/5 border border-white/10">
                <Globe className="text-gold mb-4" size={24} />
                <h4 className="text-white font-bold mb-2">Global Reach</h4>
                <p className="text-white/50 text-xs">Connected infrastructure across all major trade lanes.</p>
             </div>
          </div>
          <Button variant="hero" asChild><Link to="/case-studies">View Case Study</Link></Button>
        </div>
      </div>
    </section>

    {/* THE ECOSYSTEM STORYBOARD */}
    <section className="py-24 bg-white">
      <div className="container-wide mb-12">
        <SectionHeading 
          eyebrow="Digital Infrastructure" 
          title="The Integrated Ecosystem"
          centered={false}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
        {[
          { img: "https://plus.unsplash.com/premium_photo-1681487863055-6e87ed3c53b9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Logistics OS™", desc: "The operational backbone of every shipment — a full-stack logistics operating system connecting every stage.", path: "/platform" },
          { img: pic12, title: "Global Network", desc: "Named account managers and audit-ready documentation across our strategic carrier network.", path: "/about" },
          { img: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Key Industries", desc: "Specialized logistics protocols for retail, industrial, healthcare, and technology sectors.", path: "/industries" },
        ].map((item, i) => (
          <Link to={item.path} key={i} className="group relative h-[550px] overflow-hidden bg-navy">
            <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80" alt={item.title} />
            <div className="absolute inset-0 bg-navy/60 group-hover:bg-navy/40 transition-colors" />
            <div className="absolute inset-0 p-12 flex flex-col justify-end translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white font-heading text-4xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/0 group-hover:text-white/80 font-body leading-relaxed transition-opacity duration-500">
                {item.desc}
              </p>
              <div className="mt-8">
                 <div className="w-12 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* INSTITUTIONAL STANDARDS */}
    <section className="py-32 bg-cream">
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
            { img: "https://images.unsplash.com/photo-1539186607619-df476afe6ff1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Engineered Flow", body: "We move beyond transaction-based shipping to provide a unified execution architecture for modern enterprise." },
            { img: "https://images.unsplash.com/photo-1580795478762-1f6b61f2fae7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Customs Advisory", body: "Our intelligence layer refines corridor execution, ensuring documentation is audit-ready and correctly filed the first time." },
            { img: pic12, title: "Risk Governance", body: "Consylion operates under institutional governance, providing long-term capital orientation and corporate permanence." },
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

   {/* PLATFORM PREVIEW - STORYBOARD PATTERN */}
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
            { 
              name: "FreightFlow™", 
              img: pic7, 
              d: "The core engine for global movement. Quote, book, and manage air, ocean, and land freight across every mode with carrier-direct capacity and automated exception handling." 
            },
            { 
              name: "Track™", 
              img: pic9, 
              d: "Beyond simple milestones. Real-time visibility powered by verified GPS data, recalculated ETAs, and direct port-operation feeds for absolute certainty in transit." 
            },
            { 
              name: "ColdChain™", 
              img: pic12, 
              d: "Temperature governance for sensitive cargo. Continuous 15-minute logging, immediate deviation alerts, and automated compliance documentation for CFIA and CBSA standards." 
            },
          ].map((m, idx) => (
            <div key={idx} className="group relative h-[500px] overflow-hidden bg-navy border-x border-white/5">
              {/* Background Storyboard Image */}
              <img 
                src={m.img} 
                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                alt={m.name} 
              />
              
              {/* Overlay Gradient for Visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity" />
              
              {/* Content Animation */}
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

        {/* Integration Footer */}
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
          <Button variant="hero-outline" asChild>
            <Link to="/platform">Explore Full OS Architecture</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* FINAL CALL TO ACTION */}
    <section className="relative h-[80vh] flex items-center justify-center text-center">
      <img src={pic1} alt="Lanes" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm" />
      <div className="relative z-10 max-w-3xl px-6">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">The Infrastructure is Ready</p>
        <h2 className="text-white font-heading text-4xl md:text-6xl font-bold mb-8">Move at the Standard of Modern Trade</h2>
        <p className="text-white/60 font-body text-lg mb-10">
          Open a business account today to access structured pricing, named account management, and the full Logistics OS™ suite.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="hero" size="xl" asChild className="px-12"><Link to="/business-accounts">Open Account</Link></Button>
          <Button variant="hero-outline" size="xl" asChild className="px-12"><Link to="/contact">Request Demo</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;