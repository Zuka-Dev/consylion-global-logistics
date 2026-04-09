import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import airFreight from "@/assets/air-freight.jpg";
import oceanFreight from "@/assets/ocean-freight.jpg";
import coldChainImg from "@/assets/cold-chain.jpg";
import customs from "@/assets/customs.jpg";
import warehouse from "@/assets/warehouse.jpg";
import lastMile from "@/assets/last-mile.jpg";

const servicesList = [
  {
    eyebrow: "TIME-CRITICAL. PRECISION-EXECUTED.",
    title: "Air Freight at Institutional Standard",
    desc: "Air freight is the backbone of time-sensitive global trade — but speed without coordination is risk. Consylion manages air freight as a complete movement, not a booking transaction.",
    delivers: ["Consolidated and full-charter options", "IATA-certified cargo handling at origin", "Pre-arrival customs filing", "Real-time visibility via Track™", "Cold-chain air options with ColdChain™ monitoring"],
    idealFor: ["Perishables and pharmaceuticals", "High-value or high-urgency cargo", "Time-definite delivery windows", "Temperature-controlled shipments"],
    img: airFreight, cta: "Get a Quote for Air Freight",
  },
  {
    eyebrow: "VOLUME. RELIABILITY. GLOBAL REACH.",
    title: "FCL and LCL Ocean Freight — Engineered for Predictability",
    desc: "Ocean freight remains the most efficient mode for high-volume cargo — but only when documentation, coordination, and inland movement are executed with precision.",
    delivers: ["FCL and LCL booking and management", "Port operations at global terminals", "Bill of Lading issuance and control", "Container tracking via Track™", "Inland rail and trucking coordination"],
    idealFor: ["Consumer goods and textiles in volume", "Industrial equipment and machinery", "Commodities and agricultural products", "Retail inventory programs"],
    img: oceanFreight, cta: "Get a Quote for Ocean Freight",
  },
  {
    eyebrow: "TEMPERATURE INTEGRITY. END-TO-END.",
    title: "Cold Chain Logistics Built for Zero Deviation",
    desc: "Cold chain logistics is a specialized operating discipline. Consylion's infrastructure is engineered for industries where temperature control is mission-critical.",
    delivers: ["Certified origin pickup and pre-conditioning", "Continuous ColdChain™ monitoring at 15-minute intervals", "Automated deviation alerts and escalation", "Regulatory documentation aligned with global standards", "Cold-chain last-mile delivery"],
    idealFor: ["Pharmaceuticals and biologics", "Perishable food products", "Biotech and life sciences", "Temperature-sensitive industrial materials"],
    img: coldChainImg, cta: "Request Cold Chain Coordination",
  },
  {
    eyebrow: "COMPLIANCE WITHOUT COMPROMISE.",
    title: "Customs and Trade — Precision at Every Border",
    desc: "Customs is the point where logistics becomes compliance. Consylion ensures every shipment meets regulatory requirements on both ends of the movement.",
    delivers: ["Dual-jurisdiction customs brokerage", "HS code classification and duty optimization", "Denied-party screening", "Pre-arrival filing and documentation review", "Integrated customs visibility through Track™"],
    idealFor: ["Regulated industries: food, pharmaceutical, medical", "High-value cargo requiring compliance precision", "Dual-agency requirements", "First-time importers entering complex corridors"],
    img: customs, cta: "Speak to a Trade Specialist",
  },
  {
    eyebrow: "CONTROL. CONSOLIDATION. COORDINATION.",
    title: "Warehousing and Distribution — Integrated with the Platform",
    desc: "Warehousing is not storage — it is a strategic control point. Consylion integrates origin consolidation, warehouse receipt, and distribution into the same operating system.",
    delivers: ["Origin consolidation and cargo preparation", "Warehouse receipt and inventory control", "Pick, pack, and cross-dock operations", "Cold-chain warehousing options", "Full visibility through Docs™ and Track™"],
    idealFor: ["Retail and e-commerce operators", "Food and beverage distributors", "Industrial supply chains", "Multi-SKU distribution programs"],
    img: warehouse, cta: "Request Warehousing Support",
  },
  {
    eyebrow: "THE FINAL MILE. SAME STANDARD.",
    title: "National Last-Mile Delivery — Cold Chain Optional",
    desc: "The final mile is where logistics becomes customer experience. Consylion delivers with the same precision and compliance standard applied to every other stage.",
    delivers: ["National delivery coverage — all provinces and territories", "Cold-chain last-mile options", "Delivery scheduling and client notification", "Proof of delivery captured in Docs™", "Integrated billing and documentation"],
    idealFor: ["Food and pharmaceutical delivery", "Retail distribution with confirmed windows", "B2B replenishment requiring POD", "Temperature-controlled final-mile"],
    img: lastMile, cta: "Arrange Last-Mile Delivery",
  },
];

const Services = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[60vh] flex items-center">
      <img src={airFreight} alt="Cargo plane at dawn" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">Full-Spectrum Logistics Infrastructure</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          Six Services. One Operator. One Standard.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed">
          Consylion's service lines are components of a unified logistics infrastructure — each executed through the Consylion Logistics OS™, each governed by the same institutional standard.
        </p>
      </div>
    </section>

    {/* Services */}
    {servicesList.map((s, i) => (
      <section key={i} className={`section-padding ${i % 2 === 0 ? 'bg-background' : 'bg-muted'}`}>
        <div className="container-wide grid lg:grid-cols-2 gap-12 items-center">
          <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
            <p className="eyebrow mb-3">{s.eyebrow}</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">{s.title}</h2>
            <p className="font-body text-foreground/60 leading-relaxed mb-6">{s.desc}</p>
            <h4 className="font-body text-sm font-semibold text-foreground mb-3">What We Deliver:</h4>
            <ul className="space-y-2 mb-6">
              {s.delivers.map((d, j) => (
                <li key={j} className="font-body text-sm text-foreground/70 flex items-start gap-2">
                  <span className="text-accent mt-0.5">✓</span>{d}
                </li>
              ))}
            </ul>
            <h4 className="font-body text-sm font-semibold text-foreground mb-3">Ideal For:</h4>
            <ul className="space-y-1 mb-8">
              {s.idealFor.map((f, j) => (
                <li key={j} className="font-body text-sm text-foreground/50">· {f}</li>
              ))}
            </ul>
            <Button asChild><Link to="/contact">{s.cta}</Link></Button>
          </div>
          <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
            <img src={s.img} alt={s.title} className="img-cinematic rounded-sm shadow-xl" width={1920} height={1080} loading="lazy" />
          </div>
        </div>
      </section>
    ))}

    {/* CTA */}
    <section className="section-padding bg-primary">
      <div className="container-wide text-center">
        <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-6">Ready to get started?</h2>
        <div className="flex justify-center gap-4">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Get a Quote</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/business-accounts">Open a Business Account</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
