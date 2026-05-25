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
const modules = [
  { name: "FreightFlow™", tagline: "Quote, Book, and Control Freight Across Every Mode.", desc: "FreightFlow™ replaces manual quoting, opaque pricing, and email-based booking with a structured, intelligent workflow.", features: ["Instant quote generation across air, ocean, and land", "Pre-agreed rate frameworks for account holders", "Carrier assignment and booking confirmation", "Automated document initiation in Docs™", "Mode optimization recommendations", "Exception alerts from booking through delivery"] },
  { name: "Track™", tagline: "Real-Time Visibility. Every Stage. Every Milestone.", desc: "Track™ provides visibility that reflects actual operational data, not carrier-reported estimates.", features: ["Real-time milestone tracking with map visualization", "Dynamic ETA recalculation based on live events", "Customs status updates for export and import", "Cold chain temperature indicators", "Exception alerts with coordination response status", "Proof of delivery capture and archive"] },
  { name: "ColdChain™", tagline: "Temperature Integrity, Documented to Regulatory Standard.", desc: "ColdChain™ is engineered for industries where temperature control is not optional.", features: ["Continuous temperature logging at 15-minute intervals", "Automated threshold alerts and escalation", "CFIA and CBSA-aligned compliance documentation", "Full temperature record archive", "Integration with certified cold chain carriers"] },
  { name: "Docs™", tagline: "One Document Centre. Every Shipment. Fully Compliant.", desc: "Documentation is the most common point of failure in global logistics. Docs™ eliminates fragmentation.", features: ["Automated document generation from booking data", "Custom templates for recurring cargo types", "Version control with full change log", "Shareable links for brokers and regulators", "Archive by shipment, date, cargo type"] },
  { name: "Connect™", tagline: "Your Systems. Our Intelligence. One Signal.", desc: "Connect™ integrates logistics data directly into your ERP, WMS, procurement, and financial systems.", features: ["REST API with full logistics data access", "Webhooks for real-time milestone events", "Pre-built integration modules for major platforms", "Developer sandbox and full API documentation", "Webhook monitoring and retry logic"] },
  { name: "Billing™", tagline: "Logistics Finance at Institutional Standard.", desc: "Billing™ replaces fragmented invoicing with a structured, transparent, audit-ready financial architecture.", features: ["Consolidated invoicing by shipment, cost centre, or mode", "Digital invoice delivery with audit trail", "Dispute logging with resolution tracking", "Cost analysis dashboards", "API integration for automated reconciliation"] },
];

const workflow = [
  { stage: "1 — Quote", action: "FreightFlow™ generates structured rate options", experience: "Instant rates; pre-agreed frameworks auto-load", icon: FileText },
  { stage: "2 — Book", action: "Booking confirmed; carrier assigned; Docs™ initiated", experience: "Confirmation received; tracking live", icon: CheckCircle2 },
  { stage: "3 — Origin", action: "Origin-side pickup and export documentation logged", experience: "Pickup Confirmed → Docs Filed → Departed", icon: Package },
  { stage: "4 — Transit", action: "Track™ live; ColdChain™ active; ETA calculated", experience: "Map view, milestones, exception alerts", icon: Navigation },
  { stage: "5 — Customs", action: "Filing submitted; CFIA coordinated; clearance logged", experience: "Filed → Under Review → Cleared", icon: ShieldCheck },
  { stage: "6 — Last Mile", action: "Carrier assigned; delivery scheduled", experience: "ETA to door; delivery details", icon: Truck },
  { stage: "7 — Archive", action: "POD captured; Billing™ invoice generated", experience: "Full record retrievable; invoice available", icon: Archive },
];

const Platform = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[70vh] flex items-center">
      <img src={platformDashboard} alt="Consylion Logistics OS dashboard" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
<div className="relative z-10 container-wide py-20 w-full">
        {/* max-w-3xl is kept to maintain line length, but aligned left */}
        <div className="max-w-3xl text-left flex flex-col items-start">
                  <p className="eyebrow mb-4 text-gold font-bold uppercase tracking-widest text-xs">The Consylion Logistics OS™</p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
          The Operating <br /> <span className="italic text-gold/90">System of Trade.</span>
          </h1>
          <div className="text-white/90 font-body text-lg md:text-xl mb-6 max-w-3xl leading-relaxed space-y-4">
            <p>
            The Consylion Logistics OS™ is the full-stack digital infrastructure that powers every shipment we execute. It is the operational backbone of our entire logistics architecture — connecting freight execution, customs coordination, cold chain monitoring, documentation, Enterprise Resource Planning and Warehouse Management System integration, and account finance into one unified system.</p>
            <p className=" border-l border-gold/40 pl-4 font-mono font-bold text-sm italic text-gold/90 tracking-wider">
                "Clients do not simply ship through Consylion."
            </p>
            <p className="text-white/80 text-base">
              They operate their supply chains on Consylion — with the same visibility, intelligence, and control our internal coordination teams use to run global movements.
              </p>
          </div>
          <div className="flex gap-3 py-3">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Request Platform Access</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/contact">Book a Demonstration</Link></Button>
          </div>
          </div>
      </div>
    </section>

    {/* Modules */}
    <section className="section-padding bg-background">
      <div className="container-wide">
        <p className="eyebrow text-center mb-4">Six Platform Modules</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
          Six Modules. One System. One Standard.
        </h2>
        <div className="space-y-16">
          {modules.map((m, i) => (
            <div key={i} className={`grid lg:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <h3 className="font-body text-sm font-semibold text-accent uppercase tracking-wider mb-2">{m.name}</h3>
                <h4 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">{m.tagline}</h4>
                <p className="font-body text-foreground/60 leading-relaxed mb-6">{m.desc}</p>
                <ul className="space-y-2">
                  {m.features.map((f, j) => (
                    <li key={j} className="font-body text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-accent mt-0.5">✓</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`bg-primary/5 rounded-sm p-8 flex items-center justify-center min-h-[300px] ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="bg-card border border-border rounded-sm p-6 w-full max-w-sm shadow-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-body text-xs font-semibold text-foreground">{m.name}</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-muted rounded w-full" />
                    <div className="h-2 bg-muted rounded w-3/4" />
                    <div className="h-2 bg-accent/20 rounded w-1/2" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Workflow */}
    <section className="py-24 bg-ivory border-t border-divider overflow-hidden">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-body text-xs font-bold uppercase tracking-[0.3em] text-gold mb-4">
            Workflow — Seven Stages
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy">
            From First Quote to <span className="italic">Full Archive.</span>
          </h2>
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
                  <div className={`p-6 bg-white border border-divider shadow-sm hover:border-gold transition-colors duration-500`}>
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
    <section className="py-24 bg-navy text-white text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container-wide relative z-10">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8 italic text-gold">The Operating System of Trade is Ready</h2>
        <p className="font-body text-white/60 text-lg max-w-2xl mx-auto mb-12">
Consylion Logistics OS™ is the infrastructure beneath every shipment we manage — engineered for organizations that require precision, compliance, and complete visibility.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-gold text-navy hover:bg-white rounded-none px-12 h-16 font-bold" asChild>
<Link to="/contact" className="flex items-center gap-3">
              Request Platform Access 
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/business-accounts">Book a Demonstration</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Platform;
