import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { MapPin, ShieldAlert, Thermometer, ChevronRight, UserPlus, PhoneCallIcon, X, Info } from "lucide-react";
import globalRoutes from "@/assets/pic5.png";

const trackingFeatures = [
  { state: "In Transit", desc: "Map-based route visualization; real-time milestone timeline; dynamic Estimated Time of Arrival; mode badge; cold chain badge", icon: MapPin },
  { state: "Customs Interface", desc: "Customs status badge; filing reference; estimated clearance window; exception support call to action", icon: ChevronRight },
  { state: "Cleared — Last Mile", desc: "Carrier details; confirmed delivery window; cold chain temperature status", icon: Thermometer },
  { state: "Delivered", desc: "Delivered badge with timestamp; proof of delivery link; document download access", icon: ShieldAlert },
  { state: "Exception", desc: "Alert badge with description; coordination response status; direct support access", icon: ShieldAlert },
  { state: "Not Found", desc: "Clear message; alternative search options; email, phone, and messaging call to actions", icon: Info },
];

const Track = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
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
              REAL-TIME VISIBILITY THROUGH THE CONSYLION LOGISTICS OS™
            </p>
            
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
              Real-Time Visibility. <br />
              <span className="italic text-gold/90 text-4xl md:text-5xl">Every Shipment. Every Milestone.</span>
            </h1>
            
            <p className="font-body text-white/70 text-lg leading-relaxed max-w-xl">
              Track your shipment through the Consylion Logistics OS™ — the same system our coordination teams use internally. Every milestone is verified, time-stamped, and updated in real time.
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
                    <Button 
                      size="xl" 
                      className="w-full bg-gold text-navy hover:bg-white rounded-none font-bold uppercase tracking-widest text-[10px] h-16 transition-all"
                      onClick={() => setIsModalOpen(true)}
                    >
                      Sign Up <UserPlus size={14} className="ml-2" />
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
                <h3 className="font-heading text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">Complete Visibility Includes:</h3>
                <ul className="font-body text-white/60 text-sm space-y-3 list-none pl-0 mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Real-time milestone updates — verified, not carrier-reported
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Map-based route visualization with animated corridor display
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Dynamic Estimated Time of Arrival recalculation based on live transit data
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Customs status for both export and import clearance
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Temperature status and compliance badge for cold chain cargo
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">▪</span> Proof of delivery and full document access via Docs™ integration
                  </li>
                </ul>
                <p className="font-body text-gold text-xs font-bold uppercase tracking-wider italic">
                  This is not carrier-reported data. This is platform-verified operational intelligence.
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

      {/* COMING SOON MODAL BACKDROP AND WINDOW */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div 
              className="absolute inset-0 bg-navy/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />

            {/* Modal Box */}
            <motion.div 
              className="relative w-full max-w-lg bg-navy border border-white/10 p-10 lg:p-12 text-white shadow-2xl rounded-none overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Decorative watermark */}
              <div className="absolute right-[-10%] top-[-10%] text-[12rem] font-heading font-black text-white/[0.01] pointer-events-none select-none">
                OS
              </div>

              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center border border-gold/30 bg-gold/5">
                    <Info size={14} className="text-gold" />
                  </div>
                  <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em]">
                    System Architecture Notice
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-heading text-2xl text-white font-bold uppercase tracking-wide">
                    Platform Coming Soon
                  </h3>
                  <div className="h-px bg-white/10 w-12" />
                </div>

                <p className="font-body text-white/60 text-sm leading-relaxed">
                  The Consylion Logistics OS™ core application framework is undergoing final end-to-end telemetry audits prior to official mainnet release. 
                </p>

                <p className="font-body text-white/60 text-sm leading-relaxed">
                  Early infrastructure alignment and structured onboarding quotas are currently restricted to strategic corporate partners.
                </p>

                <div className="pt-4">
                  <Button 
                    size="lg" 
                    className="w-full bg-gold text-navy hover:bg-white rounded-none font-bold uppercase tracking-widest text-[10px] h-14 transition-all"
                    asChild
                  >
                    <Link to="/contact">
                      Submit Access Inquiry <ChevronRight size={14} className="ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Track;