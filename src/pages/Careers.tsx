import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Briefcase, 
  Building2, 
  Share2, 
  Printer, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Calendar,
  Globe2,
  Mail,
  ExternalLink,
  ChevronRight
} from "lucide-react";

const Careers = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Business Development Manager — Consylion Global Logistics",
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
      {/* CPR / ENTERPRISE JOB HEADER BAR */}
      <div className="bg-slate-100 border-b border-slate-200 py-3 text-xs text-slate-600 font-body">
        <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-navy font-medium">Home</Link>
            <ChevronRight size={12} className="text-slate-400" />
            <Link to="#" className="hover:text-navy font-medium">Careers</Link>
            <ChevronRight size={12} className="text-slate-400" />
            <span className="text-navy font-bold">Business Development Manager</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleShare}
              className="flex items-center gap-1.5 text-slate-600 hover:text-navy font-medium transition-colors"
            >
              <Share2 size={14} /> {copied ? "Link Copied!" : "Share Job"}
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

      {/* CPR BANNER & JOB TITLE HERO */}
      <section className="bg-navy text-white py-10 md:py-14 border-b border-gold/20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-gold text-navy font-bold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-xs">
jOB OPENING              </span>
              <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                Consylion Global Logistics
              </span>
            </div>

            <h1 className="font-heading text-2xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Business Development Manager — International Freight Forwarding &amp; Project Logistics
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-xs md:text-sm text-white/80 font-body pt-2">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gold" />
                <span>Location: Remote — Opportunities Across Canada</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-gold" />
                <span>Commercial Leadership / Full-Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-gold" />
                <span>Freight &amp; Logistics Division</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CPR ATS CONTENT AREA */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">

            {/* LEFT COLUMN: MAIN JOB SPECIFICATIONS (8 COLS) */}
            <div className="lg:col-span-8 bg-white border border-slate-200 p-6 md:p-10 shadow-xs space-y-10 text-slate-700 font-body text-sm md:text-base leading-relaxed">
              
              {/* ABOUT CONSYLION GLOBAL LOGISTICS */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  About Consylion Global Logistics
                </h2>
                <p>
                  Consylion Global Logistics Inc., a division of Consylion Holdings Inc., is a Canadian international freight forwarding and logistics organization delivering responsive, customer-focused transportation solutions across domestic and international markets.
                </p>
                <p>
                  Supported by a diversified group operating across logistics, global trade, strategy, data systems, infrastructure and workforce solutions, Consylion combines commercial insight with hands-on execution to help customers move goods efficiently, reliably and with confidence.
                </p>
              </div>

              {/* THE OPPORTUNITY */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  The Opportunity
                </h2>
                <p>
                  Consylion is expanding its commercial presence across Canada and is seeking experienced, entrepreneurial Business Development Managers to develop and grow assigned territories.
                </p>
                <p>
                  This is a highly autonomous, performance-driven opportunity for professionals who know how to build relationships, identify commercial opportunities and convert customer needs into profitable freight and logistics solutions.
                </p>
                <p>
                  You will be responsible for developing your own portfolio of clients while working closely with Consylion's operations team to ensure customers receive a seamless experience from initial inquiry through booking, customs coordination and final delivery.
                </p>
              </div>

              {/* KEY RESPONSIBILITIES */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  Key Responsibilities
                </h2>
                <ul className="space-y-3 pt-2">
                  {[
                    "Develop new business through strategic prospecting, networking, referrals and direct market engagement.",
                    "Build and grow a profitable portfolio of commercial customers within your territory.",
                    "Identify customer transportation requirements and develop tailored air, ocean, ground and project-logistics solutions.",
                    "Establish trusted relationships with business owners, procurement teams, supply-chain professionals and senior decision-makers.",
                    "Develop account strategies focused on revenue growth, retention and long-term customer value.",
                    "Maintain an active and accurately managed sales pipeline from prospecting through conversion.",
                    "Work closely with operations to ensure commercial commitments are operationally achievable and professionally executed.",
                    "Conduct regular customer reviews and identify opportunities for additional lanes, services and shipment volumes.",
                    "Respond to customer concerns with urgency, professionalism and strong commercial judgment.",
                    "Monitor territory activity, market opportunities and competitive developments.",
                    "Consistently achieve agreed revenue, volume, customer-acquisition and retention targets.",
                    "Represent Consylion professionally in the Canadian marketplace."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WHAT WE'RE LOOKING FOR */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  What We're Looking For
                </h2>
                <ul className="space-y-3 pt-2">
                  {[
                    "3–5+ years of successful sales, business development or account-management experience.",
                    "Proven ability to independently generate, develop and close new business.",
                    "Freight forwarding, logistics, transportation or supply-chain experience is strongly preferred.",
                    "Existing industry relationships or a transferable commercial network is an advantage.",
                    "Strong negotiation, presentation and consultative-selling capabilities.",
                    "Excellent relationship-management and customer-service skills.",
                    "Commercially minded, disciplined and comfortable being accountable for measurable results.",
                    "Ability to independently manage a large geographic territory and sales pipeline.",
                    "Strong planning, organizational and follow-through capabilities.",
                    "Bachelor's degree in Business, Marketing, Supply Chain or a related discipline preferred, or equivalent professional experience.",
                    "Reliable transportation and willingness to support local customer and shipment activities when required."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WHY JOIN CONSYLION */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  Why Join Consylion
                </h2>
                <div className="space-y-4 pt-2">
                  {[
                    {
                      title: "Uncapped earning potential:",
                      desc: "A performance-based compensation structure designed to reward customer acquisition, shipment volume, retention and territory growth."
                    },
                    {
                      title: "Territory ownership:",
                      desc: "Build and develop your own commercial market within the Consylion network."
                    },
                    {
                      title: "Growth opportunities:",
                      desc: "High performers may qualify for expanded territories, leadership opportunities and multi-territory revenue participation."
                    },
                    {
                      title: "Autonomy:",
                      desc: "Independently manage your schedule, prospecting approach and customer-development strategy."
                    },
                    {
                      title: "Operational support:",
                      desc: "Focus on developing customers while working alongside a team responsible for shipment execution and customer service."
                    },
                    {
                      title: "Growing platform:",
                      desc: "Join a Canadian company building an increasingly broad logistics and international trade footprint."
                    },
                    {
                      title: "Recognition for performance:",
                      desc: "Strong commercial results, customer retention and sustained territory development are directly rewarded."
                    }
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

              {/* PERFORMANCE FOCUS */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  Performance Focus
                </h2>
                <p>Success in this role will be measured primarily through:</p>
                <div className="p-4 bg-slate-50 border border-slate-200 font-semibold text-navy text-xs md:text-sm leading-relaxed">
                  New customer acquisition &nbsp;|&nbsp; Monthly gross-profit contribution &nbsp;|&nbsp; Shipment volume &nbsp;|&nbsp; Revenue growth &nbsp;|&nbsp; Customer retention &nbsp;|&nbsp; Pipeline development &nbsp;|&nbsp; Account expansion
                </div>
              </div>

              {/* WHO WILL THRIVE HERE */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl md:text-2xl font-bold text-navy border-b border-slate-200 pb-3">
                  Who Will Thrive Here?
                </h2>
                <p>
                  You may be an excellent fit if you are commercially ambitious, comfortable creating your own opportunities and motivated by a compensation structure where your earnings can grow alongside the business you generate.
                </p>
                <p>
                  Consylion is particularly interested in professionals who want to build a territory rather than simply manage a sales desk.
                </p>
              </div>

              <div id="apply" className="bg-navy text-white p-8 md:p-10 border-l-8 border-gold mt-10 rounded-r-lg shadow-xl space-y-6">
  <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-gold tracking-tight">
    Ready to build something substantial?
  </h3>
  
  <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-2xl">
    Apply to join Consylion Global Logistics and help expand our Canadian commercial network.
  </p>

  <p className="text-white/80 text-sm md:text-base font-medium">
    Send an email to <span className="text-gold font-semibold underline underline-offset-4 decoration-gold/50">hr@consyliongloballogistics.com</span> with subject <span className="italic text-gold/90 font-medium">"Application: Business Development Manager — International Freight Forwarding"</span>
  </p>

  <div className="pt-3">
    <a href="mailto:hr@consyliongloballogistics.com?subject=Application:%20Business%20Development%20Manager%20%E2%80%94%20International%20Freight%20Forwarding">
      <Button className="bg-gold hover:bg-gold/90 text-navy font-black text-sm md:text-base uppercase tracking-wider px-8 py-3 h-auto shadow-md transition-all transform hover:-translate-y-0.5">
        Apply Direct via Email <ArrowRight size={18} className="ml-2.5 inline-block" />
      </Button>
    </a>
  </div>
</div>

            </div>

            {/* RIGHT COLUMN: CPR SUMMARY SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-6 sticky top-24">
              
              {/* JOB ACTION BOX */}
              <div className="bg-white border border-slate-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="font-heading text-base font-bold text-navy uppercase tracking-wider mb-1">
                    Job Overview
                  </h3>
                </div>

                <a href="#apply" className="block">
                  <Button className="w-full bg-gold hover:bg-gold/90 text-navy font-bold text-xs uppercase tracking-widest py-3 h-12">
                    Apply Now
                  </Button>
                </a>

                <div className="border-t border-slate-200 pt-4 space-y-3 text-xs text-slate-600 font-body">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Position Title:</span>
                    <span className="font-semibold text-navy text-right">Business Development Manager</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Location:</span>
                    <span className="font-semibold text-navy text-right">Remote — Canada</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Employment Type:</span>
                    <span className="font-semibold text-navy text-right">Full-Time</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Department:</span>
                    <span className="font-semibold text-navy text-right">Freight &amp; Logistics</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500 font-medium">Company:</span>
                    <span className="font-semibold text-navy text-right">Consylion Global Logistics</span>
                  </div>
                </div>
              </div>

              {/* ENTERPRISE FOOTPRINT CARD */}
              <div className="bg-navy text-white p-6 border border-navy shadow-xs space-y-4">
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