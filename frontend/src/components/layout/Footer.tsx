import { Link } from "react-router-dom";
import logo from "../../assets/logo1.png";
import bgimg from "../../assets/warehouse.jpg";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-navy text-primary-foreground">
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgimg}
          alt=""
          className="h-full w-full object-cover opacity-40" 
        />
        {/* 2. THE NAVY OVERLAY (Consylion Depth Style) */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/90 to-navy" />
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl z-0" />

      {/* 3. CONTENT LAYER */}
      <div className="container-wide relative z-10 mx-auto py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img
              src={logo}
              alt="Consylion Global Logistics"
              className="w-[240px] mb-6"
            />
            <p className="text-sm font-body text-primary-foreground/70 leading-relaxed max-w-sm">
              We do not move freight. We orchestrate trade. Consylion Global Logistics provides the technical and physical infrastructure required for modern global commerce.
            </p>
            <p className="text-xs font-serif-italic text-gold mt-6">
              The Infrastructure of Global Trade.
            </p>
          </div>

          {/* Platform Column */}
          <div>
            <h4 className="mb-6 font-body text-xs font-semibold uppercase tracking-widest text-gold">
              Platform
            </h4>
            <ul className="space-y-3">
              {[
                "Consylion Logistics OS™", "FreightFlow™", "Track™", 
                "ColdChain™", "Docs™", "Connect™", "Billing™"
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/platform"
                    className="font-body text-sm text-primary-foreground/60 transition-all duration-200 hover:text-gold hover:pl-1"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="mb-6 font-body text-xs font-semibold uppercase tracking-widest text-gold">
              Services
            </h4>
            <ul className="space-y-3">
              {["Air Freight", "Ocean Freight", "Cold Chain", "Customs & Trade", "Warehousing", "Last-Mile"].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="font-body text-sm text-primary-foreground/60 transition-all duration-200 hover:text-gold hover:pl-1"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="mb-6 font-body text-xs font-semibold uppercase tracking-widest text-gold">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { name: "About", path: "/about" },
                { name: "Case Studies", path: "/case-studies" },
                { name: "Insights", path: "/insights" },
                { name: "Contact", path: "/contact" },
                { name: "Career", path: "/careers" },
                { name: "Business Accounts", path: "/business-accounts" },
                { name: "Track Shipment", path: "/track" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="font-body text-sm text-primary-foreground/60 transition-all duration-200 hover:text-gold hover:pl-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="font-body text-xs text-primary-foreground/40 text-center md:text-left">
            © {new Date().getFullYear()} Consylion Global Logistics™, a division of Consylion Holdings Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-body text-primary-foreground/40">
            <Link to="/legal" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/legal" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link to="/legal" className="hover:text-gold transition-colors">Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;