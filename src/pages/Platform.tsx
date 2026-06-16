import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import platformDashboard from "@/assets/platform-dashboard.jpg";
import { motion } from "framer-motion";
import { 
  FileText, 
  CheckCircle2, 
  Package, 
  Navigation, 
  ShieldCheck, 
  Truck, 
  Archive, 
  ArrowRight 
} from "lucide-react";
import pic2 from "@/assets/industrial.jpg"
const modules = [
  { 
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1170&auto=format&fit=crop", 
    name: "FreightFlow™", 
    tagline: "Quote, Book, and Control Freight Across Every Mode.", 
    desc: "FreightFlow™ is the command center for freight execution. It replaces manual quoting, opaque pricing, and email-based booking processes that dominate global logistics. It delivers a structured, intelligent workflow that begins with cargo details and ends with a confirmed booking, activated tracking, and initiated documentation.", 
    features: [
      "Instant quote generation across air, ocean, and land", 
      "Pre-agreed rate frameworks auto-loaded for business account holders", 
      "Carrier assignment and booking confirmation", 
      "Automated document initiation in Docs™", 
      "Mode optimization recommendations based on cargo type and urgency", 
      "Exception alerts active from booking through delivery"
    ] 
  },
  { 
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1170&auto=format&fit=crop", 
    name: "Track™", 
    tagline: "Real-Time Visibility. Every Stage. Every Milestone.", 
    desc: "Track™ eliminates uncertainty. Clients see what we see — in real time. Track™ provides visibility that reflects actual operational data, not carrier-reported estimates. Because Consylion manages the coordination, every milestone logged in Track™ is verified, time-stamped, and actionable.", 
    features: [
      "Real-time milestone tracking with map visualization", 
      "Dynamic Estimated Time of Arrival recalculation based on live events", 
      "Customs status updates for export and import", 
      "Cold chain temperature indicators and compliance badges", 
      "Exception alerts with coordination response status", 
      "Proof of delivery capture and archive"
    ] 
  },
  { 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi3dvOTUnqPlsgSOVd6XPibhEmyhuqKdxmCtDCan-brg&s=10", 
    name: "ColdChain™", 
    tagline: "Temperature Integrity, Documented to Regulatory Standard.", 
    desc: "ColdChain™ is not monitoring. It is temperature governance. ColdChain™ is engineered for industries where temperature control is not optional — food, pharmaceuticals, perishables, and regulated cargo. It captures, verifies, and archives temperature data across the entire movement, generating compliance documentation automatically.", 
    features: [
      "Continuous temperature logging at 15-minute intervals", 
      "Automated threshold alerts and escalation workflows", 
      "Canadian Food Inspection Agency and Canada Border Services Agency-aligned compliance documentation", 
      "Full temperature record archive by shipment and cargo type", 
      "Integration with certified cold chain carriers and monitoring devices"
    ] 
  },
  { 
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1170&auto=format&fit=crop", 
    name: "Docs™", 
    tagline: "One Document Centre. Every Shipment. Fully Compliant.", 
    desc: "Docs™ ensures every document is generated, controlled, and archived to institutional standard. Documentation is the most common point of failure in global logistics. Docs™ eliminates fragmentation by generating, version-controlling, and archiving every required document in a single, structured system.", 
    features: [
      "Automated document generation from booking data", 
      "Custom templates for recurring cargo types", 
      "Version control with full change log", 
      "Shareable links for brokers, carriers, and regulators", 
      "Archive by shipment, date, cargo type, and document category", 
      "Built-in formatting for Canadian Food Inspection Agency, Canada Border Services Agency, Nigerian Export Proceeds, Form M, and export certifications"
    ] 
  },
  { 
    img: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1194&auto=format&fit=crop", 
    name: "Connect™", 
    tagline: "Your Systems. Our Intelligence. One Signal.", 
    desc: "Connect™ turns logistics data into operational intelligence. Connect™ integrates Consylion’s logistics data directly into your Enterprise Resource Planning, Warehouse Management System, procurement, and financial systems — eliminating manual rekeying, reconciliation delays, and data inconsistencies.", 
    features: [
      "Representational State Transfer Application Programming Interface with full logistics data access", 
      "Webhooks for real-time milestone events", 
      "Pre-built integration modules for major Enterprise Resource Planning and Warehouse Management System platforms", 
      "Custom data mapping for enterprise accounts", 
      "Developer sandbox and full Application Programming Interface documentation", 
      "Webhook monitoring, error logging, and retry logic"
    ] 
  },
  { 
    img: "https://media.istockphoto.com/id/1484556993/photo/magnifying-glass-calculator-and-charts-on-paper.jpg?s=612x612&w=0&k=20&c=2QdYyt5V0rUxN4JhWiuOVrWH5yibAvp7iv-zv1Dez6Q=", 
    name: "Billing™", 
    tagline: "Logistics Finance at Institutional Standard.", 
    desc: "Billing™ brings financial discipline to logistics. Billing™ replaces fragmented invoicing with a structured, transparent, audit-ready financial architecture. It is built for organizations that require clarity, cost control, and governance.", 
    features: [
      "Consolidated invoicing by shipment, cost centre, period, or mode", 
      "Digital invoice delivery with audit trail", 
      "Dispute logging with resolution tracking", 
      "Cost analysis by route, mode, cargo type, and time period", 
      "Payment status, history, and account balance dashboard", 
      "Application Programming Interface integration for automated reconciliation"
    ] 
  },
];

