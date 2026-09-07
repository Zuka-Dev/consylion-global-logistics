import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const features = [
  { 
    title: "Named Account Manager", 
    desc: "A logistics professional accountable for your supply chain — not a queue or ticket system.", 
    img: "https://images.unsplash.com/photo-1590402494693-bd0499aefe00?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  { 
    title: "Structured Pricing Frameworks", 
    desc: "Pre-agreed rates with full transparency and no hidden fees. Quarterly market benchmark reviews.", 
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Full Platform Access", 
    desc: "FreightFlow™, Track™, ColdChain™, Docs™, Connect™, Billing™ — all modules included.", 
    img: "https://images.unsplash.com/photo-1670367248899-a7d385c732b5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  { 
    title: "Consolidated Billing", 
    desc: "Invoices by shipment, cost centre, period, or mode — audit-ready and formatted for your procurement system.", 
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Priority Coordination", 
    desc: "First response during peak periods, exceptions, and escalations. Priority handling guaranteed.", 
    img: "https://images.unsplash.com/photo-1575029645540-d0873b4c25d1?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  { 
    title: "Governance and Reporting", 
    desc: "Full shipment archives, compliance logs, cost analysis dashboards, and quarterly corridor intelligence briefings.", 
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
  },
];

const profiles = [
  { 
    title: "Pharmaceutical and life sciences", 
    desc: "Cold chain compliance at World Health Organization and Canadian Food Inspection Agency standard; audit-ready records; chain-of-custody in Docs™",
    img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1179&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Pexels: Laboratory scientists handling compliance protocols
  },
  { 
    title: "Food and perishable importers", 
    desc: "Certified cold chain; Canadian Food Inspection Agency documentation; consistent carrier performance under one account",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1074&auto=format&fit=crop" // Unsplash: High-volume fresh distribution facility
  },
  { 
    title: "Industrial and manufacturing", 
    desc: "Predictable lead times; Enterprise Resource Planning integration via Connect™; structured billing by cost centre",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1170&auto=format&fit=crop" // Unsplash: Modern industrial floor tracking components
  },
  { 
    title: "Retail and consumer goods", 
    desc: "Inventory visibility; consistent transit performance; national last-mile coordination",
    img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Pixabay: Structured retail container fulfillment center
  },
  { 
    title: "Agriculture and commodities", 
    desc: "Phytosanitary documentation; export certification; customs coordination under one operator",
    img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1145&auto=format&fit=crop" // Unsplash: Commercial scale grain and commodity loading terminals
  },
  { 
    title: "High-value or high-risk cargo", 
    desc: "Named accountability; full documentation archive; first-pass clearance standard",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1170&auto=format&fit=crop" // Unsplash: Secure, heavy infrastructure freight hub monitoring
  }
];

