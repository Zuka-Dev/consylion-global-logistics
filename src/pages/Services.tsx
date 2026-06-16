import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import airFreight from "@/assets/air-freight.jpg";
import oceanFreight from "@/assets/ocean-freight.jpg";
import coldChainImg from "@/assets/cold-chain.jpg";
import { motion } from "framer-motion";
import warehouse from "@/assets/warehouse.jpg";
import lastMile from "@/assets/last-mile.jpg";
import pic2 from "@/assets/pic2.png";
const servicesList = [
  {
    eyebrow: "TIME-CRITICAL. PRECISION-EXECUTED.",
    title: "Air Freight at Institutional Standard",
    desc: "Air freight is the backbone of time-sensitive global trade — but speed without coordination is risk. Consylion manages air freight as a complete movement, not a booking transaction. From origin facility to final delivery, every stage is coordinated, documented, and visible in real time.",
    delivers: ["Consolidated and full-charter options", "IATA-certified cargo handling at origin", "Pre-arrival customs filing", "Real-time visibility via Track™", "Cold-chain air options with ColdChain™ monitoring"],
    idealFor: ["Perishables and pharmaceuticals", "High-value or high-urgency cargo", "Time-definite delivery windows", "Temperature-controlled shipments"],
    img: airFreight, cta: "Get a Quote for Air Freight",
  },
  {
    eyebrow: "VOLUME. RELIABILITY. GLOBAL REACH.",
    title: "Full Container Load and Less than Container Load Ocean Freight — Engineered for Predictability",
    desc: "Ocean freight remains the most efficient mode for high-volume cargo — but only when documentation, coordination, and inland movement are executed with precision. Consylion manages Full Container Load and Less than Container Load shipments as end-to-end operations, not isolated port-to-port movements",
    delivers: ["Full Container Load and Less than Container Load booking and management", "Port operations at global terminals", "Bill of Lading issuance and control", "Container tracking via Track™", "Inland rail and trucking coordination","Exception management and proactive communication"],
    idealFor: ["Consumer goods and textiles in volume", "Industrial equipment and machinery", "Commodities and agricultural products", "Retail inventory programs"],
    img: oceanFreight, cta: "Get a Quote for Ocean Freight",
  },
  {
    eyebrow: "TEMPERATURE INTEGRITY. END-TO-END.",
    title: "Cold Chain Logistics Built for Zero Deviation",
    desc: "Cold chain logistics is not a modification of standard freight — it is a specialized operating discipline. Consylion’s cold chain infrastructure is engineered for industries where temperature control is mission-critical and regulatory compliance is non-negotiable.",
    delivers: ["Certified origin pickup and pre-conditioning","Temperature-controlled air and ocean freight", "Continuous ColdChain™ monitoring at 15-minute intervals", "Automated deviation alerts and escalation workflows", "Regulatory documentation aligned with global food and pharmaceutical standards", "Cold-chain last-mile delivery with proof of delivery and full temperature archive"],
    idealFor: ["Pharmaceuticals and biologics", "Perishable food products", "Biotech and life sciences", "Temperature-sensitive industrial materials"],
    img: coldChainImg, cta: "Request Cold Chain Coordination",
  },
  {
    eyebrow: "COMPLIANCE WITHOUT COMPROMISE.",
    title: "Customs and Trade — Precision at Every Border",
    desc: "Customs is the point where logistics becomes compliance. Consylion’s customs and trade advisory service ensures that every shipment meets regulatory requirements on both ends of the movement — eliminating preventable holds, re-filings, and compliance exposure.",
    delivers: ["Dual-jurisdiction customs brokerage", "Harmonized System code classification and duty optimization", "Denied-party screening and regulatory checks", "Pre-arrival filing and documentation review","First-submission accuracy standard", "Integrated customs visibility through Track™"],
    idealFor: ["Regulated industries: food, pharmaceutical, medical", "High-value cargo requiring compliance precision", "Dual-agency requirements", "First-time importers entering complex corridors"],
    img: "https://images.unsplash.com/photo-1580795478762-1f6b61f2fae7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cta: "Speak to a Trade Specialist",
  },
  {
    eyebrow: "CONTROL. CONSOLIDATION. COORDINATION.",
    title: "Warehousing and Distribution — Integrated with the Platform",
    desc: "Warehousing is not storage — it is a strategic control point. Consylion integrates origin consolidation, warehouse receipt, and distribution into the same operating system that manages freight, customs, and last-mile.",
    delivers: ["Origin consolidation and cargo preparation", "Warehouse receipt and inventory control", "Pick, pack, and cross-dock operations", "Cold-chain warehousing options", "Full visibility through Docs™ and Track™"],
    idealFor: ["Retail and e-commerce operators", "Food and beverage distributors", "Industrial supply chains", "Multi-SKU distribution programs"],
    img: warehouse, cta: "Request Warehousing Support",
  },
  {
    eyebrow: "THE FINAL MILE. SAME STANDARD.",
    title: "National Last-Mile Delivery — Cold Chain Optional",
    desc: "The final mile is where logistics becomes customer experience. Consylion’s last-mile network delivers with the same precision, visibility, and compliance standard applied to every other stage of the movement.",
    delivers: ["National delivery coverage — all provinces and territories", "Cold-chain last-mile options with temperature continuity through delivery", "Delivery scheduling and client notification", "Proof of delivery captured in Docs™", "Integrated billing and documentation"],
    idealFor: ["Food and pharmaceutical delivery", "Retail distribution with confirmed windows", "Business-to-business replenishment requiring proof of delivery and audit records", "Temperature-controlled final-mile"],
    img: lastMile, cta: "Arrange Last-Mile Delivery",
  },
];

