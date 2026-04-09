import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import aboutHero from "@/assets/about-hero.jpg";
import globalRoutes from "@/assets/global-routes.jpg";

const values = [
  { name: "Precision", meaning: "Every document, milestone, and temperature log must be correct the first time." },
  { name: "Visibility", meaning: "Clients see what we see — in real time, without delay or interpretation." },
  { name: "Accountability", meaning: "Named responsibility for every account, every shipment, every outcome." },
  { name: "Integrity", meaning: "Compliance is not optional. Documentation is not negotiable." },
  { name: "Scalability", meaning: "Infrastructure must grow without compromising quality." },
  { name: "Permanence", meaning: "We build systems designed to last, not temporary solutions." },
];

const pillars = [
  { name: "Platform Architecture", desc: "The Consylion Logistics OS™ is the backbone — connecting quoting, booking, customs, cold chain, documentation, and billing into one intelligent workflow." },
  { name: "Operational Coordination", desc: "Our coordination teams operate in real time, managing exceptions, validating milestones, and ensuring institutional standards." },
  { name: "Governance and Accountability", desc: "Every business account has a named logistics professional. Every shipment has a complete audit trail. Every document is version-controlled." },
];

const About = () => (
  <Layout>
    <section className="relative min-h-[60vh] flex items-center">
      <img src={aboutHero} alt="Executive boardroom" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay" />
      <div className="relative z-10 container-wide py-20 max-w-3xl">
        <p className="eyebrow mb-4">The Institution Behind the Infrastructure</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          We Orchestrate Trade.
        </h1>
        <p className="font-body text-primary-foreground/80 leading-relaxed mb-6">
          Consylion Global Logistics™ is the trade execution infrastructure company built for the world's most complex and strategically significant supply chains.
        </p>
        <p className="font-body font-semibold text-primary-foreground">
          Our mandate is not to move freight. Our mandate is to run the system that moves global trade.
        </p>
      </div>
    </section>

    {/* Who We Are */}
    <section className="section-padding bg-background">
      <div className="container-wide grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">A Global Logistics Infrastructure Company.</h2>
          <p className="font-body text-foreground/60 leading-relaxed mb-6">
            Consylion was founded on a simple premise: global trade requires infrastructure, not improvisation. Traditional logistics models rely on disconnected vendors, manual coordination, and reactive communication. We built the opposite.
          </p>
          <p className="font-body text-foreground/60 leading-relaxed">
            We are not a freight forwarder. We are the operating system of trade.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="font-body text-sm font-semibold text-foreground mb-4">Our infrastructure integrates:</h3>
          {["Freight execution across air, ocean, and land", "Customs and regulatory coordination", "Temperature-controlled logistics", "Documentation and compliance", "Last-mile delivery", "ERP/WMS integration", "Financial governance and cost control"].map((item, i) => (
            <p key={i} className="font-body text-sm text-foreground/60 flex items-start gap-2"><span className="text-accent">✓</span>{item}</p>
          ))}
        </div>
      </div>
    </section>

    {/* Purpose */}
    <section className="relative py-20">
      <img src={globalRoutes} alt="Global routes" className="img-cinematic absolute inset-0 h-full" loading="lazy" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
          To Raise the Global Standard of Logistics Execution.
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10">
          {[["Infrastructure", "Services"], ["Visibility", "Uncertainty"], ["Compliance", "Risk"], ["Execution discipline", "Improvisation"], ["Institutional governance", "Ad hoc coordination"]].map(([d, n], i) => (
            <div key={i} className="text-center">
              <p className="font-body text-sm font-semibold text-accent">{d}</p>
              <p className="font-body text-xs text-primary-foreground/40 mt-1">Not {n}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Pillars */}
    <section className="section-padding bg-muted">
      <div className="container-wide">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-16">One Platform. One Protocol. One Standard.</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div key={i} className="card-institutional">
              <span className="font-heading text-3xl font-bold text-accent/30">{i + 1}</span>
              <h3 className="font-body text-lg font-semibold text-foreground mt-4 mb-3">{p.name}</h3>
              <p className="font-body text-foreground/60 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding bg-background">
      <div className="container-wide">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-16">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div key={i} className="card-institutional">
              <h3 className="font-body text-lg font-semibold text-foreground mb-2">{v.name}</h3>
              <p className="font-body text-foreground/60 text-sm">{v.meaning}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-12">
          <Button size="lg" asChild><Link to="/platform">Explore the Platform</Link></Button>
          <Button variant="outline" size="lg" asChild><Link to="/contact">Contact Our Team</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
