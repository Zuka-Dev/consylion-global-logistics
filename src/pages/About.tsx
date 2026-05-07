import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ShieldCheck, Globe, Scale, Fingerprint, Zap, Landmark, ArrowRight } from "lucide-react";

// Asset Imports
import aboutHero from "@/assets/about-hero.jpg";
import globalRoutes from "@/assets/global-routes.jpg";
import pic1 from "@/assets/pic1.png"; // Used for Canadian Governance
import pic2 from "@/assets/pic2.png"; // Used for Nigerian Operations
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
const values = [
  {img:pic4, name: "Precision", meaning: "Every document, milestone, and temperature log must be correct the first time.", icon: Fingerprint },
  {img:pic6, name: "Visibility", meaning: "Clients see what we see — in real time, without delay or interpretation.", icon: Globe },
  { img:pic7,name: "Accountability", meaning: "Named responsibility for every account, every shipment, every outcome.", icon: ShieldCheck },
  { img:pic8,name: "Integrity", meaning: "Compliance is not optional. Documentation is not negotiable.", icon: Scale },
  { img:pic11,name: "Scalability", meaning: "Infrastructure must grow without compromising quality.", icon: Zap },
  { img:pic9,name: "Permanence", meaning: "We build systems designed to last, not temporary solutions.", icon: Landmark },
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
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mb-8">
            Consylion Global Logistics™ is the trade execution infrastructure company built for the world’s most complex and strategically significant supply chains.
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
            <p className="font-body font-bold text-navy italic">
              "Our mandate is not to move freight. Our mandate is to run the system that moves global trade."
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
                "ERP/WMS integration",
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
    <section className="relative py-32 overflow-hidden">
      <img src={globalRoutes} alt="Global trade routes" className="absolute inset-0 w-full h-full object-cover grayscale" />
      <div className="absolute inset-0 bg-navy/90" />
      <div className="relative z-10 container-wide text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-8">
            Raising the Global Standard of Logistics Execution.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Infrastructure", alt: "Services" },
              { label: "Visibility", alt: "Uncertainty" },
              { label: "Compliance", alt: "Risk" },
              { label: "Governance", alt: "Ad-hoc" }
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <p className="text-gold font-bold uppercase tracking-widest text-xs">{item.label}</p>
                <div className="h-px bg-white/20 w-12 mx-auto" />
                <p className="text-white/40 text-[10px] uppercase">Not {item.alt}</p>
              </div>
            ))}
          </div>
        </motion.div>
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
    {/* GOVERNANCE & NIGERIAN OPERATIONS - ALTERNATING */}
    <section className="bg-white">
      {/* Canadian/Holdings Governance */}
      <div className="grid lg:grid-cols-2 items-stretch">
        <div className="p-12 lg:p-24 flex flex-col justify-center bg-navy text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-gold font-bold uppercase tracking-widest text-xs mb-4">Consylion Holdings Inc.</p>
            <h2 className="font-heading text-3xl md:text-5xl text-white font-bold mb-8">Holdings-Grade Governance.</h2>
            <p className="font-body text-white/70 leading-relaxed mb-6">
              Consylion Global Logistics Inc. is federally incorporated under the Canada Business Corporations Act. This structure provides long-term capital orientation, institutional governance, and enterprise-grade risk management.
            </p>
            <p className="font-body text-white/70 leading-relaxed mb-8">
              The three registered entities — <span className="italic text-gold/90">Consylion Holdings Inc., Consylion Global Logistics Inc. (Canada), and Consylion Global Logistics Ltd. (Nigeria)</span> — form a unified corporate structure designed for permanence.
            </p>
          </motion.div>
        </div>
        <div className="relative min-h-[400px]">
          <img src={pic1} alt="Corporate Governance" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Nigerian Operations */}
      <div className="grid lg:grid-cols-2 items-stretch overflow-hidden relative">
  {/* Left Side: Image */}
  <div className="relative min-h-[400px] lg:order-1 order-2">
    <img 
      src={pic2} 
      alt="Nigerian Logistics Operations" 
      className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" 
    />
    <div className="absolute inset-0 bg-navy/20" />
  </div>

  {/* Right Side: Content with Ghost Watermark */}
  <div className="p-12 lg:p-24 flex flex-col justify-center bg-ivory text-navy lg:order-2 order-1 relative overflow-hidden">
    
    {/* GHOST MAP WATERMARK */}
    <div className="absolute right-[-10%] bottom-[-10%] w-2/3 opacity-[0.2] pointer-events-none select-none">
      <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2f70b0b4-f5dd-4cdb-8474-5b3ac75c2101/dghdyhm-eed6077b-1bb1-499d-bb59-9ab7ca5a525b.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8yZjcwYjBiNC1mNWRkLTRjZGItODQ3NC01YjNhYzc1YzIxMDEvZGdoZHlobS1lZWQ2MDc3Yi0xYmIxLTQ5OWQtYmI1OS05YWI3Y2E1YTUyNWIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.cUIb4i8MaFRttEPppXQ3BDpuDnYzJ8gHf-EhlH4dOM8" alt="nig" />
    </div>

    <motion.div 
      initial={{ opacity: 0, x: 30 }} 
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }}
      className="relative z-10" // Ensures text stays above the ghost image
    >
      <p className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4">
        Lagos — Calgary Corridor
      </p>
      <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8">
        Nigerian Operations.
      </h2>
      <p className="font-body text-charcoal/70 leading-relaxed mb-8 text-lg">
        Consylion Global Logistics Ltd. is our Nigerian-incorporated subsidiary, formally registered to execute the full spectrum of international and domestic logistics services within Nigeria.
      </p>
      
      <div className="space-y-4">
        <div className="flex gap-6 p-6 bg-white/60 backdrop-blur-sm border border-divider hover:border-gold transition-colors duration-500">
          <Globe className="text-gold shrink-0" size={24} strokeWidth={1.5} />
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Operational Authority</h4>
            <p className="text-sm font-body text-charcoal/80">Authorized for freight forwarding, haulage, customs clearing, and last-mile delivery.</p>
          </div>
        </div>
        
        <div className="flex gap-6 p-6 bg-white/60 backdrop-blur-sm border border-divider hover:border-gold transition-colors duration-500">
          <Landmark className="text-gold shrink-0" size={24} strokeWidth={1.5} />
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Local Governance</h4>
            <p className="text-sm font-body text-charcoal/80">Establishment of a permanent, locally governed operating presence at the origin end of the Nigeria–Canada trade corridor.</p>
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
            The Consylion Standard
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

    {/* FINAL FOOTER CTA */}
     <section className="relative h-[80vh] flex items-center justify-center text-center">
      <img src={pic2} alt="Lanes" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm" />
      <div className="relative z-10 max-w-3xl px-6">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">The Infrastructure is Ready</p>
<h2 className="text-white font-heading text-4xl md:text-6xl font-bold mb-8">          The Infrastructure of Global Trade.
        </h2>
        <p className="font-body text-white/60 mb-12 text-lg">
          If your organization requires precision, compliance, and complete visibility — the infrastructure is ready.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <Button size="lg" className="bg-gold text-navy hover:bg-white rounded-none px-12 h-16 font-bold flex items-center gap-2" asChild>
            <Link to="/contact">Contact Our Team <ArrowRight size={18}/></Link>
          </Button>
          <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/business-accounts">Open Business Account</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;