import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, Filter } from "lucide-react";
import globalRoutes from "@/assets/last-mile.jpg";

const categories = [
  { name: "All", focus: "All intelligence reports" },
  { name: "Trade Strategy", focus: "Macro trends, corridor analysis, and emerging risks" },
  { name: "Cold Chain", focus: "Temperature integrity and monitoring protocols" },
  { name: "Import Readiness", focus: "Documentation and border agency preparation" },
  { name: "Logistics Technology", focus: "Platform architecture and API integration" },
  { name: "Operational Excellence", focus: "Execution discipline and cost optimization" },
];

const articles = [
  { 
    category: "Trade Strategy", 
    title: "Global Trade Corridors 2026: Volume Shifts and Regulatory Trends", 
    date: "March 2026",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    excerpt: "Analysis of the Nigeria-Canada corridor performance and shifting North American customs standards."
  },
  { 
    category: "Cold Chain", 
    title: "Temperature Compliance Across Long-Distance Supply Chains", 
    date: "February 2026",
    img: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800",
    excerpt: "Technical protocols for maintaining 2°C–4°C integrity across multi-modal international handoffs."
  },
  { 
    category: "Import Readiness", 
    title: "Preparing for Border Agencies: Documentation and Clearance Standards", 
    date: "January 2026",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
    excerpt: "A guide to achieving 98%+ first-pass customs clearance through pre-arrival documentation."
  },
  { 
    category: "Logistics Technology", 
    title: "The Role of API Integration in Modern Supply Chain Architecture", 
    date: "December 2025",
    img: "https://images.unsplash.com/photo-1761195696518-6384573549ea?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt: "How Consylion Logistics OS™ Connects to client ERP systems for real-time inventory visibility."
  },
  { 
    category: "Operational Excellence", 
    title: "Building Exception Management Protocols for Complex Corridors", 
    date: "November 2025",
    img: "https://images.unsplash.com/photo-1650978810653-112cb6018092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt: "Institutional methods for managing shipment exceptions and multi-node operational verification."
  },
  { 
    category: "Trade Strategy", 
    title: "Regulatory Changes Affecting Cross-Border Food Movements", 
    date: "October 2025",
    img: "https://images.unsplash.com/photo-1651340981821-b519ad14da7c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt: "Evaluating the impact of updated Canadian Food Inspection Agency (CFIA) filing requirements."
  },
];

const Insights = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredArticles = useMemo(() => {
    if (activeFilter === "All") return articles;
    return articles.filter(a => a.category === activeFilter);
  }, [activeFilter]);

  return (
    <Layout>
      {/* 01. HERO */}
  <section className="relative min-h-[60vh] flex items-center justify-start overflow-hidden">
        <img 
          src={globalRoutes} 
          alt="Intelligence Desk" 
          className="absolute inset-0 w-full h-full object-cover grayscale-[30%] scale-105" 
        />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
        
      <div className="relative z-10 container-wide py-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
              Consylion Intelligence Desk
            </p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
              Trade Intelligence. <br />
              <span className="italic text-gold/90 text-4xl md:text-5xl">Delivered with Institutional Depth.</span>
            </h1>
            <p className="font-body text-white/70 text-lg leading-relaxed max-w-xl">
              Analysis, regulatory updates, and operational guidance informed by real-world 
              data from the Consylion Logistics OS™.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 02. FILTER BAR */}
      <section className="sticky top-20 z-40 bg-white border-b border-divider shadow-sm">
        <div className="container-wide py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
              <Filter size={14} className="text-gold shrink-0 mr-2" />
              {categories.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setActiveFilter(c.name)}
                  className={`px-4 py-2 text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-all duration-300 ${
                    activeFilter === c.name 
                    ? "bg-navy text-gold" 
                    : "text-navy/40 hover:text-navy hover:bg-ivory"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="hidden lg:flex items-center gap-2 text-navy/40 text-[10px] uppercase font-bold tracking-tighter">
              <Search size={14} /> Search Intelligence
            </div>
          </div>
        </div>
      </section>

      {/* 03. ARTICLES GRID */}
      <section className="py-24 bg-ivory min-h-[800px]">
        <div className="container-wide">
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode='popLayout'>
              {filteredArticles.map((a, i) => (
                <motion.article
                  layout
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex flex-col bg-white border border-divider hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={a.img} 
                      alt={a.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                    />
                    <div className="absolute top-6 left-6">
                      <span className="bg-navy/90 backdrop-blur-md text-gold text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">
                        {a.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-10 flex flex-col flex-grow">
                    <span className="font-body text-[10px] uppercase tracking-widest text-charcoal/40 mb-4 block">
                      {a.date} — Intelligence Report
                    </span>
                    <h3 className="font-heading text-xl font-bold text-navy mb-4 leading-snug group-hover:text-gold transition-colors duration-300">
                      {a.title}
                    </h3>
                    <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-8 flex-grow">
                      {a.excerpt}
                    </p>
                    <div className="pt-6 border-t border-divider flex items-center justify-between">
                      <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy group-hover:text-gold transition-colors flex items-center gap-2">
                        Access Report <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-40">
              <p className="font-heading text-2xl text-navy/20 uppercase tracking-widest italic">
                No intelligence reports in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 04. NEWSLETTER / FOOTER CTA */}
      <section className="py-24 bg-navy text-white text-center border-t border-gold/20">
        <div className="container-wide max-w-2xl">
          <p className="font-body text-gold text-xs font-bold uppercase tracking-widest mb-6">Stay Informed</p>
          <h2 className="font-heading text-3xl text-white md:text-4xl font-bold mb-8">
            Get Intelligence Updates Delivered Directly to Your Team.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <input 
              type="email" 
              placeholder="Institutional Email Address" 
              className="bg-white/5 border border-white/10 px-6 py-4 flex-grow font-body text-sm focus:outline-none focus:border-gold transition-colors"
            />
            <Button className="bg-gold text-navy hover:bg-white rounded-none px-10 h-14 font-bold uppercase tracking-widest text-[10px]">
              Subscribe
            </Button>
          </div>
          <p className="text-white/40 text-[10px] mt-6 font-body uppercase tracking-tighter">
            By subscribing, you agree to receive trade updates and operational reports.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Insights;