const workflow = [
  { stage: "1 — Quote", action: "FreightFlow™ generates structured rate options", experience: "Instant rates; pre-agreed frameworks auto-load for account holders", icon: FileText },
  { stage: "2 — Book", action: "Booking confirmed; carrier assigned; Docs™ initiated; Track™ activated", experience: "Confirmation received; document generation starts; tracking live", icon: CheckCircle2 },
  { stage: "3 — Origin", action: "Nigeria-side pickup and export documentation logged", experience: "Pickup Confirmed → Docs Filed → Departed — all visible in Track™", icon: Package },
  { stage: "4 — Transit", action: "Track™ live; ColdChain™ active if applicable; Estimated Time of Arrival calculated", experience: "Map view, milestones, exception alerts, temperature badge", icon: Navigation },
  { stage: "5 — Customs", action: "Filing submitted; Canadian Food Inspection Agency coordinated; clearance logged", experience: "Filed → Under Review → Cleared — real-time in Track™", icon: ShieldCheck },
  { stage: "6 — Last Mile", action: "Carrier assigned; delivery scheduled; cold chain maintained", experience: "Estimated Time of Arrival to door; delivery details; temperature badge active if applicable", icon: Truck },
  { stage: "7 — Archive", action: "Proof of delivery captured; Billing™ invoice generated; DocsTrim™ record closed", experience: "Full record retrievable; invoice available; cost analysis updated", icon: Archive },
];

