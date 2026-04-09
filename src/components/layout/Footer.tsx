import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-wide py-16 lg:py-20">
      {/* Top */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
        {/* Brand */}
        <div className="lg:col-span-2">
          <h3 className="font-heading text-2xl font-bold mb-4">CONSYLION</h3>
          <p className="text-sm font-body text-primary-foreground/70 leading-relaxed max-w-sm">
            We do not move freight. We orchestrate trade.
          </p>
          <p className="text-xs font-body text-primary-foreground/50 mt-4">
            The Infrastructure of Global Trade.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h4 className="eyebrow text-accent mb-4">Platform</h4>
          <ul className="space-y-2 text-sm font-body text-primary-foreground/70">
            <li><Link to="/platform" className="hover:text-accent transition-colors">Consylion Logistics OS™</Link></li>
            <li><span>FreightFlow™</span></li>
            <li><span>Track™</span></li>
            <li><span>ColdChain™</span></li>
            <li><span>Docs™</span></li>
            <li><span>Connect™</span></li>
            <li><span>Billing™</span></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="eyebrow text-accent mb-4">Services</h4>
          <ul className="space-y-2 text-sm font-body text-primary-foreground/70">
            <li><Link to="/services" className="hover:text-accent transition-colors">Air Freight</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Ocean Freight</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Cold Chain</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Customs & Trade</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Warehousing</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Last-Mile</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="eyebrow text-accent mb-4">Company</h4>
          <ul className="space-y-2 text-sm font-body text-primary-foreground/70">
            <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
            <li><Link to="/case-studies" className="hover:text-accent transition-colors">Case Studies</Link></li>
            <li><Link to="/insights" className="hover:text-accent transition-colors">Insights</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            <li><Link to="/business-accounts" className="hover:text-accent transition-colors">Business Accounts</Link></li>
            <li><Link to="/track" className="hover:text-accent transition-colors">Track Shipment</Link></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-body text-primary-foreground/50">
          © {new Date().getFullYear()} Consylion Global Logistics™, a division of Consylion Holdings Inc. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs font-body text-primary-foreground/50">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Compliance</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
