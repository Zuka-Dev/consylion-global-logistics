import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import platformDashboard from "@/assets/platform-dashboard.jpg";

const modules = [
  { name: "FreightFlow™", tagline: "Quote, Book, and Control Freight Across Every Mode.", desc: "FreightFlow™ replaces manual quoting, opaque pricing, and email-based booking with a structured, intelligent workflow.", features: ["Instant quote generation across air, ocean, and land", "Pre-agreed rate frameworks for account holders", "Carrier assignment and booking confirmation", "Automated document initiation in Docs™", "Mode optimization recommendations", "Exception alerts from booking through delivery"] },
  { name: "Track™", tagline: "Real-Time Visibility. Every Stage. Every Milestone.", desc: "Track™ provides visibility that reflects actual operational data, not carrier-reported estimates.", features: ["Real-time milestone tracking with map visualization", "Dynamic ETA recalculation based on live events", "Customs status updates for export and import", "Cold chain temperature indicators", "Exception alerts with coordination response status", "Proof of delivery capture and archive"] },
  { name: "ColdChain™", tagline: "Temperature Integrity, Documented to Regulatory Standard.", desc: "ColdChain™ is engineered for industries where temperature control is not optional.", features: ["Continuous temperature logging at 15-minute intervals", "Automated threshold alerts and escalation", "CFIA and CBSA-aligned compliance documentation", "Full temperature record archive", "Integration with certified cold chain carriers"] },
  { name: "Docs™", tagline: "One Document Centre. Every Shipment. Fully Compliant.", desc: "Documentation is the most common point of failure in global logistics. Docs™ eliminates fragmentation.", features: ["Automated document generation from booking data", "Custom templates for recurring cargo types", "Version control with full change log", "Shareable links for brokers and regulators", "Archive by shipment, date, cargo type"] },
  { name: "Connect™", tagline: "Your Systems. Our Intelligence. One Signal.", desc: "Connect™ integrates logistics data directly into your ERP, WMS, procurement, and financial systems.", features: ["REST API with full logistics data access", "Webhooks for real-time milestone events", "Pre-built integration modules for major platforms", "Developer sandbox and full API documentation", "Webhook monitoring and retry logic"] },
  { name: "Billing™", tagline: "Logistics Finance at Institutional Standard.", desc: "Billing™ replaces fragmented invoicing with a structured, transparent, audit-ready financial architecture.", features: ["Consolidated invoicing by shipment, cost centre, or mode", "Digital invoice delivery with audit trail", "Dispute logging with resolution tracking", "Cost analysis dashboards", "API integration for automated reconciliation"] },
];

const workflow = [
  { stage: "1 — Quote", action: "FreightFlow™ generates structured rate options", experience: "Instant rates; pre-agreed frameworks auto-load" },
  { stage: "2 — Book", action: "Booking confirmed; carrier assigned; Docs™ initiated", experience: "Confirmation received; tracking live" },
  { stage: "3 — Origin", action: "Origin-side pickup and export documentation logged", experience: "Pickup Confirmed → Docs Filed → Departed" },
  { stage: "4 — Transit", action: "Track™ live; ColdChain™ active; ETA calculated", experience: "Map view, milestones, exception alerts" },
  { stage: "5 — Customs", action: "Filing submitted; CFIA coordinated; clearance logged", experience: "Filed → Under Review → Cleared" },
  { stage: "6 — Last Mile", action: "Carrier assigned; delivery scheduled", experience: "ETA to door; delivery details" },
  { stage: "7 — Archive", action: "POD captured; Billing™ invoice generated", experience: "Full record retrievable; invoice available" },
];

const Platform = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[70vh] flex items-center">
      <img src={platformDashboard} alt="Consylion Logistics OS dashboard" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">The Consylion Logistics OS™</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          The Operating System of Trade.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed mb-8">
          The full-stack digital infrastructure that powers every shipment we execute. Not a tracking page, not a customer portal — the operational backbone of our entire logistics architecture.
        </p>
        <div className="flex gap-3">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Request Platform Access</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/contact">Book a Demonstration</Link></Button>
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
    <section className="section-padding bg-muted">
      <div className="container-wide">
        <p className="eyebrow text-center mb-4">Workflow — Seven Stages</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
          From First Quote to Full Archive.
        </h2>
        <div className="space-y-4">
          {workflow.map((w, i) => (
            <div key={i} className="card-institutional grid md:grid-cols-3 gap-4">
              <div className="font-body text-sm font-semibold text-accent">{w.stage}</div>
              <div className="font-body text-sm text-foreground/70">{w.action}</div>
              <div className="font-body text-sm text-foreground/50">{w.experience}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-10">
          <Button size="lg" asChild><Link to="/contact">Request Platform Access</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Platform;
