import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import coldChain from "@/assets/cold-chain.jpg";
import foodPerishables from "@/assets/food-perishables.jpg";
import industrial from "@/assets/industrial.jpg";
import retail from "@/assets/retail.jpg";
import agriculture from "@/assets/agriculture.jpg";
import energy from "@/assets/energy.jpg";

const industries = [
  {
    title: "Pharmaceuticals and Life Sciences",
    challenge: "Temperature deviation, documentation failure, and compliance gaps carry consequences measured in patient safety — not just commercial loss.",
    advantage: "Consylion delivers continuous ColdChain™ monitoring, CFIA and CBSA-aligned compliance documentation, certified origin handling, and an end-to-end audit trail.",
    img: coldChain,
  },
  {
    title: "Food and Perishables",
    challenge: "CFIA inspection requirements, CBSA documentation standards, temperature compliance across multi-modal transit create a logistics environment where most operators fail.",
    advantage: "Certified origin pickup. Continuous ColdChain™ monitoring. CFIA documentation generated automatically. Cold chain last-mile to certified refrigerated facilities.",
    img: foodPerishables,
  },
  {
    title: "Industrial and Manufacturing",
    challenge: "Manufacturing supply chains require predictable lead times, precise inland coordination, and documentation accuracy for customs-sensitive components.",
    advantage: "FCL and LCL ocean freight with real-time tracking, structured inland coordination, and customs accuracy. Connect™ integrates directly into manufacturing ERP systems.",
    img: industrial,
  },
  {
    title: "Retail and Consumer Goods",
    challenge: "Retail operators depend on inventory reliability. A delayed container or mis-documented product can cascade into stockouts and distribution failures.",
    advantage: "Ocean freight for high-volume inventory. Air freight for fast-moving SKUs. Warehousing and distribution coordination. Connect™ delivering status directly to inventory systems.",
    img: retail,
  },
  {
    title: "Agriculture and Commodities",
    challenge: "Agricultural exports face phytosanitary documentation requirements, seasonal timing pressure, and temperature sensitivity across long transit lanes.",
    advantage: "Phytosanitary certificates, export certification, customs coordination, and cold chain continuity for temperature-sensitive agricultural cargo. Pre-arrival filing standard.",
    img: agriculture,
  },
  {
    title: "Energy and Resources",
    challenge: "Energy logistics involves oversized, high-value, time-sensitive cargo with complex regulatory requirements across multiple jurisdictions.",
    advantage: "Specialized freight, documentation management, and customs compliance. Every movement tracked in real time. Every document version-controlled and audit-ready.",
    img: energy,
  },
];

const Industries = () => (
  <Layout>
    <section className="relative min-h-[60vh] flex items-center">
      <img src={industrial} alt="Industrial manufacturing" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">Infrastructure for Regulated, High-Complexity Supply Chains</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          Built for the Industries Where Precision Matters Most.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed">
          Consylion supports industries where logistics is not a cost centre — it is a strategic risk factor.
        </p>
      </div>
    </section>

    {industries.map((ind, i) => (
      <section key={i} className="relative">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-[500px]">
            <img src={ind.img} alt={ind.title} className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
            <div className="absolute inset-0 bg-primary/40" />
            <div className="absolute bottom-6 left-6">
              <span className="eyebrow bg-primary/80 px-3 py-1 text-xs">Industry {i + 1} of 6</span>
            </div>
          </div>
          <div className="p-10 lg:p-16 flex flex-col justify-center bg-background">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">{ind.title}</h2>
            <h4 className="font-body text-sm font-semibold text-foreground mb-2">The Challenge:</h4>
            <p className="font-body text-foreground/60 text-sm leading-relaxed mb-6">{ind.challenge}</p>
            <h4 className="font-body text-sm font-semibold text-foreground mb-2">The Consylion Infrastructure Advantage:</h4>
            <p className="font-body text-foreground/60 text-sm leading-relaxed mb-8">{ind.advantage}</p>
            <div className="flex gap-3">
              <Button size="sm" asChild><Link to="/contact">Get a Sector Quote</Link></Button>
              <Button variant="outline" size="sm" asChild><Link to="/business-accounts">Open a Business Account</Link></Button>
            </div>
          </div>
        </div>
      </section>
    ))}
  </Layout>
);

export default Industries;
