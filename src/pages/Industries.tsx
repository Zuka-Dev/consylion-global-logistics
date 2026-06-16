import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ArrowRight } from "lucide-react";
import pic2 from "@/assets/hero-terminal.jpg"
// Asset Imports
import coldChain from "@/assets/cold-chain.jpg";
import foodPerishables from "@/assets/food-perishables.jpg";
import industrial from "@/assets/industrial.jpg";
import retail from "@/assets/retail.jpg";
import agriculture from "@/assets/agriculture.jpg";
import energy from "@/assets/energy.jpg";

const industries = [
  {
    title: "Pharmaceuticals and Life Sciences",
    challenge: "Temperature deviation, documentation failure, and compliance gaps in pharmaceutical logistics carry consequences measured in patient safety — not just commercial loss. Regulatory agencies require continuous monitoring, chain-of-custody documentation, and audit-ready records at every stage of the cold chain.",
    advantage: "Consylion’s pharmaceutical logistics infrastructure delivers continuous ColdChain™ monitoring, Canadian Food Inspection Agency and Canada Border Services Agency-aligned compliance documentation, certified origin handling, and an end-to-end audit trail that meets the standards of the world’s most demanding regulatory environments.",
    img: coldChain,
  },
  {
    title: "Food and Perishables",
    challenge: "Canadian Food Inspection Agency inspection requirements, Canada Border Services Agency documentation standards, temperature compliance across multi-modal transit, and the commercial pressure of perishable cargo create a logistics environment requiring the highest standard of execution across every stage of the movement.",
    advantage: "Consylion manages food and perishables logistics as a complete cold chain operation. Certified origin pickup. Continuous ColdChain™ monitoring. Canadian Food Inspection Agency documentation generated automatically from logged data. Cold chain last-mile to certified refrigerated facilities. Every transit produces a complete, audit-ready compliance record.",
    img: foodPerishables,
  },
  {
    title: "Industrial and Manufacturing",
    challenge: "Manufacturing supply chains require predictable lead times, precise inland coordination, and documentation accuracy for customs-sensitive components. Disruption translates directly into production delay.",
    advantage: "Consylion delivers Full Container Load and Less than Container Load ocean freight with real-time container tracking, structured inland coordination, and customs accuracy that prevents holds. Connect™ integrates logistics data directly into manufacturing Enterprise Resource Planning systems, eliminating manual reconciliation.",
    img: industrial,
  },
  {
    title: "Retail and Consumer Goods",
    challenge: "Retail operators depend on inventory reliability for revenue continuity. A delayed container, a held shipment, or a mis-documented product category can cascade into stockouts, missed sales windows, and distribution failures.",
    advantage: "Consylion supports retail logistics with a focus on supply chain consistency. Ocean freight for high-volume inventory. Air freight for fast-moving Stock Keeping Units. Warehousing and distribution coordination. Connect™ delivering shipment status directly to inventory systems. Clients know what is in transit and when it arrives.",
    img: retail,
  },
  {
    title: "Agriculture and Commodities",
    challenge: "Agricultural exports face phytosanitary documentation requirements, seasonal timing pressure, and temperature sensitivity across long transit lanes. Documentation errors trigger regulatory holds that destroy commercial value.",
    advantage: "Consylion’s agricultural logistics service manages phytosanitary certificates, export certification, customs coordination, and cold chain continuity for temperature-sensitive agricultural cargo. Pre-arrival filing standard eliminates hold risk.",
    img: agriculture,
  },
  {
    title: "Energy and Resources",
    challenge: "Energy and resources logistics involves oversized, high-value, time-sensitive cargo with complex regulatory requirements across multiple jurisdictions. Standard freight processes are not designed for this complexity.",
    advantage: "Consylion coordinates specialized freight, documentation management, and customs compliance for energy and resources supply chains. Every movement is tracked in real time. Every document is version-controlled and audit-ready.",
    img: energy,
  },
];

