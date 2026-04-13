import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ArrowRight, Shield, Eye, Thermometer, FileCheck, Zap, BarChart3 } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import heroImg from "@/assets/hero-terminal.jpg";
import globalRoutes from "@/assets/global-routes.jpg";
import platformDashboard from "@/assets/platform-dashboard.jpg";
import coldChain from "@/assets/cold-chain.jpg";
import oceanFreight from "@/assets/ocean-freight.jpg";
import pic1 from "@/assets/pic1.png"
import pic4 from "@/assets/pic4.png"
const stats = [
  { label: "Customs First-Pass Rate", value: "98%+", desc: "Every shipment filed correctly the first time" },
  { label: "Cold Chain Compliance", value: "Zero", desc: "Zero deviations across 1,300+ data points per transit" },
  { label: "Shipment Visibility", value: "100%", desc: "Every movement tracked from origin to delivery" },
  { label: "Platform Availability", value: "99.9%", desc: "Continuous uptime across all six modules" },
  { label: "Documentation Accuracy", value: "First", desc: "First-submission standard — no re-filings" },
  { label: "Response Time", value: "<1hr", desc: "Named professional response for active shipments" },
];

const capabilities = [
  { 
    icon: Zap, 
    title: "Freight Execution", 
    desc: "Air, ocean, and land freight managed as a complete movement — booking, carrier coordination, and exception handling.",
    img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070" // Cargo Plane
  },
  { 
    icon: Shield, 
    title: "Trade Intelligence", 
    desc: "Customs advisory, HS code classification, duty optimization, and regulatory intelligence.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070" // Legal/Compliance
  },
  { 
    icon: BarChart3, 
    title: "Platform Infrastructure", 
    desc: "The Consylion Logistics OS™ — six integrated modules providing tracking, cold chain, and ERP integration.",
    img: pic4 // Data Dashboard
  },
  { 
    icon: FileCheck, 
    title: "Delivery Orchestration", 
    desc: "From port clearance to final delivery — national carrier network and cold chain continuity.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070" // Warehouse/Logistics
  },
];

const modules = [
  { name: "FreightFlow™", desc: "Quote, book, and manage freight across every mode." },
  { name: "Track™", desc: "Real-time visibility with verified milestones and ETA recalculation." },
  { name: "ColdChain™", desc: "Temperature governance: 15-minute logging, deviation alerts, compliance docs." },
  { name: "Docs™", desc: "Document infrastructure: generation, version control, structured archive." },
  { name: "Connect™", desc: "ERP/WMS integration via API and event webhooks." },
  { name: "Billing™", desc: "Consolidated invoicing by cost centre, period, or mode." },
];

