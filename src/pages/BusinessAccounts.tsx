import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import heroImg from "@/assets/hero-terminal.jpg";

const features = [
  { title: "Named Account Manager", desc: "A logistics professional accountable for your supply chain — not a queue or ticket system.", img: "https://images.unsplash.com/photo-1590402494693-bd0499aefe00?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Structured Pricing Frameworks", desc: "Pre-agreed rates with full transparency and quarterly market benchmark reviews.", img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" },
  { title: "Consolidated Billing", desc: "Invoices by shipment or cost centre — audit-ready and formatted for procurement systems.", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800" },
  { title: "Full Platform Access", desc: "FreightFlow™, Track™, ColdChain™, Docs™, Connect™, Billing™ — all modules included.", img: "https://images.unsplash.com/photo-1670367248899-a7d385c732b5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Priority Coordination", desc: "Guaranteed priority handling during peak periods, exceptions, and escalations.", img: "https://images.unsplash.com/photo-1575029645540-d0873b4c25d1?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { title: "Governance and Reporting", desc: "Full shipment archives, compliance logs, and quarterly corridor intelligence briefings.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
];

const onboarding = [
  { stage: "Discovery & Mapping", desc: "Assessment of supply chain cargo types and regulatory requirements.", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" },
  { stage: "Pricing Configuration", desc: "Automated rate structures loaded into FreightFlow™.", img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800" },
  { stage: "Platform Activation", desc: "Full Logistics OS™ access with custom roles and permissions.", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" },
  { stage: "Compliance Setup", desc: "Customs requirements and compliance workflows aligned with your profile.", img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800" },
  { stage: "First Shipment Execution", desc: "Your first movement runs under full platform visibility and management.", img: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=800" },
];

const BusinessAccounts = () => (
  <Layout>
    {/* 01. CINEMATIC HERO */}
    <section className="relative h-[70vh] flex items-center overflow-hidden">
      <img src={heroImg} alt="Institutional logistics" className="absolute inset-0 w-full h-full object-cover grayscale-[30%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
      
      <div className="relative z-10 container-wide py-20 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">Partnership at Institutional Standard</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            Built for Organizations <br />
            <span className="italic text-gold/90">That Require More.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
            A Business Account is a structured logistics partnership designed for organizations that require visibility, compliance, and execution discipline.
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
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">Account Features</p>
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
              <img src={f.img} alt={f.title} className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
                <h3 className="font-heading text-lg font-bold text-white uppercase tracking-widest mb-4 group-hover:text-gold transition-colors">{f.title}</h3>
                <div className="h-px w-8 bg-gold mb-4 group-hover:w-full transition-all duration-700" />
                <p className="font-body text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* 03. ONBOARDING STORYBOARD */}
    <section className="py-24 bg-ivory">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">Activation Protocol</p>
          <h2 className="font-heading text-4xl font-bold text-navy">Onboarding Progression.</h2>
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
                <img src={o.img} alt={o.stage} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Text Segment */}
              <div className="w-full md:w-2/3 bg-white p-10 flex flex-col justify-center transition-colors group-hover:bg-navy">
                <div className="flex items-center gap-6">
                  <span className="font-heading text-4xl font-bold text-gold/20 group-hover:text-gold/40">0{i+1}</span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy group-hover:text-gold transition-colors mb-2">{o.stage}</h3>
                    <p className="font-body text-charcoal/60 group-hover:text-white/60 text-sm leading-relaxed max-w-lg">{o.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button variant="hero" size="xl" className="px-16" asChild>
            <Link to="/contact">Initiate Onboarding</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default BusinessAccounts;