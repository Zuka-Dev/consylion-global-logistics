import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ArrowRight, Clock, ShieldCheck, UserCheck, Smartphone } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";

const contactPaths = [
  { purpose: "General Inquiries", path: "Direct access to coordination and client support teams", response: "Within 4 business hours" },
  { purpose: "Business Accounts", path: "Account specialist for structured pricing and platform onboarding", response: "Within 1 business day" },
  { purpose: "Platform Access", path: "Request full Consylion Logistics OS™ access", response: "Within 1 business day" },
  { purpose: "Cold Chain & Regulated Cargo", path: "Connect with compliance and temperature specialists", response: "Within 2 business hours" },
  { purpose: "Partnerships & Integrations", path: "Engage with Connect™ and API integration teams", response: "Within 2 business days" },
  { purpose: "Active Shipment Support", path: "Shipment coordination team for in-transit queries", response: "Within 1 hour" },
];

const valueProps = [
  { icon: UserCheck, title: "Named Points of Contact", desc: "Every client is assigned a dedicated professional—not a shared inbox or ticket number." },
  { icon: Clock, title: "Aggressive Response Targets", desc: "One-hour response targets for all active shipment matters for Business Accounts." },
  { icon: ShieldCheck, title: "Compliance-Led Support", desc: "Direct platform-integrated communication and real-time compliance documentation." },
  { icon: Smartphone, title: "Operational Insights", desc: "Direct access to the real-time operational data managing your movement." },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", org: "", email: "", phone: "", type: "", cargo: "", message: "" });

  return (
    <Layout>
      {/* 01. STORYBOARD HERO */}
  <section className="relative min-h-[60vh] flex items-center justify-start overflow-hidden">
        <img 
          src={aboutHero} 
          alt="Professional engagement" 
          className="absolute inset-0 w-full h-full object-cover scale-105 grayscale-[40%]" 
        />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
        
      <div className="relative z-10 container-wide py-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-6">
              Institutional Service Desk
            </p>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
              Connect with the <br />
              <span className="italic text-gold/90">Institutional Infrastructure.</span>
            </h1>
            <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
              Every inquiry is handled by a logistics professional — not a call centre, 
              not a ticket queue. The infrastructure is ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 02. THE SERVICE STANDARD SECTION */}
      {/* 02. THE SERVICE STANDARD SECTION — REFINED IMAGE-FIRST DESIGN */}
<section className="py-24 bg-white border-b border-divider">
  <div className="container-wide">
    <div className="mb-16">
      <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">The Consylion Standard</p>
      <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy">Service Architecture.</h2>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-1">
      {[
        { 
          title: "Named Points of Contact", 
          desc: "Every client is assigned a dedicated professional—not a shared inbox or ticket number.", 
          img: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&q=80&w=800" 
        },
        { 
          title: "Aggressive Response Targets", 
          desc: "One-hour response targets for all active shipment matters for Business Accounts.", 
          img: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800" 
        },
        { 
          title: "Compliance-Led Support", 
          desc: "Direct platform-integrated communication and real-time compliance documentation.", 
          img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" 
        },
        { 
          title: "Operational Insights", 
          desc: "Direct access to the real-time operational data managing your movement.", 
          img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
        },
      ].map((prop, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="group relative h-[450px] overflow-hidden bg-navy"
        >
          {/* Background Image with Hover Reveal */}
          <img 
            src={prop.img} 
            alt={prop.title} 
            className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 opacity-40 group-hover:opacity-60" 
          />
          
          {/* Subtle Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />

          {/* Content Overlay */}
          <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
            {/* Roman Numeral or ID */}
            <span className="font-heading text-4xl font-bold text-gold/20 group-hover:text-gold/40 transition-colors">
              0{i + 1}
            </span>
            
            <div>
              <h3 className="font-heading text-lg font-bold text-white uppercase tracking-widest mb-4 leading-tight group-hover:text-gold transition-colors">
                {prop.title}
              </h3>
              <div className="h-px w-8 bg-gold mb-4 group-hover:w-full transition-all duration-700" />
              <p className="font-body text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                {prop.desc}
              </p>
            </div>
          </div>

          {/* Bottom Border Accent */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
        </motion.div>
      ))}
    </div>
  </div>
</section>
      {/* 03. INQUIRY AND PATHS */}
      <section className="py-24 bg-ivory">
        <div className="container-wide grid lg:grid-cols-5 gap-20">
          
          {/* FORM PORTAL (3 COLUMNS) */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-3xl font-bold text-navy mb-8">Submit Official Inquiry</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Full Name *</label>
                  <input className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Organization *</label>
                  <input className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Email Address *</label>
                  <input type="email" className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Phone Number</label>
                  <input className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Inquiry Protocol *</label>
                <select className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold appearance-none" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="">Select Category</option>
                  {contactPaths.map((cp, i) => <option key={i}>{cp.purpose}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Cargo or Infrastructure Details</label>
                <input className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})} />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-navy/40 tracking-widest">Inquiry Context (500 chars)</label>
                <textarea maxLength={500} rows={5} className="w-full bg-white border border-divider px-6 py-4 font-body text-sm text-navy focus:outline-none focus:border-gold resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              </div>

              <Button size="xl" type="submit" className="w-full bg-navy text-white hover:bg-gold hover:text-navy rounded-none font-bold uppercase tracking-widest text-[10px] h-16 transition-all">
                Submit Formal Inquiry <ArrowRight size={14} className="ml-2" />
              </Button>
            </form>
          </div>

          {/* CONTACT PATHS (2 COLUMNS) */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="font-heading text-3xl font-bold text-navy mb-8">Response Paths</h2>
              <div className="space-y-4">
                {contactPaths.map((cp, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-white border border-divider shadow-sm group hover:border-gold transition-colors"
                  >
                    <h3 className="font-heading text-sm font-bold text-navy uppercase tracking-widest mb-2 group-hover:text-gold transition-colors">{cp.purpose}</h3>
                    <p className="font-body text-charcoal/60 text-xs leading-relaxed mb-4">{cp.path}</p>
                    <div className="flex items-center gap-2">
                      <div className="h-px w-4 bg-gold" />
                      <p className="font-body text-gold text-[10px] font-bold uppercase tracking-[0.2em]">{cp.response}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="p-8 bg-navy text-white relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-heading text-lg font-bold text-gold mb-4">Operational Urgency?</h4>
                <p className="font-body text-white/60 text-sm mb-6">Active Business Accounts have direct access to 24/7 coordination channels within the Logistics OS™.</p>
                <Button variant="outline" className="border-white/20 text-white hover:bg-gold hover:text-navy hover:border-gold transition-all w-full rounded-none uppercase tracking-widest text-[10px] font-bold h-12">
                  Access Platform
                </Button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
};

export default Contact;