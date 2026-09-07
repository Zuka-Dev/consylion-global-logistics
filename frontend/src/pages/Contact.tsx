import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ArrowRight, Clock, Scale, Maximize2, Box, MapPin, CheckCircle, FileText, MoveRight, Layers } from "lucide-react";
import aboutHero from "@/assets/global-routes.jpg";
import { Link } from "react-router-dom";

// ─── Google Apps Script endpoint (set in .env as VITE_APPS_SCRIPT_URL) ───────
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL as string;

const contactPaths = [
  { purpose: "Active Shipment Support", path: "Shipment coordination team for in-transit queries", response: "Within 1 hour" },
  { purpose: "General Inquiries", path: "Direct access to coordination and client support teams", response: "Within 4 business hours" },
  { purpose: "Business Accounts", path: "Account specialist for structured pricing and platform onboarding", response: "Within 1 business day" },
  { purpose: "Platform Access", path: "Request full Consylion Logistics OS™ access", response: "Within 1 business day" },
  { purpose: "Partnerships & Integrations", path: "Engage with Connect™ and API integration teams", response: "Within 2 business days" },
];

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    email: "",
    phone: "",
    type: "",
    cargo: "",
    nature: "",
    message: "",
    weight: "",
    height: "",
    width: "",
    length: "",
    deliveryMethod: "pickup" as "pickup" | "dropoff",
    pickupAddress: {
      country: "", provinceState: "", city: "", postalCode: "", streetName: "", unitAptHouse: ""
    },
    deliveryAddress: {
      country: "", provinceState: "", city: "", postalCode: "", streetName: "", unitAptHouse: ""
    }
  });

  const handleNestedAddressChange = (type: "pickupAddress" | "deliveryAddress", field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionPayload = {
      "Timestamp": new Date().toLocaleString(),
      "Full Name": formData.name,
      "Organization": formData.org || "Individual / Personal Shipment",
      "Email Address": formData.email,
      "Phone Number": formData.phone,
      "Inquiry Type": formData.type,
      "Cargo Nature / Specifications": formData.nature,
      "General Infrastructure Details": formData.cargo,
      "Context / Message": formData.message,
      "Cargo Weight (kg)": formData.weight,
      "Cargo Height (m)": formData.height,
      "Cargo Width (m)": formData.width,
      "Cargo Length (m)": formData.length,
      "Logistics Allocation Method": formData.deliveryMethod === "pickup" ? "Consylion Pickup Requested" : "Client Self Drop-off",

      ...(formData.deliveryMethod === "pickup" && {
        "Pickup: Country": formData.pickupAddress.country,
        "Pickup: Province/State": formData.pickupAddress.provinceState,
        "Pickup: City": formData.pickupAddress.city,
        "Pickup: Postal Code": formData.pickupAddress.postalCode,
        "Pickup: Street Name": formData.pickupAddress.streetName,
        "Pickup: Unit/Apt/House": formData.pickupAddress.unitAptHouse,
      }),

      "Delivery: Country": formData.deliveryAddress.country,
      "Delivery: Province/State": formData.deliveryAddress.provinceState,
      "Delivery: City": formData.deliveryAddress.city,
      "Delivery: Postal Code": formData.deliveryAddress.postalCode,
      "Delivery: Street Name": formData.deliveryAddress.streetName,
      "Delivery: Unit/Apt/House": formData.deliveryAddress.unitAptHouse,
    };

    try {
      // ─── no-cors required for Apps Script direct calls ─────────────────────
      // The response will be "opaque" — we cannot read it, but the data
      // lands in the sheet as long as no network error is thrown.
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionPayload),
      });

      // Reaching here without throwing = request was dispatched successfully
      setIsSubmitted(true);
      setFormData({
        name: "", org: "", email: "", phone: "", type: "", cargo: "", nature: "", message: "",
        weight: "", height: "", width: "", length: "",
        deliveryMethod: "pickup",
        pickupAddress: { country: "", provinceState: "", city: "", postalCode: "", streetName: "", unitAptHouse: "" },
        deliveryAddress: { country: "", provinceState: "", city: "", postalCode: "", streetName: "", unitAptHouse: "" }
      });
    } catch (error) {
      // Only fires on a true network failure (offline, DNS error, etc.)
      alert("Connection failure. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
CONNECT WITH THE INSTITUTION BEHIND THE INFRASTRUCTURE
            </p>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
              The infrastructure is ready. 
 <br />
              <span className="italic text-gold/90">Let’s build your logistics program.</span>
            </h1>
            <p className="font-body text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
Whether you are initiating your first shipment, evaluating a new logistics partner, or preparing to scale a global supply chain, Consylion’s team is ready to support you. Every inquiry is handled by a logistics professional — not a call centre, not a ticket queue.
            </p>
          </motion.div>
        </div>
      </section>

     

      {/* 03. INQUIRY ENGINE ARCHITECTURE */}
      <section className="py-24 bg-ivory">
        <div className="container-wide grid lg:grid-cols-5 gap-20 items-start">

          {/* INQUIRY MANIFEST PANEL (3 COLUMNS) */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-heading text-3xl font-bold text-navy mb-8">Make an Inquiry</h2>

                  <form className="space-y-8" onSubmit={handleSubmit}>

                    {/* CORE IDENTITY MATRIX */}
                    <div className="bg-white p-6 md:p-8 border border-divider space-y-6 shadow-xs">
                      <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-3">Identity Context</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Full Name *</label>
                          <input required className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Organization <span className="text-gold/80 italic font-normal">(Optional)</span></label>
                          <input className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" placeholder="Leave blank for personal shipment" value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Email Address *</label>
                          <input type="email" required className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Phone Number</label>
                          <input className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Inquiry Protocol *</label>
                        <select required className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold appearance-none rounded-none" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                          <option value="">Select Category</option>
                          {contactPaths.map((cp, i) => <option key={i} value={cp.purpose}>{cp.purpose}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* DYNAMIC METRICS AND TRACKING SYSTEMS */}
                    <AnimatePresence>
                      {formData.type === "Active Shipment Support" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                          className="space-y-8"
                        >
                          {/* PHYSICAL DIMENSION PROFILES */}
                          <div className="bg-white p-6 md:p-8 border border-divider space-y-6 shadow-xs">
                            <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-3 flex items-center gap-2">
                              <Box size={14} className="text-gold" /> Dimensional Physical Metrics
                            </h4>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              <div className="space-y-2">
                                <label className="text-[9px] uppercase font-bold text-navy/50 tracking-widest flex items-center gap-1">
                                  <Scale size={10} className="text-gold" /> Weight (kg)
                                </label>
                                <input type="number" placeholder="0" className="w-full bg-ivory/40 border border-divider px-3 py-2.5 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[9px] uppercase font-bold text-navy/50 tracking-widest flex items-center gap-1">
                                  <Maximize2 size={10} className="text-gold" /> Height (m)
                                </label>
                                <input type="number" step="0.01" placeholder="0.00" className="w-full bg-ivory/40 border border-divider px-3 py-2.5 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[9px] uppercase font-bold text-navy/50 tracking-widest flex items-center gap-1">
                                  <Layers size={10} className="text-gold" /> Width (m)
                                </label>
                                <input type="number" step="0.01" placeholder="0.00" className="w-full bg-ivory/40 border border-divider px-3 py-2.5 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.width} onChange={e => setFormData({...formData, width: e.target.value})} />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[9px] uppercase font-bold text-navy/50 tracking-widest flex items-center gap-1">
                                  <MoveRight size={10} className="text-gold" /> Length (m)
                                </label>
                                <input type="number" step="0.01" placeholder="0.00" className="w-full bg-ivory/40 border border-divider px-3 py-2.5 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.length} onChange={e => setFormData({...formData, length: e.target.value})} />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Nature of Cargo</label>
                              <input type="text" placeholder="e.g. Cold chain, electronics, personal effects" className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.nature} onChange={e => setFormData({...formData, nature: e.target.value})} />
                            </div>
                          </div>

                          {/* FREIGHT HANDOFF INTERFACES */}
                          <div className="bg-white p-6 md:p-8 border border-divider space-y-6 shadow-xs">
                            <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-3 flex items-center gap-2">
                              <MapPin size={14} className="text-gold" /> Logistics Routing Parameters
                            </h4>

                            <div className="grid grid-cols-2 gap-4 border border-divider p-1 bg-ivory/40">
                              <button type="button" onClick={() => setFormData({...formData, deliveryMethod: "pickup"})} className={`py-3 text-xs uppercase tracking-wider font-heading font-bold transition-all ${formData.deliveryMethod === "pickup" ? "bg-navy text-white shadow-xs" : "text-navy/50 hover:text-navy"}`}>
                                Arrange a Pickup
                              </button>
                              <button type="button" onClick={() => setFormData({...formData, deliveryMethod: "dropoff"})} className={`py-3 text-xs uppercase tracking-wider font-heading font-bold transition-all ${formData.deliveryMethod === "dropoff" ? "bg-navy text-white shadow-xs" : "text-navy/50 hover:text-navy"}`}>
                                Bringing it Myself
                              </button>
                            </div>

                            <AnimatePresence>
                              {formData.deliveryMethod === "pickup" && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 pt-2">
                                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">A. Pickup Demarcation Address</span>
                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input placeholder="Country" required={formData.deliveryMethod === "pickup"} className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.pickupAddress.country} onChange={e => handleNestedAddressChange("pickupAddress", "country", e.target.value)} />
                                    <input placeholder="Province / State" required={formData.deliveryMethod === "pickup"} className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.pickupAddress.provinceState} onChange={e => handleNestedAddressChange("pickupAddress", "provinceState", e.target.value)} />
                                    <input placeholder="City" required={formData.deliveryMethod === "pickup"} className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.pickupAddress.city} onChange={e => handleNestedAddressChange("pickupAddress", "city", e.target.value)} />
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input placeholder="Postal Code" required={formData.deliveryMethod === "pickup"} className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.pickupAddress.postalCode} onChange={e => handleNestedAddressChange("pickupAddress", "postalCode", e.target.value)} />
                                    <input placeholder="Street Name" required={formData.deliveryMethod === "pickup"} className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs md:col-span-2 focus:outline-none focus:border-gold" value={formData.pickupAddress.streetName} onChange={e => handleNestedAddressChange("pickupAddress", "streetName", e.target.value)} />
                                  </div>
                                  <input placeholder="Unit, Apt, or House Number" required={formData.deliveryMethod === "pickup"} className="w-full bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.pickupAddress.unitAptHouse} onChange={e => handleNestedAddressChange("pickupAddress", "unitAptHouse", e.target.value)} />
                                </motion.div>
                              )}
                            </AnimatePresence>

                            <div className="space-y-4 pt-2">
                              <div className="h-px bg-divider w-full my-2" />
                              <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                                {formData.deliveryMethod === "pickup" ? "B. Destination Delivery Address" : "Destination Delivery Address"}
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input placeholder="Country" required className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.deliveryAddress.country} onChange={e => handleNestedAddressChange("deliveryAddress", "country", e.target.value)} />
                                <input placeholder="Province / State" required className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.deliveryAddress.provinceState} onChange={e => handleNestedAddressChange("deliveryAddress", "provinceState", e.target.value)} />
                                <input placeholder="City" required className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.deliveryAddress.city} onChange={e => handleNestedAddressChange("deliveryAddress", "city", e.target.value)} />
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input placeholder="Postal Code" required className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.deliveryAddress.postalCode} onChange={e => handleNestedAddressChange("deliveryAddress", "postalCode", e.target.value)} />
                                <input placeholder="Street Name" required className="bg-ivory/40 border border-divider px-4 py-2.5 text-xs md:col-span-2 focus:outline-none focus:border-gold" value={formData.deliveryAddress.streetName} onChange={e => handleNestedAddressChange("deliveryAddress", "streetName", e.target.value)} />
                              </div>
                              <input placeholder="Unit, Apt, or House Number" required className="w-full bg-ivory/40 border border-divider px-4 py-2.5 text-xs focus:outline-none focus:border-gold" value={formData.deliveryAddress.unitAptHouse} onChange={e => handleNestedAddressChange("deliveryAddress", "unitAptHouse", e.target.value)} />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* CORE CONTEXTUAL TEXTAREAS */}
                    <div className="bg-white p-6 md:p-8 border border-divider space-y-6 shadow-xs">
                      <h4 className="font-heading text-xs font-bold text-navy uppercase tracking-widest border-b border-divider pb-3">Operational Descriptions</h4>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Cargo or Infrastructure Details</label>
                        <input className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold" value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})} />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-navy/50 tracking-widest">Inquiry Context (500 chars)</label>
                        <textarea maxLength={500} rows={4} className="w-full bg-ivory/40 border border-divider px-4 py-3 font-body text-sm text-navy focus:outline-none focus:border-gold resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                      </div>
                    </div>

                    <Button size="xl" type="submit" disabled={isSubmitting} className="w-full bg-navy text-white hover:bg-gold hover:text-navy rounded-none font-bold uppercase tracking-widest text-[10px] h-16 transition-all disabled:opacity-50">
                      {isSubmitting ? "Routing Transmission..." : "Submit Formal Inquiry"} <ArrowRight size={14} className="ml-2" />
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="thank-you-screen"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-navy text-white p-10 lg:p-16 border-t-4 border-gold relative overflow-hidden shadow-2xl"
                >
                  <div className="absolute right-[-5%] bottom-[-5%] text-[15vw] text-white/[0.02] font-heading font-black pointer-events-none select-none">
                    LOG_OS
                  </div>
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4">
                      <CheckCircle className="text-gold shrink-0 animate-pulse" size={32} strokeWidth={1.5} />
                      <div>
                        <span className="font-mono text-[10px] text-gold uppercase tracking-[0.3em] block">Inquiry Logged Successfully</span>
                        <h3 className="font-heading text-2xl lg:text-3xl text-white font-bold uppercase tracking-wide mt-1">Transmission Received.</h3>
                      </div>
                    </div>
                    <div className="h-px bg-white/10 w-full" />
                    <div className="space-y-4 font-body text-white/75 text-sm leading-relaxed max-w-xl">
                      <p>Thank you for reaching out to Consylion. Your formal communication protocol has been safely archived and routed directly into our central infrastructure.</p>
                      <p>A dedicated accounts professional has been attached to your profile context and will initiate contact aligned precisely with our established response timelines.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/[0.03] p-6 border border-white/10 font-mono text-[11px]">
                      <div className="flex items-center gap-3 text-white/60">
                        <FileText size={14} className="text-gold" />
                        <span>Status: <span className="text-gold">En Route</span></span>
                      </div>
                      <div className="flex items-center gap-3 text-white/60">
                        <Clock size={14} className="text-gold" />
                        <span>Priority: <span>Standard Tier Matrix</span></span>
                      </div>
                    </div>
                    <Button onClick={() => setIsSubmitted(false)} className="bg-transparent border border-white/20 text-white hover:bg-gold hover:text-navy hover:border-gold rounded-none font-bold uppercase tracking-widest text-[10px] h-12 px-8 transition-all">
                      Submit Another Document
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RESPONSE PATHWAYS (2 COLUMNS) */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="font-heading text-3xl font-bold text-navy mb-8">Response Paths</h2>
              <div className="space-y-4">
                {contactPaths.map((cp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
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
                <Link to="/contact">
                <Button variant="outline" className="border-white/20 text-white hover:bg-gold hover:text-navy hover:border-gold transition-all w-full rounded-none uppercase tracking-widest text-[10px] font-bold h-12">
                  Access Platform
                  </Button>
                  </Link>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>
          </div>

        </div>
      </section>
       {/* 02. SERVICE ARCHITECTURE */}
      <section className="py-24 bg-white border-b border-divider">
        <div className="container-wide">
          <div className="mb-16">
            <p className="font-body text-[10px] font-bold text-gold uppercase tracking-[0.4em] mb-4">Why Contact Consylion </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy">Service Architecture.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-1">
            {[
              { title: "Named Points of Contact", desc: "Every client is assigned a dedicated professional—not a shared inbox.", img: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&q=80&w=800" },
              { title: "Aggressive Response Targets", desc: "One-hour response targets for all active shipment matters for Business Accounts.", img: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800" },
              { title: "Compliance-Led Support", desc: "Direct platform-integrated communication and real-time compliance documentation.", img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" },
              { title: "Operational Insights", desc: "Direct access to the real-time operational data managing your movement.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
            ].map((prop, i) => (
              <motion.div
  key={i}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: i * 0.1 }}
  className="group relative h-[450px] overflow-hidden bg-navy"
>
  <img 
    src={prop.img} 
    alt={prop.title} 
    className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 opacity-40 group-hover:opacity-60" 
  />
  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
  
  {/* The Core Alignment Fix: flex flex-col justify-end h-full */}
  <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 h-full">
    {/* Explicit layout container mapping out content distribution */}
    <div className="flex flex-col justify-between h-auto">
      
      {/* Upper Zone: Houses Title and Line Divider at a fixed baseline alignment */}
      <div className="mb-4">
        <h3 className="font-heading text-lg font-bold text-white uppercase tracking-widest mb-4 leading-tight group-hover:text-gold transition-colors">
          {prop.title}
        </h3>
        <div className="h-px w-8 bg-gold group-hover:w-full transition-all duration-700" />
      </div>
      
      {/* Lower Zone: Absolute isolated height or fixed margin containment */}
      <div className="relative min-h-[60px] flex items-start">
        <p className="font-body text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 absolute top-0 left-0 right-0">
          {prop.desc}
        </p>
      </div>

    </div>
  </div>
  
  <div className="absolute bottom-0 left-0 w-full h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
</motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;