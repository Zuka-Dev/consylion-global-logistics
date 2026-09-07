import { Plane, Ship, Thermometer, ShieldAlert, Warehouse, Truck } from "lucide-react";
import { motion } from "framer-motion";
import pic5 from "@/assets/pic5.png";
import SectionHeading from "./SectionHeading";

const CorridorScale = () => {
  const modules = [
    { 
      label: "Air Freight", 
      value: "Consolidated and full-charter; IATA-certified origin handling; cold-chain air options.",
      standard: "Pre-arrival Canada Border Services Agency filing; Track™ visibility from acceptance to delivery",
      icon: <Plane size={20} />,
      img:"https://images.unsplash.com/photo-1628354215124-dd0ab72828ac?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      label: "Ocean Freight", 
      value: "Full Container Load and Less than Container Load; all major port operations; Bill of Lading management",
      standard: "Container tracking via Track™; inland coordination to final delivery point",
      icon: <Ship size={20} />,
      img:"https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      label: "Cold Chain", 
      value: "Continuous 15-minute monitoring; Canadian Food Inspection Agency and Canada Border Services Agency documentation auto-generated",
      standard: "Zero-deviation target; threshold alerts; full temperature archive",
      icon: <Thermometer size={20} />,
      img:"https://images.unsplash.com/photo-1720811559371-7b0ebd219127?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      label: "Customs and Trade", 
      value: "Dual-corridor brokerage; Harmonized System code classification; denied-party screening.",
      standard: "98%+ first-pass clearance; pre-arrival filing standard",
      icon: <ShieldAlert size={20} />,
      img:"https://images.unsplash.com/photo-1615992174118-9b8e9be025e7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      label: "Warehousing", 
      value: "Origin consolidation; warehouse receipt; pick, pack, cross-dock.",
      standard: "Inventory visibility via Connect™; full Docs™ integration",
      icon: <Warehouse size={20} />,
      img:"https://images.unsplash.com/photo-1644079446600-219068676743?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      label: "Last-Mile",
      value: "National coverage; cold-chain options; scheduled delivery",
      standard: "Proof of delivery captured and archived in Docs™ within minutes of confirmation",
      icon: <Truck size={20} />,
      img:"https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?q=80&w=1089&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
  ];

  return (
    <section className="relative py-32 bg-white overflow-hidden border-b border-divider">
      <div className="container-wide relative z-10">
        
        {/* Top Segment: Content & Asymmetric Side-by-Side Image Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading 
              eyebrow="Corridor Scale" 
              title="Built for Complexity. Ready for Any Corridor."
              centered={false}
            />
            <div className="space-y-4 font-body text-navy/80 text-base leading-relaxed max-w-xl">
              <p>
                Our infrastructure is engineered for environments where precision, compliance, and visibility determine outcomes.
              </p>
              <p>
                Our operating model supports any origin, any destination, across air, ocean, cold chain, and last-mile networks — 
                with institutional-grade execution at every stage. We built for complexity so we could operate anywhere. The
                infrastructure is proven. The scalability is inherent.
              </p>
            </div>
          </div>

          {/* High-Status Dual Corridor Banner Container */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 items-stretch bg-cream border border-divider shadow-xl overflow-hidden min-h-[220px]">
            <div className="sm:col-span-4 relative min-h-[150px] bg-navy overflow-hidden">
              <img 
                src={pic5} 
                alt="Trade corridor global infrastructure" 
                className="w-full h-full object-cover opacity-60 grayscale" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-cream/10" />
            </div>
            <div className="sm:col-span-8 p-8 flex flex-col justify-center space-y-3">
              <div className="flex items-center gap-3">
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Nigeria Origin Presence — Consylion Global Logistics Ltd.
                </h4>
              </div>
              <p className="font-body text-navy/70 text-xs leading-relaxed">
                Consylion Global Logistics Inc. (Canada) and its Nigerian subsidiary Consylion Global Logistics Ltd. provide permanent, locally governed operations on both ends of the Nigeria–Canada trade corridor — delivering freight forwarding, customs clearing, warehousing, and last-mile execution with institutional-grade precision at origin and destination.
              </p>
            </div>
          </div>
        </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 border border-navy/10 bg-cream/20">
  {modules.map((mod, idx) => (
    <motion.div
      key={idx}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      className="group relative h-[520px] overflow-hidden bg-navy border border-navy/5"
    >
      {/* Asset Layer */}
      <img 
        src={mod.img} 
        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
        alt={mod.label} 
      />
      
      {/* Deep Premium Gradient Shield */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent opacity-95 group-hover:opacity-85 transition-opacity" />
      
      {/* Context Block Layer: Transformed into a fully independent Flexbox context */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-24 group-hover:translate-y-0 transition-transform duration-500 z-10">
        
        {/* Micro Tech Branding Badge */}
        <div className="w-10 h-10 bg-gold/10 flex items-center justify-center mb-6 border border-gold/30 shrink-0">
          <div className="text-gold flex items-center justify-center">
            {mod.icon}
          </div>
        </div>
        
        {/* Unified Height Title block forced to a strict 2-line vertical envelope */}
        <div className="w-full h-16 flex flex-col justify-end mb-4 shrink-0">
          <h3 className="text-white font-heading text-2xl font-bold uppercase tracking-wider line-clamp-2 leading-snug">
            {mod.label}
          </h3>
        </div>
        
        {/* Clean Static Flex-box with absolute opacity transitions — fixes the alignment drift */}
        <div className="h-20 w-full relative shrink-0">
          <p className="text-white/0 group-hover:text-white/80 font-body text-sm leading-relaxed transition-all duration-500 delay-100 line-clamp-3">
            {mod.value}
          </p>
        </div>
        
        {/* Operational Standard Label: Locked to the bottom flex layout rule */}
        <div className="mt-6 pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150 shrink-0">
          <p className="font-mono italic text-gold/90 text-xs leading-relaxed line-clamp-1">
            {mod.standard}
          </p>
        </div>

      </div>
    </motion.div>
  ))}
</div>

      </div>
    </section>
  );
};

export default CorridorScale;