const services = [
  { title: "Air Freight", tagline: "Time-critical. Precision-executed.", img: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2070" },
  { title: "Ocean Freight", tagline: "Volume. Reliability. Global reach.", img: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070" },
  { title: "Cold Chain", tagline: "Temperature integrity. End-to-end.", img: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?q=80&w=2070" },
  { title: "Customs & Trade", tagline: "Compliance without compromise.", img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070" },
  { title: "Warehousing", tagline: "Control. Consolidation. Coordination.", img: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070" },
  { title: "Last-Mile", tagline: "The final mile. Same standard.", img:pic1 },
];

const differentiators = [
  {img:"https://plus.unsplash.com/premium_photo-1685227606429-1f83b396034f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Infrastructure Model", desc: "We operate logistics infrastructure — not a collection of services. The platform, the protocol, the coordination model, and the governance operate as one engineered system." },
  {img: "https://images.unsplash.com/photo-1568952433726-3896e3881c65?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Digital-Physical Integration", desc: "Platform intelligence and human coordination operate as one layer. Exceptions are managed in real time. Clients see what our team sees." },
  {img: "https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Institutional Accountability", desc: "Named account managers. Audit-ready documentation. SLA-grade response standards. Structured pricing. Consolidated billing. No opaque fees." },
  {img: "https://images.unsplash.com/photo-1523875194681-bedd468c58bf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Intelligence at Every Stage", desc: "Every shipment generates structured data: clearance timelines, temperature compliance, carrier performance. This intelligence refines corridor execution continuously." },
  {img:"https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",title: "Holdings-Grade Governance", desc: "Consylion operates within Consylion Holdings Inc. — providing institutional governance, long-term capital orientation, and corporate permanence." },
];

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative min-h-[90vh] flex items-center">
      <img src={heroImg} alt="Global cargo terminal at sunset" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide grid lg:grid-cols-2 gap-12 items-center py-20">
        <div>
          <p className="eyebrow mb-6 fade-in-up">Global Trade. Digitally Orchestrated.</p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6 fade-in-up stagger-1">
            <span>Global Trade.</span><br /> 
            <span className="italic text-gold/90">
              <Typewriter
                words={["Digitally Orchestrated.", "Precision Executed.", "Institutional Grade."]}
                loop={0} // 0 means infinite loop
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={3000}
              />
            </span>
                 </h1>
          <p className="text-base lg:text-lg text-primary-foreground/80 font-body leading-relaxed mb-4 max-w-xl fade-in-up stagger-2">
            Consylion Global Logistics™ operates the trade execution infrastructure that moves goods across the world's most complex and strategically significant supply chains.
          </p>
          <p className="text-primary-foreground/60 font-body text-sm mb-8 fade-in-up stagger-3">
            Air, ocean, cold chain, customs, and last-mile — unified through a single digital platform engineered for institutional precision.
          </p>
          <p className="text-primary-foreground font-body font-semibold text-lg mb-8 fade-in-up stagger-3">
            We do not move freight. We orchestrate trade.
          </p>
          <div className="flex flex-wrap gap-3 fade-in-up stagger-4">
            <Button variant="hero" size="lg" asChild><Link to="/contact">Get a Quote</Link></Button>
            <Button variant="hero-outline" size="lg" asChild><Link to="/track">Track a Shipment</Link></Button>
            <Button variant="hero-outline" size="lg" asChild><Link to="/business-accounts">Open Business Account</Link></Button>
          </div>
        </div>
        {/* Overlay cards */}
        <div className="hidden lg:flex flex-col gap-4">
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-5">
            <p className="eyebrow mb-2">Route Visualizer</p>
            <div className="flex items-center gap-3 text-primary-foreground font-body text-sm">
              <span>Lagos, NG 🇳🇬</span>
              <span className="flex-1 border-t border-dashed border-accent" />
              <span>Toronto, CA 🇨🇦</span>
            </div>
          </div>
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-5">
            <p className="eyebrow mb-2">Live Status</p>
            <div className="grid grid-cols-2 gap-3 text-primary-foreground font-body text-xs">
              <span>✓ Cold Chain Active</span>
              <span>✓ Customs Cleared</span>
              <span>✓ ETA: 3 days</span>
              <span>✓ Docs Complete</span>
            </div>
          </div>
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-5">
            <p className="eyebrow mb-2">Consylion Logistics OS™</p>
            <p className="text-primary-foreground/70 font-body text-xs">Real-Time Visibility · Six Active Modules</p>
          </div>
        </div>
      </div>
    </section>

    {/* POSITIONING */}
    <section className="section-padding bg-background">
      <div className="container-wide grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="eyebrow mb-4">A New Standard for Global Logistics</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-6">
            Logistics is not a service. It is an operating system.
          </h2>
          <p className="font-body text-foreground/70 leading-relaxed mb-6">
            Most logistics providers coordinate transactions. Consylion operates a unified execution architecture — connecting quoting, booking, customs, cold chain monitoring, documentation, and last-mile delivery into one accountable workflow.
          </p>
          <div className="font-body font-semibold text-foreground space-y-1 mb-6">
            <p>No handoffs.</p>
            <p>No fragmentation.</p>
            <p>No uncertainty.</p>
          </div>
          <p className="font-body text-foreground/60 text-sm italic border-l-2 border-accent pl-4">
            "Consylion transforms logistics from a fragmented service into a fully orchestrated system of execution."
          </p>
        </div>
        <div className="relative">
          <img src={oceanFreight} alt="Container ship at port" className="img-cinematic rounded-sm shadow-xl" width={1920} height={1080} loading="lazy" />
        </div>
      </div>
    </section>

    {/* PERFORMANCE STATS */}
    <section className="relative py-20">
      <img src={globalRoutes} alt="Global trade routes" className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide">
        <p className="eyebrow text-center mb-4">The Consylion Standard — Quantified</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground text-center mb-4">
          These are not marketing claims. They are operational requirements.
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-accent mb-2">{s.value}</p>
              <p className="font-body text-primary-foreground text-sm font-semibold mb-1">{s.label}</p>
              <p className="font-body text-primary-foreground/50 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

 {/* CAPABILITIES - BENTO STYLE */}
<section className="py-24 bg-white">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.4em] text-gold mb-4">Four Integrated Capabilities</p>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy">Logistics, Fully Orchestrated.</h2>
    </div>
    
    <div className="grid md:grid-cols-2 gap-px bg-divider border border-divider">
      {capabilities.map((c, i) => (
        <div key={i} className="group relative bg-white overflow-hidden p-12 transition-all duration-500">
          <div className="relative z-10 flex flex-col h-full">
            <div className="w-14 h-14 bg-navy flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
              <c.icon className="text-gold group-hover:text-navy transition-colors" size={28} />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy mb-4">{c.title}</h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-8 max-w-sm">{c.desc}</p>
            <div className="mt-auto overflow-hidden h-48 w-full opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

    {/* PLATFORM PREVIEW */}
    <section className="relative py-20">
      <img src={platformDashboard} alt="Consylion platform dashboard" className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide">
        <p className="eyebrow text-center mb-4">The Consylion Logistics OS™</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground text-center mb-4">
          One Platform. Every Shipment. Full Visibility.
        </h2>
        <p className="font-body text-primary-foreground/70 text-center max-w-2xl mx-auto mb-12">
          The operational backbone of every shipment we manage — a full-stack logistics operating system connecting every stage of the supply chain.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((m, i) => (
            <div key={i} className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-6">
              <h3 className="font-body text-base font-semibold text-accent mb-2">{m.name}</h3>
              <p className="font-body text-primary-foreground/70 text-sm">{m.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-10">
          <Button variant="hero" size="lg" asChild><Link to="/platform">Explore the Platform</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/contact">Request a Demo</Link></Button>
        </div>
      </div>
    </section>

    {/* SERVICES - IMAGE CARDS */}
<section className="py-24 bg-cream overflow-hidden">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.4em] text-gold mb-4">Six Integrated Service Lines</p>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy">Full-Spectrum Logistics.</h2>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((s, i) => (
        <div key={i} className="group relative h-[450px] bg-navy overflow-hidden cursor-pointer">
          {/* Background Image */}
          <img 
            src={s.img} 
            alt={s.title} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
          
          {/* Content */}
          <div className="relative h-full p-10 flex flex-col justify-end z-10">
            <div className="w-0 group-hover:w-12 h-1 bg-gold mb-6 transition-all duration-500" />
            <h3 className="text-white font-heading text-2xl font-bold mb-2">{s.title}</h3>
            <p className="text-gold font-body text-sm uppercase tracking-widest font-bold mb-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">{s.tagline}</p>
            <Link to="/contact" className="flex items-center gap-2 text-white/70 text-xs uppercase tracking-tighter font-bold hover:text-gold transition-colors">
              Request Execution <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ))}
    </div>
    
    <div className="flex justify-center gap-6 mt-16">
      <Button size="lg" variant="gold" asChild className="px-10"><Link to="/services">View All Services</Link></Button>
      <Button size="lg" variant="outline" asChild className="px-10 border-navy text-navy"><Link to="/contact">Service Quote</Link></Button>
    </div>
  </div>
</section>

{/* WHY CONSYLION - THE SPLIT LAYOUT */}
<section className="py-24 bg-white border-t border-divider">
  <div className="container mx-auto px-6">
    <div className="grid lg:grid-cols-3 gap-16">
      <div className="lg:col-span-1">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.4em] text-gold mb-4 text-left">The Difference</p>
        <h2 className="font-heading text-4xl font-bold text-navy mb-8">A Different Standard of Execution.</h2>
        <p className="text-muted-foreground font-body leading-relaxed mb-8">
          We have engineered every layer of the supply chain to eliminate the fragmentation common in traditional freight forwarding.
        </p>
        <Button variant="link" className="text-gold p-0 h-auto font-bold uppercase tracking-widest text-xs">Read the Protocol <ArrowRight size={16} className="ml-2" /></Button>
      </div>
      
      <div className="lg:col-span-2 space-y-px bg-divider border border-divider">
        {differentiators.map((d, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-8 items-center bg-white p-10 group hover:bg-cream transition-colors duration-300">
            <span className="font-heading text-5xl font-black text-divider group-hover:text-gold/20 transition-colors">0{i + 1}</span>
            <div className="flex-1">
              <h3 className="font-heading text-xl font-bold text-navy mb-2 uppercase tracking-tight">{d.title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
            </div>
            {/* Optional Small Detail Image */}
            <div className="hidden md:block w-24 h-24 overflow-hidden rounded-full border border-divider">
                <img src={d.img} className="w-full h-full object-cover grayscale" alt="iconic" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

    {/* CASE STUDY PREVIEW */}
    <section className="relative py-20">
      <img src={coldChain} alt="Cold chain facility" className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow mb-4">Execution on Record</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Cold Chain Integrity — Documented, Verified, Delivered.
          </h2>
          <p className="font-body text-primary-foreground/70 mb-6">
            A temperature-sensitive shipment requiring continuous 2°C–4°C control across a multi-modal international movement.
          </p>
          <ul className="space-y-2 font-body text-primary-foreground/80 text-sm mb-8">
            <li>✓ Zero deviations</li>
            <li>✓ 100% product integrity</li>
            <li>✓ Quarterly recurring shipments under Business Account</li>
          </ul>
          <div className="flex gap-3">
            <Button variant="hero" asChild><Link to="/case-studies">Read Full Case Study</Link></Button>
            <Button variant="hero-outline" asChild><Link to="/contact">Start Your Shipment</Link></Button>
          </div>
        </div>
        <div className="hidden lg:grid grid-cols-3 gap-4">
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-4 text-center">
            <p className="font-heading text-2xl font-bold text-accent">1,347</p>
            <p className="font-body text-primary-foreground/60 text-xs mt-1">Data Points Logged</p>
          </div>
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-4 text-center">
            <p className="font-heading text-2xl font-bold text-accent">0</p>
            <p className="font-body text-primary-foreground/60 text-xs mt-1">Deviations</p>
          </div>
          <div className="bg-card/10 backdrop-blur-md border border-primary-foreground/10 rounded-sm p-4 text-center">
            <p className="font-heading text-2xl font-bold text-accent">100%</p>
            <p className="font-body text-primary-foreground/60 text-xs mt-1">Product Integrity</p>
          </div>
        </div>
      </div>
    </section>

    {/* BUSINESS ACCOUNTS CTA */}
    <section className="section-padding bg-background">
      <div className="container-wide text-center max-w-3xl mx-auto">
        <p className="eyebrow mb-4">For Organizations That Operate at Scale</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
          A logistics partnership engineered for institutional supply chains.
        </h2>
        <p className="font-body text-foreground/60 mb-8">
          A Consylion Business Account provides structured pricing, named account management, full platform access, consolidated billing, and a single point of accountability across your entire logistics program.
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" asChild><Link to="/business-accounts">Open a Business Account</Link></Button>
          <Button variant="outline" size="lg" asChild><Link to="/contact">Speak to Our Team</Link></Button>
        </div>
      </div>
    </section>

    {/* FINAL CTA */}
    <section className="relative py-20">
      <img src={heroImg} alt="Global trade infrastructure" className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
        <p className="eyebrow mb-4">Ready to Move</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
          The infrastructure is ready. Is your supply chain using it?
        </h2>
        <p className="font-body text-primary-foreground/70 mb-8">
          Consylion is not a vendor you engage for a shipment. It is the infrastructure you build your logistics program on — platform, protocol, people, and institutional standard.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Get a Quote</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/business-accounts">Open Business Account</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/platform">Request Platform Access</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
