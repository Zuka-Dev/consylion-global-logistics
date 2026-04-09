import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../../assets/minilogo.png";
import { Button } from "../ui/button";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* 1. UTILITY STRIP (Inherited from Logistics, Styled by Holdings) */}
      <div className="bg-navy text-white/90 text-[10px] py-2 hidden lg:block border-b border-white/5">
        <div className="container-wide flex justify-between items-center">
          <div className="flex gap-6 font-body font-bold capitalise tracking-widest">
            <span className="flex items-center gap-2">Canada-Wide</span>
            <span className="text-gold">•</span>
            <span>Nigeria Origin</span>
            <span className="text-gold">•</span>
            <span>Air</span>
            <span className="text-gold">•</span>
            <span>Ocean</span>
            <span className="text-gold">•</span>
            <span>Cold Chain</span>
            <span className="text-gold">•</span>
            <span>Customs</span>
          </div>
          <div className="flex gap-6 font-body font-bold capitalise tracking-widest">
            <Link to="/track" className="hover:text-gold transition-colors">Track Shipment</Link>
            <Link to="/business-accounts" className="hover:text-gold transition-colors">Client Portal</Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION (Sticky & Translucent) */}
      <nav className="bg-card/95 backdrop-blur-md border-b border-divider sticky top-0 z-50 h-[72px] lg:h-[80px]">
        <div className="container-wide flex items-center justify-between h-full">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="Consylion" className="w-10 transition-opacity group-hover:opacity-80" />
            <div className="flex gap-2 items-center">
              <span className="font-heading text-xl font-bold tracking-wide text-primary">
                CONSYLION
              </span>
              <span className="text-xs font-body font-medium text-muted-foreground tracking-widest capitalise mt-1">
                Global Logistics™
              </span>
            </div>
          </Link>

          {/* Desktop Links (Holdings Style Hover) */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={`relative text-sm font-body font-medium capitalise tracking-wide transition-colors hover:text-gold ${
                  location.pathname === l.href ? "text-gold" : "text-navy"
                } after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              to="/track"
              className="text-xs font-body font-edium capitalise tracking-wide text-navy hover:text-gold transition-colors"
            >
              Track
            </Link>
            <Button variant="nav" size="default" asChild>
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setOpen(!open)} 
            className="lg:hidden p-2 text-navy hover:text-gold transition-colors"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* 3. MOBILE MENU */}
        {open && (
          <div className="lg:hidden bg-card border-t border-divider animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="container-wide py-8 flex flex-col gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-body font-bold capitalise tracking-widest text-navy hover:text-gold py-3 border-b border-divider/50 last:border-0"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-4">
                <Link 
                  to="/track" 
                  onClick={() => setOpen(false)} 
                  className="text-sm font-body font-bold capitalise tracking-widest text-gold text-center py-2"
                >
                  Track Shipment
                </Link>
                <Button variant="nav" size="lg" className="w-full" asChild>
                  <Link to="/contact" onClick={() => setOpen(false)}>
                    Get a Quote
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;