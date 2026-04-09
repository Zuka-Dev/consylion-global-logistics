import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import heroImg from "@/assets/hero-terminal.jpg";

const features = [
  { title: "Named Account Manager", desc: "A logistics professional accountable for your supply chain — not a queue or ticket system." },
  { title: "Structured Pricing Frameworks", desc: "Pre-agreed rates with full transparency and no hidden fees. Quarterly market benchmark reviews." },
  { title: "Full Platform Access", desc: "FreightFlow™, Track™, ColdChain™, Docs™, Connect™, Billing™ — all modules included." },
  { title: "Consolidated Billing", desc: "Invoices by shipment, cost centre, period, or mode — audit-ready and formatted for your procurement system." },
  { title: "Priority Coordination", desc: "First response during peak periods, exceptions, and escalations. Priority handling guaranteed." },
  { title: "Governance and Reporting", desc: "Full shipment archives, compliance logs, cost analysis dashboards, and quarterly corridor intelligence briefings." },
];

const onboarding = [
  { stage: "Discovery & Requirements Mapping", desc: "We assess your supply chain: cargo types, regulatory requirements, temperature control needs." },
  { stage: "Pricing Framework Configuration", desc: "Pre-agreed rate structures loaded into FreightFlow™ for automated quoting." },
  { stage: "Platform Activation", desc: "Full access to all six Consylion Logistics OS™ modules with roles and permissions." },
  { stage: "Documentation & Compliance Setup", desc: "Templates, customs requirements, and compliance workflows aligned with your profile." },
  { stage: "Operational Integration", desc: "Coordination protocols, escalation paths, and communication standards established." },
  { stage: "First Shipment Execution", desc: "Your first shipment runs under full platform visibility and exception management." },
  { stage: "Performance Review & Optimization", desc: "Data, cost structures, and compliance logs analyzed to refine your logistics program." },
];

const BusinessAccounts = () => (
  <Layout>
    <section className="relative min-h-[60vh] flex items-center">
      <img src={heroImg} alt="Global logistics infrastructure" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">Built for Organizations That Require More Than a Service Provider</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          A Logistics Partnership at Institutional Standard.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed mb-8">
          A Consylion Business Account is not a portal login. It is a structured logistics partnership — designed for organizations that require visibility, compliance, and execution discipline.
        </p>
        <div className="flex gap-3">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Open a Business Account</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/contact">Speak to Our Team</Link></Button>
        </div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container-wide">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-16">What a Business Account Provides</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="card-institutional">
              <h3 className="font-body text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="font-body text-foreground/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted">
      <div className="container-wide max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-16">Seven-Stage Onboarding Flow</h2>
        <div className="space-y-6">
          {onboarding.map((o, i) => (
            <div key={i} className="flex gap-6 items-start">
              <span className="font-heading text-2xl font-bold text-accent/40 flex-shrink-0">{i + 1}</span>
              <div>
                <h3 className="font-body font-semibold text-foreground mb-1">{o.stage}</h3>
                <p className="font-body text-foreground/60 text-sm">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-12">
          <Button size="lg" asChild><Link to="/contact">Open a Business Account</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default BusinessAccounts;
