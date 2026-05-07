import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { MapPin, ShieldAlert, Thermometer, ChevronRight, UserPlus, PhoneCallIcon } from "lucide-react";
import globalRoutes from "@/assets/pic5.png";

const trackingFeatures = [
  { state: "In Transit", desc: "Live route visualization & milestones", icon: MapPin },
  { state: "Customs", desc: "Filing reference & clearance windows", icon: ChevronRight },
  { state: "Cold Chain", desc: "Real-time temperature telemetry", icon: Thermometer },
  { state: "Exceptions", desc: "Instant alert & coordination status", icon: ShieldAlert },
];

const Track = () => (
  <Layout>
    {/* 01. MINIMALIST TERMINAL HERO */}
    <section className="relative min-h-[60vh] flex items-center justify-start overflow-hidden bg-navy">
  {/* BACKGROUND IMAGE - ANIMATED SCALE */}
  <motion.img 
    src={globalRoutes} 
    alt="Global Tracking Network" 
    className="absolute inset-0 w-full h-full object-cover grayscale-[30%] z-0"
    initial={{ scale: 1.05 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.5, ease: "easeOut" }}
  />

  {/* HORIZONTAL GRADIENT - PROVIDES TEXT LEGIBILITY ON THE LEFT */}
  <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent z-10" />
    
  <div className="relative z-20 container-wide py-20 w-full">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl"
    >
      <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
        Consylion Track™ // Infrastructure Visibility
      </p>
      
      <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
        Real-Time <br />
        <span className="italic text-gold/90 text-4xl md:text-5xl">Institutional Visibility.</span>
      </h1>
      
      <p className="font-body text-white/70 text-lg leading-relaxed max-w-xl">
        Access end-to-end shipment telemetry through the Consylion Logistics OS™. 
        Every milestone is verified, time-stamped, and audited in real time.
      </p>
    </motion.div>
  </div>
</section>

    {/* 02. PORTAL ACCESS & FEATURE MATRIX */}
    <section className="py-24 bg-navy border-t border-white/5">
      <div className="container-wide">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* LEFT: ACTION PORTAL */}
          <div className="lg:col-span-2 sticky top-32">
            <div className="p-12 border border-white/10 bg-white/[0.02] backdrop-blur-md relative overflow-hidden group">
              <div className="relative z-10">
                <h2 className="font-heading text-2xl font-bold text-white mb-6 uppercase tracking-tight">Access the OS™</h2>
                <p className="font-body text-white/50 text-sm leading-relaxed mb-10">
                  Tracking telemetry and compliance documentation are managed within the secure 
                  environment of the Consylion Logistics OS™. Register your organization to 
                  commence tracking operations.
                </p>
                
                <div className="space-y-4">
                  <Button size="xl" className="w-full bg-gold text-navy hover:bg-white rounded-none font-bold uppercase tracking-widest text-[10px] h-16 transition-all" asChild>
                    <Link to="/app/register">
                      Sign Up <UserPlus size={14} className="ml-2" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="xl" className="w-full border-white/10 text-white/60 hover:text-white hover:bg-white/5 rounded-none font-bold uppercase tracking-widest text-[10px] h-16" asChild>
                    <Link to="/contact">Contact Us<PhoneCallIcon size={14} className="ml-2"/></Link>
                  </Button>
                </div>
              </div>
              
              {/* Subtle background element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors" />
            </div>
          </div>

          {/* RIGHT: TRACKING CAPABILITIES */}
          <div className="lg:col-span-3">
            <div className="mb-12">
              <h3 className="font-heading text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">OS™ Capabilities</h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                The platform provides more than a location marker. It delivers a comprehensive audit trail 
                of the shipment life cycle.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {trackingFeatures.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-white/5 border border-white/5 hover:border-gold/20 hover:bg-white/[0.07] transition-all duration-500 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-navy border border-white/10 mb-6 group-hover:border-gold/50 transition-colors">
                    <f.icon className="text-gold" size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-xs font-bold text-white uppercase tracking-widest mb-3">{f.state}</h3>
                  <p className="font-body text-white/40 text-[11px] leading-relaxed group-hover:text-white/60 transition-colors">{f.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* INSTITUTIONAL VERIFICATION FOOTER */}
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-8 justify-between items-center opacity-40">
               <div className="flex gap-4">
                 <span className="font-body text-[9px] uppercase font-bold tracking-widest text-white italic">Verified Architecture</span>
                 <span className="font-body text-[9px] uppercase font-bold tracking-widest text-white italic">256-Bit Encryption</span>
               </div>
               <p className="font-body text-[9px] uppercase font-bold tracking-widest text-gold">
                 Ref: TRACK_OS_v1.0
               </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    {/* 03. FOOTER LOGO BAR */}
    <section className="py-12 bg-white border-t border-divider">
      <div className="container-wide text-center">
        <p className="font-body text-[10px] uppercase tracking-[0.5em] text-navy/40 font-bold">
          The Consylion Logistics OS™ // Infrastructure for Trade
        </p>
      </div>
    </section>
  </Layout>
);

export default Track;