const Services = () => (
  <Layout>
    {/* Hero */}
  <section className="relative min-h-[60vh] flex items-center justify-start overflow-hidden">
      {/* Cinematic Background */}
      <img 
        src={airFreight} 
        alt="Cargo plane at dawn" 
        className="img-cinematic absolute inset-0 h-full w-full object-cover" 
        width={1920} 
        height={1080} 
      />
      
      {/* High-Contrast Overlay */}
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
      
      <div className="relative z-10 container-wide py-20 w-full">
        {/* max-w-3xl is kept to maintain line length, but aligned left */}
        <div className="max-w-3xl text-left flex flex-col items-start">
          <p className="eyebrow mb-4 text-gold font-bold uppercase tracking-widest text-xs">
            Full-Spectrum Logistics Infrastructure
          </p>
          
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Six Services. One Operator. <br />
            <span className="italic text-gold/90">One Standard.</span>
          </h1>
          
          <p className="font-body text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl">
            Consylion’s service lines are not a menu of disconnected offerings. They are components of a unified logistics infrastructure — each executed through the Consylion Logistics OS™, each governed by the same institutional standard, and each designed to operate in the world’s most demanding supply chains.
          </p>
                      <p className="border-l border-gold/40 pl-4 font-mono font-bold text-sm italic text-gold/90 tracking-wider mt-8">
Clients do not coordinate between vendors. They operate within a single, orchestrated system.
</p>
        </div>
      </div>
    </section>

    {/* Services */}
  {servicesList.map((s, i) => (
  <section 
    key={i} 
    className={`py-24 overflow-hidden ${i % 2 === 0 ? 'bg-white' : 'bg-ivory border-y border-divider'}`}
  >
    <div className="container-wide">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        {/* TEXT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={i % 2 !== 0 ? 'lg:order-2' : ''}
        >
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-4">
            {s.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-6">
            {s.title}
          </h2>
          <p className="font-body text-charcoal/70 leading-relaxed text-lg mb-8">
            {s.desc}
          </p>

          <div className="grid sm:grid-cols-2 gap-8 mb-10">
            <div>
              <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest mb-4">
                What We Deliver:
              </h4>
              <ul className="space-y-3">
                {s.delivers.map((d, j) => (
                  <li key={j} className="font-body text-sm text-charcoal/80 flex items-start gap-3">
                    <span className="text-gold mt-1 shrink-0">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest mb-4">
                Ideal For:
              </h4>
              <ul className="space-y-2">
                {s.idealFor.map((f, j) => (
                  <li key={j} className="font-body text-sm text-charcoal/50 flex items-start gap-2">
                    <span className="text-divider mt-2 shrink-0">●</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button 
            asChild 
            className="bg-navy hover:bg-gold hover:text-navy text-white font-bold rounded-none px-8 h-12 transition-all"
          >
            <Link to="/contact">{s.cta}</Link>
          </Button>
        </motion.div>

        {/* IMAGE CONTENT */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, x: i % 2 === 0 ? 50 : -50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={i % 2 !== 0 ? 'lg:order-1' : ''}
        >
          <div className="relative group">
            {/* Decorative Frame for the image */}
            <div className="absolute -inset-4 border border-gold/20 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 hidden md:block" />
            
            <img 
              src={s.img} 
              alt={s.title} 
              className="relative z-10 w-full grayscale-[50%] hover:grayscale-0 transition-all duration-700 shadow-2xl border border-divider" 
              width={1920} 
              height={1080} 
              loading="lazy" 
            />
            
            {/* Subtle Overlay Effect */}
            <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500 z-20" />
          </div>
        </motion.div>

      </div>
    </div>
  </section>
))}

    {/* CTA */}
    <section className="relative h-[80vh] flex items-center justify-center text-center">
      <img src={pic2} alt="Lanes" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-navy/55 backdrop-blur-sm" />
      <div className="relative z-10 max-w-3xl px-6">
<p className="font-heading text-xs font-bold uppercase tracking-[0.5em] text-gold mb-6">The Infrastructure is Ready</p>
        <h2 className="text-white font-heading text-4xl md:text-6xl font-bold mb-8">One Infrastrcture. Six capabilities. Global execution.
</h2>
        <p className="text-white/60 font-body text-lg mb-10">
          Consylion’s service lines operate as a single, orchestrated system — powered by the Consylion Logistics OS™ and executed to institutional standard.</p>
        <div className="flex justify-center gap-4">
          <Button variant="hero" size="lg" asChild><Link to="/contact">Get a Quote</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/business-accounts">Open a Business Account</Link></Button>
          <Button variant="hero-outline" size="lg" asChild><Link to="/platform">Explore the Platform</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
