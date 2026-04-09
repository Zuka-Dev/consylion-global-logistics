import { useState } from "react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import aboutHero from "@/assets/about-hero.jpg";

const contactPaths = [
  { purpose: "General Inquiries", path: "Direct access to coordination and client support teams", response: "Within 4 business hours" },
  { purpose: "Business Accounts", path: "Account specialist for structured pricing and platform onboarding", response: "Within 1 business day" },
  { purpose: "Platform Access", path: "Request full Consylion Logistics OS™ access", response: "Within 1 business day" },
  { purpose: "Cold Chain & Regulated Cargo", path: "Connect with compliance and temperature specialists", response: "Within 2 business hours" },
  { purpose: "Partnerships & Integrations", path: "Engage with Connect™ and API integration teams", response: "Within 2 business days" },
  { purpose: "Active Shipment Support", path: "Shipment coordination team for in-transit queries", response: "Within 1 business hour" },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", org: "", email: "", phone: "", type: "", cargo: "", message: "" });

  return (
    <Layout>
      <section className="relative min-h-[50vh] flex items-center">
        <img src={aboutHero} alt="Professional contact" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
        <div className="hero-overlay" />
        <div className="relative z-10 container-wide py-20 max-w-3xl">
          <p className="eyebrow mb-4">Connect with the Institution Behind the Infrastructure</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-6">
            The infrastructure is ready. Let's build your logistics program.
          </h1>
          <p className="font-body text-primary-foreground/80">
            Every inquiry is handled by a logistics professional — not a call centre, not a ticket queue.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-8">Send an Inquiry</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="Name *" className="bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input placeholder="Organization *" className="bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="email" placeholder="Email *" className="bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                <input placeholder="Phone" className="bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <select className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="">Select Inquiry Type *</option>
                <option>General Inquiry</option>
                <option>Business Account</option>
                <option>Platform Access</option>
                <option>Cold Chain & Regulated Cargo</option>
                <option>Partnerships & Integrations</option>
                <option>Active Shipment Support</option>
              </select>
              <input placeholder="Cargo or Shipment Details" className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent" value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})} />
              <textarea placeholder="Message (500 characters maximum)" maxLength={500} rows={4} className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-accent resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              <Button size="lg" type="submit" className="w-full">Submit Inquiry</Button>
            </form>
          </div>

          {/* Contact paths */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-8">Contact Paths</h2>
            <div className="space-y-4">
              {contactPaths.map((cp, i) => (
                <div key={i} className="card-institutional">
                  <h3 className="font-body font-semibold text-foreground mb-1">{cp.purpose}</h3>
                  <p className="font-body text-foreground/60 text-sm mb-2">{cp.path}</p>
                  <p className="font-body text-accent text-xs font-semibold">{cp.response}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