const onboarding = [
  { stage: "Discovery and Requirements Mapping", desc: "We assess your supply chain: cargo types, regulatory requirements, temperature control needs, and operational constraints.", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" },
  { stage: "Pricing Framework Configuration", desc: "Pre-agreed rate structures are established and loaded into FreightFlow™ for automated quoting.", img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800" },
  { stage: "Platform Activation", desc: "Your organization receives full access to all six Consylion Logistics OS™ modules with roles and permissions configured.", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" },
  { stage: "Documentation and Compliance Setup", desc: "We align documentation templates, customs requirements, and compliance workflows with your operational profile.", img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800" },
  { stage: "Operational Integration", desc: "Coordination protocols, escalation paths, and communication standards are established between your team and ours.", img: "https://images.unsplash.com/photo-1575029645540-d0873b4c25d1?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { stage: "First Shipment Execution", desc: "Your first shipment runs under full platform visibility, real-time monitoring, and exception management.", img: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=800" },
  { stage: "Performance Review and Optimization", desc: "Shipment data, cost structures, and compliance logs are analyzed to refine your logistics program continuously.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
];

const BusinessAccounts = () => (
  <Layout>
    {/* 01. CINEMATIC HERO */}
    <section className="relative h-auto flex items-center overflow-hidden">
      <img        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
 alt="Institutional logistics" className="absolute inset-0 w-full h-full object-cover " />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
      
      <div className="relative z-10 container-wide py-20 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
            BUILT FOR ORGANIZATIONS THAT REQUIRE MORE THAN A SERVICE PROVIDER
          </p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            A Logistics Partnership <br />
            <span className="italic text-gold/90">at Institutional Standard.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mb-4">
            A Consylion Business Account is a structured logistics partnership — designed for organizations that require visibility, compliance, and execution discipline across recurring shipments and complex supply chains.
          </p>
          <p className="font-body text-white/50 text-sm max-w-2xl mb-10">
            Business Accounts receive the full infrastructure: Named account management, structured pricing frameworks, full platform access to all six Consylion Logistics OS™ modules, consolidated billing, priority coordination, and institutional governance and reporting.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild className="px-10"><Link to="/contact">Open a Business Account</Link></Button>
            <Button variant="hero-outline" size="xl" asChild className="px-10"><Link to="/contact">Speak to Our Team</Link></Button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* 02. GALLERY OF PROVISIONS */}
    <section className="py-24 bg-white border-b border-divider">
      <div className="container-wide">
        <div className="mb-20">
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">WHAT A BUSINESS ACCOUNT PROVIDES</p>
          <h2 className="font-heading text-4xl font-bold text-navy">The Consylion Framework.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {features.map((f, i) => (
            <motion.div 
  key={i}
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  className="group relative h-[400px] overflow-hidden bg-navy"
>
  <img 
    src={f.img} 
    alt={f.title} 
    className="absolute inset-0 w-full h-full object-cover opacity-40  transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-60" 
  />
  <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
  
  {/* FIX: Changed from justify-end to justify-start, and positioned this container 
    explicitly from the bottom area using top-[260px] (adjust this value to shift the unit up or down)
  */}
  <div className="absolute inset-x-0 top-[240px] px-10 bottom-0 flex flex-col justify-start z-10">
    
    {/* By using standard top-down layout flow, the first line of the h3 will 
      ALWAYS start at exactly the same vertical pixel point across all cards.
    */}
    <div className="w-full">
      <h3 className="font-heading text-lg font-bold text-white uppercase tracking-widest mb-4 group-hover:text-gold transition-colors min-h-[56px] line-clamp-2">
        {f.title}
      </h3>
      <div className="h-px w-8 bg-gold mb-4 group-hover:w-full transition-all duration-700" />
    </div>
    
    {/* Lower Wrapper: Captures the description paragraph securely */}
    <div className="relative min-h-[60px] flex items-start">
      <p className="font-body text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 absolute top-0 left-0 right-0">
        {f.desc}
      </p>
    </div>

  </div>
</motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* 03. WHO BUSINESS ACCOUNTS ARE DESIGNED FOR */}
    <section className="py-24 bg-white border-b border-divider">
      <div className="container-wide">
        <div className="mb-16">
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">WHO BUSINESS ACCOUNTS ARE DESIGNED FOR</p>
          <h2 className="font-heading text-4xl font-bold text-navy">Strategic Alignment.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((p, i) => (
            <div key={i} className="flex flex-col border border-divider bg-ivory/30 hover:bg-ivory/80 transition-all duration-300 group overflow-hidden">
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover  group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-start">
                <h3 className="font-heading text-base font-bold text-navy uppercase tracking-wider mb-4 border-b border-gold/30 pb-2 group-hover:text-gold transition-colors">
                  {p.title}
                </h3>
                <p className="font-body text-charcoal/80 text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* 04. ONBOARDING STORYBOARD */}
    <section className="py-24 bg-ivory">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">SEVEN-STAGE ONBOARDING FLOW</p>
          <h2 className="font-heading text-4xl font-bold text-navy">A Structured Partnership — From Day One.</h2>
        </div>

        <div className="space-y-1">
          {onboarding.map((o, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-stretch h-auto md:h-48 group border-b border-divider"
            >
              {/* Image Segment */}
              <div className="w-full md:w-1/3 relative overflow-hidden h-48 md:h-full">
                <img src={o.img} alt={o.stage} className="absolute inset-0 w-full h-full object-cover  group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Text Segment */}
              <div className="w-full md:w-2/3 bg-white p-10 flex flex-col justify-center transition-colors group-hover:bg-navy">
                <div className="flex items-center gap-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy group-hover:text-gold transition-colors mb-2">{o.stage}</h3>
                    <p className="font-body text-charcoal/60 group-hover:text-white/60 text-sm leading-relaxed max-w-lg">{o.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center gap-4">
          <Button size="xl" className="bg-navy text-white hover:bg-gold hover:text-navy rounded-none px-12 h-16 font-bold uppercase tracking-widest text-[10px]" asChild>
            <Link to="/contact">Open a Business Account</Link>
          </Button>
          <Button variant="outline" size="xl" className="border-navy/20 text-navy hover:bg-navy hover:text-white rounded-none px-12 h-16 font-bold uppercase tracking-widest text-[10px]" asChild>
            <Link to="/contact">Speak to Our Team</Link>
          </Button>
          <Button variant="outline" size="xl" className="border-navy/20 text-navy hover:bg-navy hover:text-white rounded-none px-12 h-16 font-bold uppercase tracking-widest text-[10px]" asChild>
            <Link to="/platform">Explore the Platform</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default BusinessAccounts;