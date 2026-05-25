import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, animate } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ArrowRight, BarChart3, ShieldCheck, Thermometer, Globe, Zap } from "lucide-react";

// Asset Imports
import globalRoutes from "@/assets/global-routes.jpg";
import coldChain from "@/assets/cold-chain.jpg";
import pic7 from "@/assets/pic7.png";
import pic8 from "@/assets/pic8.png";
import pic9 from "@/assets/pic9.png";
import pic10 from "@/assets/pic10.png";

// --- REUSABLE COUNTER COMPONENT ---
const Counter = ({ value, duration = 2 }: { value: string; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  
  const numericValue = parseInt(value.replace(/,/g, "").replace("%", ""), 10);
  const isPercent = value.includes("%");

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: duration,
        ease: "easeOut",
        onUpdate(value) {
          if (ref.current) {
            const formatted = Math.floor(value).toLocaleString();
            ref.current.textContent = isPercent ? `${formatted}%` : formatted;
          }
        },
      });
      return () => controls.stop();
    }
  }, [numericValue, isInView, isPercent, duration]);

  return <span ref={ref}>0{isPercent && "%"}</span>;
};

const CaseStudies = () => (
  <Layout>
    {/* 01. HERO SECTION - INSTITUTIONAL VERIFICATION */}
    <section className="relative h-[75vh] flex items-center justify-start overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Global trade network" 
        className="absolute inset-0 w-full h-full object-cover scale-105 grayscale-[40%]" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
      
      <div className="relative z-10 container-wide w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-left"
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
            Real Operations. // Real Data. // Real Results.
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-8">
            Execution You <br />
            <span className="italic text-gold/90">Can Verify.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
            Consylion’s infrastructure is built to perform under the highest levels of regulatory pressure. 
            Our case studies are documented records of execution, supported by full audit trails.
          </p>
        </motion.div>
      </div>
    </section>

    {/* 02. FEATURED CASE STUDY - THE COLD CHAIN STANDARD */}
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container-wide grid lg:grid-cols-2 gap-20 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">Featured Case Study — Cold Chain</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy mb-8 leading-tight">
            Zero Deviation Cold Chain — Documented End to End.
          </h2>
          <p className="font-body text-charcoal/70 text-lg leading-relaxed mb-10">
            A temperature-sensitive food shipment requiring continuous 2°C–4°C control across a multi-modal international movement involving certified origin pickup and air freight.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-4">
              <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-2">The Challenge</h4>
              <p className="text-sm text-charcoal/60 font-body">Previous providers failed to maintain temperature continuity across multi-modal handoffs, triggering regulatory holds.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-2">The Approach</h4>
              <p className="text-sm text-charcoal/60 font-body">Continuous ColdChain™ monitoring with 1,347 data points and pre-arrival documentation submitted 48h prior.</p>
            </div>
          </div>

          <Button className="bg-navy text-white hover:bg-gold hover:text-navy rounded-none px-10 h-16 font-bold uppercase tracking-widest text-[10px]" asChild>
            <Link to="/contact">Discuss Your Shipment <ArrowRight size={14} className="ml-2" /></Link>
          </Button>
        </motion.div>

        <div className="relative group">
          {/* Vertical Scanline Decoration */}
          <div className="absolute top-0 left-0 w-1 h-0 bg-gold group-hover:h-full transition-all duration-1000 z-20" />
          
          <img 
            src={coldChain} 
            alt="Cold Chain Execution" 
            className="img-cinematic shadow-2xl grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" 
          />

          {/* COUNTER BOX */}
          <div className="absolute inset-x-0 bottom-0 p-8 grid grid-cols-3 gap-4 bg-navy text-white shadow-2xl translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
            {[
              { val: "1,347", label: "Data Points", icon: BarChart3 },
              { val: "0", label: "Deviations", icon: Thermometer },
              { val: "100%", label: "Integrity", icon: ShieldCheck },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="font-heading text-2xl md:text-3xl font-bold text-gold">
                  {stat.val === "0" ? "0" : <Counter value={stat.val} />}
                </p>
                <p className="font-body text-[9px] uppercase tracking-widest text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* 03. CASE STUDY GRID - SECTOR-SPECIFIC RECORDS */}
    <section className="py-24 bg-ivory border-y border-divider">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4 text-center">Ecosystem Records</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy">Execution Across Industries.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-1">
          {[
            { 
              img: pic7, 
              category: "Pharmaceutical", 
              title: "Biologics Transport", 
              outcome: "Zero deviations. Full audit archive. Approved for recurring clinical shipments.",
              points: ["Continuous temp logging", "Auto-generated Docs™"] 
            },
            { 
              img: "https://images.unsplash.com/photo-1493946740644-2d8a1f1a6aff?q=80&w=1190&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
              category: "Industrial", 
              title: "Supply Chain Stabilization", 
              outcome: "Lead time variability reduced by 42%. Production delays eliminated.",
              points: ["Track™ real-time tracing", "ERP Integration"] 
            },
            { 
              img: "https://images.unsplash.com/photo-1627915589334-14a3c3e3a741?q=80&w=1237&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
              category: "Retail", 
              title: "Distribution Optimization", 
              outcome: "Inventory accuracy increased. Delivery windows tightened. Costs reduced.",
              points: ["SKU-level visibility", "Docs™ POD Archive"] 
            },
            { 
              img: "https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
              category: "Perishables", 
              title: "Regulatory Precision", 
              outcome: "Zero spoilage. First-submission compliance. Expanded seasonal volumes.",
              points: ["Pre-arrival CFIA filing", "Cold chain last-mile"] 
            },
          ].map((cs, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative h-[500px] overflow-hidden bg-navy"
            >
              <img 
                src={cs.img} 
                alt={cs.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700" 
              />
              
              <div className="absolute inset-0 p-12 flex flex-col justify-end z-10">
                <p className="text-gold font-bold text-[10px] uppercase tracking-widest mb-2">{cs.category}</p>
                <h3 className="font-heading text-2xl font-bold text-white mb-6 max-w-xs">{cs.title}</h3>
                
                <div className="space-y-2 mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {cs.points.map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-white/60 text-xs font-body">
                      <div className="w-1 h-1 bg-gold rounded-full" /> {p}
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="font-body text-sm text-accent font-bold italic">{cs.outcome}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* 04. FINAL CTA - THE PROVEN SYSTEM */}
    <section className="py-24 bg-navy text-white text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8 text-white">
          The Infrastructure is Proven. <br />
          <span className="italic text-gold">Your Supply Chain Can Run On It.</span>
        </h2>
        <p className="font-body text-white/60 text-lg max-w-2xl mx-auto mb-12">
          Consylion delivers documented, repeatable, institutional-grade logistics execution across global industries and corridors.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-gold text-navy hover:bg-white rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/contact">Start Your Shipment</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-navy rounded-none px-12 h-16 font-bold" asChild>
            <Link to="/business-accounts">Open Account</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default CaseStudies;