import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import coldChain from "@/assets/cold-chain.jpg";
import globalRoutes from "@/assets/global-routes.jpg";

const caseStudies = [
  { category: "Pharmaceutical Cold Chain", title: "Biologics Transport with Zero Deviation Protocol", points: ["Continuous temperature logging", "Automated deviation alerts", "Regulatory documentation auto-generated in Docs™", "Cold chain last-mile to certified facility"], outcome: "Zero deviations. Full audit archive. Approved for recurring clinical shipments." },
  { category: "Industrial Supply Chain", title: "Predictable Lead Times for Manufacturing Inputs", points: ["FCL ocean freight with inland coordination", "Real-time tracking via Track™", "Structured documentation for industrial cargo", "Connect™ integration with client ERP"], outcome: "Lead time variability reduced by 42%. Production delays eliminated." },
  { category: "Retail Distribution", title: "SKU-Level Visibility Across Multi-Node Movements", points: ["Origin consolidation and export preparation", "Warehouse receipt and cross-dock coordination", "National distribution with POD archive", "Inventory data via Connect™"], outcome: "Inventory accuracy increased. Delivery windows tightened. Costs reduced." },
  { category: "Perishable Food Logistics", title: "Long-Distance Cold Chain with Regulatory Precision", points: ["Temperature-controlled air freight", "Pre-arrival CFIA documentation", "Cold chain last-mile delivery", "Full compliance archive"], outcome: "Zero spoilage. First-submission compliance. Expanded seasonal volumes." },
];

const CaseStudies = () => (
  <Layout>
    <section className="relative min-h-[60vh] flex items-center">
      <img src={globalRoutes} alt="Global trade routes" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">Real Operations. Real Data. Real Results.</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          Execution You Can Verify.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed">
          Our case studies are documented records of execution, supported by platform data, compliance logs, and full audit trails.
        </p>
      </div>
    </section>

    {/* Featured Case Study */}
    <section className="section-padding bg-background">
      <div className="container-wide grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow mb-3">Featured Case Study — Cold Chain</p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
            Cold Chain Integrity Across a Multi-Modal International Movement.
          </h2>
          <p className="font-body text-foreground/60 mb-6">
            A temperature-sensitive food shipment required continuous 2°C–4°C control across a multi-modal international movement involving certified origin pickup, air freight, customs coordination, and cold chain last-mile delivery.
          </p>
          <h4 className="font-body text-sm font-semibold text-foreground mb-2">The Challenge:</h4>
          <ul className="space-y-1 mb-6">
            {["Previous providers failed to maintain temperature continuity", "Documentation errors triggered regulatory holds", "Multi-modal handoffs created deviation risk", "Strict food safety compliance requirements"].map((c, i) => (
              <li key={i} className="font-body text-sm text-foreground/60">· {c}</li>
            ))}
          </ul>
          <h4 className="font-body text-sm font-semibold text-foreground mb-2">Consylion's Approach:</h4>
          <ul className="space-y-1 mb-8">
            {["Certified origin pickup and pre-conditioning", "ColdChain™ monitoring — 1,347 data points logged", "Pre-arrival documentation submitted 48 hours before landing", "Cold chain last-mile delivery with full temperature archive"].map((a, i) => (
              <li key={i} className="font-body text-sm text-foreground/60">· {a}</li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <img src={coldChain} alt="Cold chain facility" className="img-cinematic rounded-sm shadow-xl" loading="lazy" width={1920} height={1080} />
          <div className="absolute bottom-0 left-0 right-0 bg-primary/90 p-6 grid grid-cols-3 gap-4 text-center">
            <div><p className="font-heading text-2xl font-bold text-accent">1,347</p><p className="font-body text-xs text-primary-foreground/60">Data Points</p></div>
            <div><p className="font-heading text-2xl font-bold text-accent">0</p><p className="font-body text-xs text-primary-foreground/60">Deviations</p></div>
            <div><p className="font-heading text-2xl font-bold text-accent">100%</p><p className="font-body text-xs text-primary-foreground/60">Integrity</p></div>
          </div>
        </div>
      </div>
    </section>

    {/* Case Study Grid */}
    <section className="section-padding bg-muted">
      <div className="container-wide">
        <p className="eyebrow text-center mb-4">Case Study Grid</p>
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-16">Execution Across Industries.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((cs, i) => (
            <div key={i} className="card-institutional">
              <span className="eyebrow text-xs">{cs.category}</span>
              <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-4">{cs.title}</h3>
              <ul className="space-y-1 mb-4">
                {cs.points.map((p, j) => (
                  <li key={j} className="font-body text-sm text-foreground/60 flex items-start gap-2">
                    <span className="text-accent">✓</span>{p}
                  </li>
                ))}
              </ul>
              <p className="font-body text-sm font-semibold text-accent">{cs.outcome}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-10">
          <Button size="lg" asChild><Link to="/contact">Start Your Shipment</Link></Button>
          <Button variant="outline" size="lg" asChild><Link to="/platform">Explore the Platform</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default CaseStudies;
