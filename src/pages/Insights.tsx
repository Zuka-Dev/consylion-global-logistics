import Layout from "@/components/layout/Layout";
import globalRoutes from "@/assets/global-routes.jpg";

const categories = [
  { name: "Trade Strategy", focus: "Macro trends, corridor analysis, regulatory shifts, and emerging supply chain risks" },
  { name: "Cold Chain", focus: "Temperature integrity, compliance standards, monitoring protocols, and deviation prevention" },
  { name: "Import Readiness", focus: "Documentation, customs classification, border agency preparation, and first-pass clearance" },
  { name: "Logistics Technology", focus: "Platform architecture, API integration, digital orchestration, and automation" },
  { name: "Operational Excellence", focus: "Execution discipline, exception management, carrier performance, and cost optimization" },
];

const articles = [
  { category: "Trade Strategy", title: "Global Trade Corridors 2025: Volume Shifts, Regulatory Trends, and Emerging Risks", date: "March 2025" },
  { category: "Cold Chain", title: "Temperature Compliance Across Long-Distance Supply Chains: A Technical Guide", date: "February 2025" },
  { category: "Import Readiness", title: "Preparing for Border Agencies: Documentation, Classification, and Clearance Standards", date: "January 2025" },
  { category: "Logistics Technology", title: "The Role of API Integration in Modern Supply Chain Architecture", date: "December 2024" },
  { category: "Operational Excellence", title: "Building Exception Management Protocols for Complex Corridors", date: "November 2024" },
  { category: "Trade Strategy", title: "Regulatory Changes Affecting Cross-Border Food and Pharmaceutical Movements", date: "October 2024" },
];

const Insights = () => (
  <Layout>
    <section className="relative min-h-[50vh] flex items-center">
      <img src={globalRoutes} alt="Global trade intelligence" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">The Consylion Intelligence Desk</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-6">
          Trade Intelligence. Delivered with Institutional Depth.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed">
          Analysis, regulatory updates, and operational guidance informed by real operational data from the Consylion Logistics OS™.
        </p>
      </div>
    </section>

    {/* Categories */}
    <section className="py-12 bg-muted">
      <div className="container-wide flex flex-wrap gap-3 justify-center">
        {categories.map((c, i) => (
          <span key={i} className="bg-card border border-border px-4 py-2 font-body text-sm text-foreground/70 cursor-pointer hover:border-accent transition-colors">
            {c.name}
          </span>
        ))}
      </div>
    </section>

    {/* Articles Grid */}
    <section className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <article key={i} className="card-institutional group cursor-pointer">
              <div className="bg-primary/5 h-48 mb-6 flex items-center justify-center">
                <span className="eyebrow">{a.category}</span>
              </div>
              <span className="font-body text-xs text-muted-foreground">{a.date}</span>
              <h3 className="font-heading text-lg font-bold text-foreground mt-2 group-hover:text-accent transition-colors leading-snug">
                {a.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Insights;
