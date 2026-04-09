import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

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
      {/* Utility strip */}
      <div className="bg-primary text-primary-foreground text-xs py-1.5 hidden lg:block">
        <div className="container-wide flex justify-between items-center">
          <div className="flex gap-6 font-body tracking-wide">
            <span>Canada-Wide</span>
            <span className="text-accent">·</span>
            <span>Nigeria Origin</span>
            <span className="text-accent">·</span>
            <span>Air</span>
            <span className="text-accent">·</span>
            <span>Ocean</span>
            <span className="text-accent">·</span>
            <span>Cold Chain</span>
            <span className="text-accent">·</span>
            <span>Customs</span>
            <span className="text-accent">·</span>
            <span>Last-Mile</span>
          </div>
          <div className="flex gap-4">
            <Link to="/track" className="hover:text-accent transition-colors">Track Shipment</Link>
            <Link to="/business-accounts" className="hover:text-accent transition-colors">Client Portal</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container-wide flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-heading text-xl lg:text-2xl font-bold text-primary tracking-tight">
              CONSYLION
            </span>
            <span className="hidden sm:inline text-[10px] font-body font-medium text-muted-foreground tracking-widest uppercase">
              Global Logistics™
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={`text-[15px] font-body font-medium transition-colors hover:text-accent ${
                  location.pathname === l.href ? "text-accent" : "text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/track"
              className="text-sm font-body font-medium text-primary hover:text-accent transition-colors"
            >
              Track
            </Link>
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground px-5 py-2.5 text-sm font-body font-semibold hover:bg-secondary transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-card border-t border-border">
            <div className="container-wide py-6 flex flex-col gap-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-body font-medium text-foreground hover:text-accent transition-colors py-2"
                >
                  {l.label}
                </Link>
              ))}
              <hr className="border-border" />
              <Link to="/track" onClick={() => setOpen(false)} className="text-base font-body font-medium text-primary">
                Track Shipment
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="bg-primary text-primary-foreground text-center px-5 py-3 text-sm font-body font-semibold"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
