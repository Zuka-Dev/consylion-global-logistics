import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import globalRoutes from "@/assets/global-routes.jpg";

const Track = () => (
  <Layout>
    <section className="relative min-h-[50vh] flex items-center">
      <img src={globalRoutes} alt="Global tracking" className="img-cinematic absolute inset-0 h-full" width={1920} height={1080} />
      <div className="hero-overlay-full" />
      <div className="relative z-10 container-wide py-20 text-center max-w-2xl mx-auto">
        <p className="eyebrow mb-4">Real-Time Visibility Through the Consylion Logistics OS™</p>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-6">
          Real-Time Visibility. Every Shipment. Every Milestone.
        </h1>
        <p className="font-body text-primary-foreground/70 mb-8">
          Track your shipment through the same system our coordination teams use internally. Every milestone is verified, time-stamped, and updated in real time.
        </p>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container-wide max-w-lg mx-auto text-center">
        <div className="card-institutional p-10">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Track Your Shipment</h2>
          <p className="font-body text-foreground/60 text-sm mb-8">
            Our full tracking platform is currently in development. For real-time shipment updates, please contact our coordination team or access your Business Account portal.
          </p>
          <div className="space-y-4">
            <Button size="lg" className="w-full" asChild>
              <a href="https://app.consylion.com" target="_blank" rel="noopener noreferrer">
                Go to Tracking App
              </a>
            </Button>
            <Button variant="outline" size="lg" className="w-full" asChild>
              <Link to="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { state: "In Transit", desc: "Map-based route visualization, real-time milestones" },
            { state: "Customs", desc: "Filing reference, estimated clearance window" },
            { state: "Last Mile", desc: "Carrier details, confirmed delivery window" },
            { state: "Delivered", desc: "Timestamp, POD link, document download" },
            { state: "Exception", desc: "Alert badge, coordination response status" },
            { state: "Cold Chain", desc: "Temperature status, compliance badge" },
          ].map((s, i) => (
            <div key={i} className="card-institutional text-left">
              <h3 className="font-body text-sm font-semibold text-foreground mb-1">{s.state}</h3>
              <p className="font-body text-xs text-foreground/50">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Track;