const Industries = () => (
  <Layout>
    {/* HERO SECTION - LEFT ALIGNED */}
    <section className="relative min-h-[70vh] flex items-center justify-start overflow-hidden">
      <img 
        src={industrial} 
        alt="Industrial manufacturing infrastructure" 
        className="absolute inset-0 h-full w-full object-cover" 
        width={1920} 
        height={1080} 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
      
      <div className="relative z-10 container-wide py-20 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl text-left flex flex-col items-start"
        >
          <p className="font-body text-xs font-bold uppercase tracking-[0.4em] text-gold mb-4">
            INFRASTRUCTURE FOR REGULATED, HIGH-COMPLEXITY SUPPLY CHAINS
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Built for the Industries Where <br />
            <span className="italic text-gold/90">Precision Matters Most.</span>
          </h1>
          <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
            Consylion supports industries where logistics is not a cost centre — it is a strategic risk factor. Our infrastructure is engineered for sectors that demand compliance, visibility, temperature integrity, and execution discipline across global movements.
          </p>
        </motion.div>
      </div>
    </section>

    {/* ALTERNATING INDUSTRIES LOOP */}
    {industries.map((ind, i) => {
      const isEven = i % 2 === 0;
      const bgColor = isEven ? "bg-white" : "bg-navy";
      const textColor = isEven ? "text-navy" : "text-white";
      const subTextColor = isEven ? "text-charcoal/70" : "text-white/70";

      return (
        <section key={i} className={`relative overflow-hidden ${bgColor}`}>
          <div className="grid lg:grid-cols-2 items-stretch min-h-[600px]">
            
            {/* IMAGE SIDE */}
            <motion.div 
              initial={{ opacity: 0, x: isEven ? 100 : -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`relative min-h-[400px] lg:min-h-full ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}
            >
              <img 
                src={ind.img} 
                alt={ind.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" 
                loading="lazy" 
              />
              <div className={`absolute inset-0 ${isEven ? 'bg-navy/10' : 'bg-gold/5'}`} />
            </motion.div>

            {/* TEXT SIDE */}
            <motion.div 
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`p-12 lg:p-24 flex flex-col justify-center ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}
            >
              <h2 className={`font-heading text-3xl md:text-5xl font-bold mb-8 ${textColor}`}>
                {ind.title}
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h4 className={`font-heading text-xs font-bold uppercase tracking-widest mb-3 text-gold`}>
                    The Challenge:
                  </h4>
                  <p className={`font-body text-base leading-relaxed ${subTextColor}`}>
                    {ind.challenge}
                  </p>
                </div>

                <div className={`p-8 border-l-2 border-gold ${isEven ? 'bg-ivory' : 'bg-white/5'}`}>
                  <h4 className={`font-heading text-xs font-bold uppercase tracking-widest mb-3 ${textColor}`}>
                    The Consylion Infrastructure Advantage:
                  </h4>
                  <p className={`font-body text-base leading-relaxed ${subTextColor}`}>
                    {ind.advantage}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-12">
                <Button 
                  className={`rounded-none px-8 h-14 font-bold uppercase tracking-widest text-[10px] transition-all ${
                    isEven ? "bg-navy text-white hover:bg-gold hover:text-navy" : "bg-gold text-navy hover:bg-white hover:text-navy"
                  }`}
                  asChild
                >
                  <Link to="/contact" className="flex items-center gap-2">
                    Get a Sector Quote <ArrowRight size={14} />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  className={`rounded-none px-8 h-14 font-bold uppercase tracking-widest text-[10px] border-divider ${
                    !isEven ? "text-white border-white/20 hover:bg-white hover:text-navy" : ""
                  }`}
                  asChild
                >
                  <Link to="/business-accounts">Open a Business Account</Link>
                </Button>
              </div>
            </motion.div>

          </div>
        </section>
      );
    })}

    {/* FINAL CTA SECTION */}
 <section className="py-28 text-white text-center relative overflow-hidden flex items-center justify-center min-h-[400px]">
  {/* Background Visual Asset */}
  <img 
    src={pic2} 
    alt="Lanes" 
    className="absolute inset-0 w-full h-full object-cover backdrop-blur-sm  select-none pointer-events-none" 
  />
  
  {/* Deep Navy Corporate Overlay to ensure pure white text readability */}
  <div className="absolute inset-0 bg-cream opacity-80" />
  
  {/* Interactive Structural Content Wrapper */}
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="container-wide relative z-10 px-6 max-w-4xl mx-auto"
  >
    <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-tight">
      Ready to scale your sector operations?
    </h2>
    
    <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
      <Button 
        size="lg" 
        className="bg-gold hover:text-white hover:to-white rounded-none px-12 h-16 font-bold tracking-wider uppercase text-xs transition-all duration-300 shadow-xl"
        asChild
      >
        <Link to="/contact">Get Started</Link>
      </Button>
    </div>
  </motion.div>
</section>
  </Layout>
);

export default Industries;