// Animation Setup config
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const Platform = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        src={platformDashboard} 
        alt="Consylion Logistics OS dashboard" 
        className="img-cinematic absolute inset-0 h-full w-full object-cover" 
        width={1920} 
        height={1080} 
      />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
      <div className="relative z-10 container-wide py-20 w-full">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-left flex flex-col items-start"
        >
          <motion.p variants={fadeInUp} className="eyebrow mb-4 text-gold font-bold uppercase tracking-widest text-xs">THE CONSYLION LOGISTICS OS™</motion.p>
          <motion.h1 variants={fadeInUp} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            The Operating <br /> <span className="italic text-gold/90">System of Trade.</span>
          </motion.h1>
          <motion.div variants={fadeInUp} className="text-white/90 font-body text-lg md:text-xl mb-6 max-w-3xl leading-relaxed space-y-4">
            <p>
              The Consylion Logistics OS™ is the full-stack digital infrastructure that powers every shipment we execute. It is the operational backbone of our entire logistics architecture — connecting freight execution, customs coordination, cold chain monitoring, documentation, Enterprise Resource Planning and Warehouse Management System integration, and account finance into one unified system.
            </p>
            <p className="border-l border-gold/40 pl-4 font-mono font-bold text-sm italic text-gold/90 tracking-wider">
              "Clients do not simply ship through Consylion."
            </p>
            <p className="text-white/80 text-base">
              They operate their supply chains on Consylion — with the same visibility, intelligence, and control our internal coordination teams use to run global movements.
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex gap-3 py-3">
            <Button variant="hero" size="lg" asChild><Link to="/contact">Request Platform Access</Link></Button>
            <Button variant="hero-outline" size="lg" asChild><Link to="/contact">Book a Demonstration</Link></Button>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Platform Intro Standard */}
    <section className="py-20 bg-white border-b border-divider">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="container-wide max-w-4xl mx-auto text-center"
      >
        <p className="font-body text-xs font-bold text-gold uppercase tracking-[0.3em] mb-4">WHAT MAKES IT DIFFERENT</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-6">
          A logistics platform built as infrastructure — not software.
        </h2>
        <p className="font-body text-charcoal/80 text-base leading-relaxed mb-8">
          The Consylion Logistics OS™ is the operating architecture that drives the execution itself. Every booking, every customs filing, every temperature reading, every document version, every exception, and every delivery milestone flows through one coordinated system.
        </p>
        <p className="font-heading text-xl italic text-navy font-semibold">
          The Consylion Logistics OS™ is the workflow itself — engineered for precision, compliance, and institutional-grade accountability.
        </p>
      </motion.div>
    </section>

    {/* Modules */}
    <section className="section-padding bg-background py-24">
      <div className="container-wide">
        <p className="eyebrow text-center mb-4 text-gold font-bold uppercase tracking-widest text-xs">The Consylion Platform Standard</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-24">
          Six Modules. One System. One Standard.
        </h2>
        <div className="space-y-32">
          {modules.map((m, i) => {
            const isOdd = i % 2 !== 0;
            return (
              <div key={i} className={`grid lg:grid-cols-2 gap-16 items-center ${isOdd ? 'lg:direction-rtl' : ''}`}>
                {/* Content Block */}
                <motion.div 
                  initial={{ opacity: 0, x: isOdd ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={isOdd ? 'lg:order-2' : ''}
                >
                  <h3 className="font-body text-xs font-bold text-gold uppercase tracking-widest mb-2">{m.name}</h3>
                  <h4 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-6">{m.tagline}</h4>
                  <p className="font-body text-charcoal/70 leading-relaxed mb-8 text-sm">{m.desc}</p>
                  <ul className="space-y-3">
                    {m.features.map((f, j) => (
                      <li key={j} className="font-body text-sm text-charcoal/80 flex items-start gap-2">
                        <span className="text-gold mt-0.5">✓</span>{f}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Image Block */}
                <motion.div 
                  initial={{ opacity: 0, x: isOdd ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`relative overflow-hidden border border-divider shadow-xl aspect-[4/3] w-full ${isOdd ? 'lg:order-1' : ''}`}
                >
                  <img 
                    src={m.img} 
                    alt={m.name} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 bg-navy/90 backdrop-blur-md text-gold text-[10px] font-bold uppercase tracking-widest px-4 py-2 border border-gold/20">
                    {m.name} Module
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* Workflow */}
    <section className="py-24 bg-ivory border-t border-divider overflow-hidden">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-gold mb-4">
            From First Quote to Full Archive. One Platform. Zero Gaps.
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy">
            From First Quote to <span className="italic">Full Archive.</span>
          </h2>
          <p className="font-body text-charcoal/60 text-sm mt-4 italic">This is a closed-loop logistics operating system.</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* THE MAP LINE (The "Track") */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-divider md:-translate-x-1/2 z-0">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full bg-gold origin-top"
            />
          </div>

          <div className="space-y-12 relative z-10">
            {workflow.map((w, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content Side */}
                <div className={`flex-1 w-full ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="p-6 bg-white border border-divider shadow-sm hover:border-gold transition-colors duration-500">
                    <h4 className="font-heading font-bold text-navy uppercase tracking-widest text-sm mb-2">{w.stage}</h4>
                    <p className="font-body text-charcoal/80 text-sm mb-1 font-semibold">{w.action}</p>
                    <p className="font-body text-muted-foreground text-xs italic">{w.experience}</p>
                  </div>
                </div>

                {/* The "Map Pin" Node */}
                <div className="relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-navy border-4 border-ivory flex items-center justify-center text-gold shadow-xl z-20 transition-transform hover:scale-110 duration-300">
                    <w.icon size={24} strokeWidth={1.5} />
                  </div>
                  {/* Pulse Effect for the Node */}
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-gold/20 animate-ping z-10" />
                </div>

                {/* Empty Spacer Side */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Footer CTA */}
    <section className="py-24 text-white text-center relative overflow-hidden">
           <img src={pic2} alt="Lanes" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-cream opacity-90 backdrop-blur-sm" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="container-wide relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8 italic text-gold">The Operating System of Trade is Ready</h2>
        <p className="font-body text-navy/90 text-lg max-w-2xl mx-auto mb-12">
          Consylion Logistics OS™ is the infrastructure beneath every shipment we manage — engineered for organizations that require precision, compliance, and complete visibility.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-gold text-navy hover:bg-white rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/contact" className="flex items-center gap-3">
              Request Platform Access 
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-navy text-navy hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/contact">Book a Demonstration</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Platform;