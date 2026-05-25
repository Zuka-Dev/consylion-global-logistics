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
      icon: <Plane size={20} />
    },
    { 
      label: "Ocean Freight", 
      value: "Full Container Load and Less than Container Load; all major port operations; Bill of Lading management",
      standard: "Container tracking via Track™; inland coordination to final delivery point",
      icon: <Ship size={20} />
    },
    { 
      label: "Cold Chain", 
      value: "Continuous 15-minute monitoring; Canadian Food Inspection Agency and Canada Border Services Agency documentation auto-generated",
      standard: "Zero-deviation target; threshold alerts; full temperature archive",
      icon: <Thermometer size={20} />
    },
    { 
      label: "Customs and Trade", 
      value: "Dual-corridor brokerage; Harmonized System code classification; denied-party screening.",
      standard: "98%+ first-pass clearance; pre-arrival filing standard",
      icon: <ShieldAlert size={20} />
    },
    { 
      label: "Warehousing", 
      value: "Origin consolidation; warehouse receipt; pick, pack, cross-dock.",
      standard: "Inventory visibility via Connect™; full Docs™ integration",
      icon: <Warehouse size={20} />
    },
    {
      label: "Last-Mile",
      value: "National coverage; cold-chain options; scheduled delivery",
      standard: "Proof of delivery captured and archived in Docs™ within minutes of confirmation",
      icon: <Truck size={20} />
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

        {/* Bottom Segment: Editorial System Matrix */}
        <div className="border-t border-navy/10 pt-12">
          
          {/* Clean 3-Column Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-gradient-to-b from-cream/30 to-cream/5 border border-divider p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden group hover:border-gold/30 hover:bg-white transition-all duration-500 border-l-4 border-l-navy/20 hover:border-l-gold shadow-[0_4px_30px_rgba(0,0,0,0.01)] backdrop-blur-sm"
              >
                {/* Top-Right Decorative Fine Mechanical Circle Ring */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-navy/[0.04] group-hover:border-gold/20 flex items-center justify-center transition-colors duration-500">
                  <div className="w-8 h-8 rounded-full border border-dashed border-navy/[0.06] group-hover:border-gold/30 animate-[spin_20s_linear_infinite]" />
                </div>

                {/* Subtle Inline Large Watermark Background Icon */}
                <div className="absolute right-4 bottom-4 text-navy/[0.01] scale-[4] pointer-events-none select-none group-hover:text-gold/[0.02] group-hover:scale-[4.2] transition-all duration-700 ease-out">
                  {mod.icon}
                </div>

                <div className="space-y-6 relative z-10">
                  {/* Icon Branding Container */}
                  <div className="text-navy/80 group-hover:text-gold transition-colors duration-300">
                    <div className="w-10 h-10 border border-navy/10 bg-white shadow-xs flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5 transition-all duration-500">
                      {mod.icon}
                    </div>
                  </div>

                  {/* Header */}
                  <h3 className="text-lg font-heading font-bold text-navy uppercase tracking-widest group-hover:translate-x-1 transition-transform duration-300">
                    {mod.label}
                  </h3>
                  
                  {/* Detailed Specifications */}
                  <div className="space-y-3">
                    <p className="text-navy/70 font-body text-xs leading-relaxed min-h-[55px]">
                      {mod.value}
                    </p>

                    <p className="font-mono italic text-gold/90 text-xs leading-relaxed pt-2 border-t border-divider/40">
                      {mod.standard}
                    </p>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CorridorScale;