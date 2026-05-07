import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Shield, Lock, Gavel, Scale, FileText, CheckCircle2 } from "lucide-react";

// Content Structure
const legalSections = [
  {
    id: "privacy",
    title: "Privacy Policy",
    icon: Lock,
    path: "/legal/privacy",
    content: (
      <div className="space-y-8">
        <p className="font-body text-lg text-navy/80 leading-relaxed">
          Consylion Global Logistics™ processes information solely to deliver logistics infrastructure, platform functionality, and client support. We do not sell, rent, or trade personal data. All data is encrypted, access-controlled, and governed under the compliance standards of Consylion Holdings Inc.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            "Operational shipment data",
            "Platform usage data",
            "Compliance documentation",
            "Contact and account information"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-6 bg-ivory border border-divider">
              <CheckCircle2 className="text-gold" size={18} />
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-navy">{item}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: "terms",
    title: "Terms of Service",
    icon: Gavel,
    path: "/legal/terms",
    content: (
      <div className="space-y-8">
        <p className="font-body text-lg text-navy/80 leading-relaxed">
          By using the Consylion Logistics OS™ or any Consylion service, you agree to operate within our governance framework. Adherence to these protocols ensures the integrity of the global logistics ecosystem.
        </p>
        <ul className="space-y-4">
          {[
            "Accurate and lawful submission of shipment data",
            "Compliance with all applicable trade regulations",
            "Use of platform modules in accordance with operational protocols",
            "Adherence to data security and confidentiality requirements"
          ].map((text, i) => (
            <li key={i} className="flex gap-4 items-start font-body text-charcoal/70 border-l-2 border-gold pl-6 py-2">
              <span className="text-sm">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: "compliance",
    title: "Compliance & Governance",
    icon: Scale,
    content: (
      <div className="space-y-8 text-center max-w-2xl mx-auto py-10">
        <Scale className="mx-auto text-gold mb-6" size={48} strokeWidth={1} />
        <h3 className="font-heading text-2xl font-bold text-navy">The Consylion Standard</h3>
        <p className="font-body text-charcoal/70 leading-relaxed">
          Consylion operates under the governance of Consylion Holdings Inc., applying institutional standards across data security, regulatory compliance, documentation accuracy, temperature-controlled cargo handling, customs and trade protocols, and audit readiness.
        </p>
      </div>
    )
  },
  {
    id: "security",
    title: "Data Security",
    icon: Shield,
    content: (
      <div className="space-y-12">
        <div className="bg-navy p-10 text-white relative overflow-hidden">
           <div className="relative z-10">
             <h3 className="font-heading text-xl font-bold mb-4 text-white">Architecture of Trust</h3>
             <p className="font-body text-white/60 text-sm italic">"Security is not a feature. It is a requirement."</p>
           </div>
           <Shield className="absolute right-[-20px] bottom-[-20px] text-gold/10" size={180} />
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            { t: "Encryption", d: "Encrypted data at rest and in transit using institutional standards." },
            { t: "Access Control", d: "Strict role-based permissions and identity verification." },
            { t: "Monitoring", d: "Continuous observation and anomaly detection across all nodes." },
            { t: "Audit Logging", d: "Comprehensive immutable logs across all platform modules." },
            { t: "API Integrity", d: "Secure Application Programming Interface integrations." },
            { t: "Frameworks", d: "Full compliance with global data protection frameworks." },
          ].map((item, i) => (
            <div key={i} className="border-b border-divider pb-6">
              <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-[0.2em] mb-2">{item.t}</h4>
              <p className="font-body text-charcoal/60 text-sm">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }
];

const Legal = () => {
  const [activeTab, setActiveTab] = useState("privacy");

  return (
    <Layout>
      {/* 01. HERO SECTION */}
      <section className="relative h-[65vh] flex items-center justify-start overflow-hidden bg-navy border-b border-gold/20">
      
      {/* 1. BACKGROUND IMAGE - ANIMATED & OPTIMIZED */}
      <motion.img 
        src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1920" // Replaced with higher resolution for hero
        alt="Institutional Governance Portal" 
        className="absolute inset-0 w-full h-full object-cover grayscale-[30%] z-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }} // Slight fade-in and scale-down
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* 2. GRADIENT OVERLAY - HIGH CONTRAST */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent z-10" />
        
      {/* 3. CONTENT CONTAINER - ALIGNED & ANIMATED */}
      <div className="relative z-20 container-wide py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }} // Staggered entry
          className="max-w-3xl text-left"
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
            Consylion Governance Portal
          </p>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1]">
            Legal & <br />
            <span className="italic text-gold/90">Compliance.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
            Our legal framework is designed to protect the integrity of the logistics 
            infrastructure and the data of the global organizations that rely on it.
          </p>
        </motion.div>
      </div>
    </section>

      {/* 02. TABBED INTERFACE */}
      <section className="bg-white min-h-[70vh]">
        <div className="container-wide py-20">
          <div className="grid lg:grid-cols-4 gap-12 items-start">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 space-y-2 sticky top-32">
              {legalSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`w-full flex items-center gap-4 p-5 transition-all duration-300 group border ${
                    activeTab === section.id 
                    ? "bg-navy border-navy text-gold" 
                    : "bg-transparent border-transparent text-navy/40 hover:bg-ivory hover:text-navy"
                  }`}
                >
                  <section.icon size={18} strokeWidth={1.5} />
                  <span className="font-heading text-[10px] font-bold uppercase tracking-widest text-left">
                    {section.title}
                  </span>
                </button>
              ))}
              
              <div className="mt-12 p-6 border border-divider bg-ivory/50">
                <FileText className="text-gold mb-4" size={20} />
                <p className="font-body text-[10px] uppercase font-bold text-navy/40 tracking-widest mb-2">Legal Help Desk</p>
                <p className="font-body text-xs text-charcoal/60 leading-relaxed">
                  For specific regulatory or compliance inquiries, please contact our Legal Affairs team.
                </p>
              </div>
            </div>

            {/* Content Display */}
            <div className="lg:col-span-3 min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-10 border-b border-divider pb-8 flex items-center justify-between">
                    <h2 className="font-heading text-3xl font-bold text-navy">
                      {legalSections.find(s => s.id === activeTab)?.title}
                    </h2>
                    <span className="font-body text-[10px] uppercase tracking-widest text-gold font-bold">
                      Institutional Record // 2026.0
                    </span>
                  </div>

                  {legalSections.find(s => s.id === activeTab)?.content}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* 03. FOOTER NOTE */}
      <section className="py-12 bg-ivory border-t border-divider">
        <div className="container-wide text-center">
          <p className="font-body text-[9px] uppercase tracking-[0.3em] text-navy/30">
            © 2026 Consylion Holdings Inc. All rights reserved. Registered logistics infrastructure.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;