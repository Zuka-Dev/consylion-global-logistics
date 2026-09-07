import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Briefcase, 
  Share2, 
  Printer, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Globe2,
  ExternalLink,
  ChevronRight,
 
} from "lucide-react";

const Careers = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Provincial Business Development Representative Program",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      {/* HEADER BAR */}
      <div className="bg-slate-100 border-b border-slate-200 py-3 text-xs text-slate-600 font-body print:hidden">
        <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-navy font-medium">Home</Link>
            <ChevronRight size={12} className="text-slate-400" />
            <Link to="#" className="hover:text-navy font-medium">Careers</Link>
            <ChevronRight size={12} className="text-slate-400" />
            <span className="text-navy font-bold">Business Development Representative Program</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleShare}
              className="flex items-center gap-1.5 text-slate-600 hover:text-navy font-medium transition-colors"
            >
              <Share2 size={14} /> {copied ? "Link Copied!" : "Share Document"}
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-1.5 text-slate-600 hover:text-navy font-medium transition-colors"
            >
              <Printer size={14} /> Print
            </button>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="bg-navy text-white py-12 md:py-16 border-b border-gold/20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                CONSYLION GLOBAL LOGISTICS INC.
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Provincial Business Development Representative Program
            </h1>
            
    

            <div className="flex flex-wrap items-center gap-6 text-sm text-gold font-body pt-4">
              <div className="flex items-center gap-2 font-semibold">
                <Globe2 size={18} />
                <span>Canada–Nigeria Freight Corridor</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <span>August 10, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-start">

            {/* LEFT COLUMN: FULL DOCUMENT CONTENT (8 COLS) */}
            <div className="lg:col-span-8 space-y-8">
              

              {/* 1. JOB POSTING */}
              <div id="job-posting" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
               

                <div className="space-y-6">
                  <div className="text-center sm:text-left">
                    <h3 className="font-heading text-xl font-bold text-navy">Business Development Manager — Global Logistics</h3>
                    <p className="text-sm font-medium mt-1 flex items-center gap-2 text-gold"><MapPin /> Remote — Opportunities Across Canada</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">Company Description</h4>
                    <p>Consylion Global Logistics Inc., a division of Consylion Holdings Inc., is a Canadian international freight forwarding and logistics organization connecting businesses and individuals to markets worldwide.</p>
                    <p>Consylion provides integrated solutions across air freight, ocean freight, cargo consolidation, customs coordination, warehousing, inland transportation and last-mile delivery. Through a trusted network of carriers and logistics partners, the company delivers reliable, compliant and customer-focused transportation solutions across domestic and international markets.</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">The Opportunity</h4>
                    <p>Consylion is expanding its commercial presence across Canada and is seeking experienced Business Development Managers to develop new markets, acquire customers and drive sustainable revenue growth.</p>
                    <p>This is a highly autonomous, performance-driven opportunity for professionals who can identify commercial opportunities, build strong relationships and translate customer transportation needs into viable freight and logistics solutions.</p>
                    <p>You will develop and grow your own portfolio of customers, identify new commercial opportunities and build strong client relationships while partnering with Consylion's internal teams to transition qualified business opportunities for execution.</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">Key Responsibilities</h4>
                    <ul className="space-y-2">
                      {[
                        "Generate new business through strategic prospecting, networking, referrals and direct market engagement.",
                        "Build and grow a profitable portfolio of commercial customers within your market.",
                        "Identify customer transportation requirements and position appropriate air, ocean, ground and project-logistics solutions.",
                        "Build trusted relationships with business owners, procurement teams, supply-chain professionals and senior decision-makers.",
                        "Develop proposals, support commercial negotiations and convert qualified opportunities into new business.",
                        "Grow existing accounts by identifying opportunities for additional shipment volume, services and trade lanes.",
                        "Maintain an organized commercial pipeline and ensure qualified opportunities are accurately transitioned to internal teams for pricing, onboarding and operational execution."
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">What We're Looking For</h4>
                    <ul className="space-y-2">
                      {[
                        "Experience: 2–4 years of successful sales, business development or account-management experience, preferably within freight forwarding, logistics, transportation or supply chain. Practical air-cargo or freight-forwarding experience is strongly preferred.",
                        "Education & Certifications: Bachelor's degree in Business, Marketing, Supply Chain, Logistics or a related field preferred. Air Cargo Introductory Course, Dangerous Goods Regulations or Dangerous Goods Acceptance training is considered a strong asset.",
                        "Proven ability to independently prospect, develop, negotiate and close new business.",
                        "Strong understanding of freight forwarding, international transportation and supply-chain solutions.",
                        "Excellent communication, negotiation, presentation and relationship-management capabilities.",
                        "Commercially driven, self-directed and capable of independently developing a geographic market and managing a sales pipeline.",
                        "Existing relationships within freight forwarding, airline cargo, transportation, importing or exporting are considered an advantage."
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">Why Join Consylion</h4>
                    <div className="space-y-3">
                      {[
                        { title: "Uncapped earning potential:", desc: "Performance-based compensation designed to reward profitable customer acquisition, shipment volume, retention and growth." },
                        { title: "Build your own market:", desc: "Develop a commercial portfolio and establish long-term customer relationships within Consylion's growing Canadian network." },
                        { title: "Autonomy:", desc: "Independently manage your schedule, prospecting approach and business development activities." },
                        { title: "Operational support:", desc: "Focus on developing business while Consylion's internal teams manage pricing, onboarding and shipment execution." },
                        { title: "Growth potential:", desc: "Strong commercial performance can lead to expanded market opportunities and additional earning potential." }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Sparkles size={18} className="text-gold shrink-0 mt-1" />
                          <div>
                            <strong className="text-navy">{item.title} </strong>
                            <span>{item.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  

                 

                  <div id="apply" className="bg-navy text-white p-8 md:p-10 border-l-8 border-gold mt-10 rounded-r-lg shadow-xl space-y-6">
                    <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-gold tracking-tight">
                      Ready to build something substantial?
                    </h3>
                    <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-2xl">
                      Join Consylion Global Logistics and help expand our commercial network across Canada.
                    </p>
                    <p className="text-white/80 text-sm md:text-base font-medium">
                      Send an email to <span className="text-gold font-semibold underline underline-offset-4 decoration-gold/50"> hr@consyliongloballogistics.com</span> with subject <span className="italic text-gold/90 font-medium">"Application: Business Development Manager — International Freight Forwarding"</span>
                    </p>
                    <div className="pt-3">
                      <a href="mailto: hr@consyliongloballogistics.com?subject=Application:%20Business%20Development%20Manager%20%E2%80%94%20International%20Freight%20Forwarding">
                        <Button className="bg-gold hover:bg-gold/90 text-navy font-black text-sm md:text-base uppercase tracking-wider px-8 py-3 h-auto shadow-md transition-all transform hover:-translate-y-0.5">
                          Apply Direct via Email <ArrowRight size={18} className="ml-2.5 inline-block" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  
                </div>
              </div>

          
            </div>

            {/* RIGHT COLUMN: NAVIGATION SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-6 sticky top-24 hidden lg:block">
             

              {/* ENTERPRISE FOOTPRINT CARD */}
              <div className="bg-navy text-white p-6 rounded-md border border-navy shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-gold">
                  <Globe2 size={18} />
                  <span className="font-heading text-xs font-bold uppercase tracking-widest">Global Reach</span>
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">Consylion Holdings Inc.</h4>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    A Canadian enterprise operating across logistics, global trade, strategy, data systems, infrastructure and workforce solutions.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <Link to="/about" className="text-xs text-gold hover:underline flex items-center gap-1 font-semibold">
                    Learn about our operations <ExternalLink size={12} />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;