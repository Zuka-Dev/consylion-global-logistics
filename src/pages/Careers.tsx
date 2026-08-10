import { useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { 
  ArrowDown, 
  MapPin,
  Clock,
  FileCheck,
  Users2,
  Landmark,
  ShieldCheck,
  Briefcase,
  Truck,
  BarChart3,
  CheckCircle2,
  Building2,
  Mail,
  FileText,
  Target,
  Trophy,
  Compass,
  ArrowRight
} from "lucide-react";
import index4 from "@/assets/pic3.png";
import Layout from "@/components/layout/Layout";

const Careers = () => {
  const [activeTab, setActiveTab] = useState("responsibilities");

  return (
    <Layout>
      {/* SECTION 1 — HERO HEADER */}
      <section className="relative bg-navy overflow-hidden border-b border-divider/20">
        <div className="container mx-auto px-6 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-[58%] space-y-6 z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.25em] bg-gold/10 text-gold px-3.5 py-1.5 border border-gold/30">
                Consylion Global Logistics Inc.
              </span>
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] bg-white/10 text-white/80 px-3.5 py-1.5 border border-white/10">
                Career Opportunity
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Business Development Manager <br />
              <span className="italic text-gold/90 font-serif font-normal text-2xl md:text-4xl block mt-2">
                International Freight Forwarding &amp; Project Logistics
              </span>
            </h1>

            <div className="h-1 w-24 bg-gold my-6" />

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/80 font-body">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gold" />
                <span>Remote — Opportunities Across Canada</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-gold" />
                <span>Full-Time &middot; Commercial Leadership</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-gold" />
                <span>Freight &amp; Logistics Division</span>
              </div>
            </div>

            <p className="font-body text-base text-white/70 max-w-2xl leading-relaxed pt-2">
              An autonomous, performance-driven opportunity for ambitious commercial professionals to build and own a profitable freight forwarding territory across Canada.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-gold hover:bg-gold/90 text-navy font-bold gap-2 text-xs uppercase tracking-wider"
                onClick={() => document.getElementById('apply-now')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Apply for This Role <ArrowDown size={16} />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 gap-2 text-xs uppercase tracking-wider"
                onClick={() => document.getElementById('role-details')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Requirements
              </Button>
            </div>
          </div>

          <div className="w-full lg:w-[42%] relative">
            <div className="absolute -bottom-4 -right-4 h-full w-full border-2 border-gold/40" />
            <img 
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1000&auto=format&fit=crop" 
              alt="Consylion Global Logistics Operations" 
              className="relative z-10 w-full h-[420px] rounded-sm object-cover shadow-2xl brightness-90 contrast-110"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2 — ENTERPRISE IDENTITY & THE OPPORTUNITY */}
      <section className="bg-white py-20 border-b border-divider relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Division Overview */}
            <div className="lg:col-span-5 space-y-8">
              <SectionHeading 
                eyebrow="Consylion Global Logistics" 
                title="Commercial Insight. Hands-on Execution." 
                centered={false}
              />

              <div className="relative group overflow-hidden border border-divider">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop" 
                  alt="Global Freight Operations" 
                  className="w-full h-64 object-cover contrast-110"
                />
                <div className="absolute inset-0 bg-navy/30 mix-blend-multiply" />
                <div className="absolute bottom-4 left-4 right-4 bg-navy/90 p-4 border border-gold/30">
                  <p className="font-heading text-xs font-bold text-gold uppercase tracking-widest">
                    Division of Consylion Holdings Inc.
                  </p>
                  <p className="font-body text-xs text-white/80 mt-1">
                    Calgary, Alberta &middot; Global Logistics Infrastructure
                  </p>
                </div>
              </div>

              <div className="p-6 bg-ivory border border-divider space-y-3">
                <span className="font-heading text-[10px] font-bold text-gold uppercase tracking-widest bg-navy px-2.5 py-1 inline-block">
                  Workplace Authorization
                </span>
                <p className="text-xs text-navy font-medium leading-relaxed">
                  Candidates must be legally authorized to work in Canada. We welcome applications from Canadian Citizens, Permanent Residents, and valid Canadian Work Permit holders across all provinces.
                </p>
              </div>
            </div>

            {/* Right Column: Strategic Narrative */}
            <div className="lg:col-span-7 space-y-8 font-body text-muted-foreground leading-relaxed">
              <div className="space-y-6">
                <h3 className="text-navy font-heading text-2xl font-bold leading-snug">
                  About Consylion Global Logistics
                </h3>
                <p className="text-base text-navy/80">
                  Consylion Global Logistics Inc., a division of Consylion Holdings Inc., is a Canadian international freight forwarding and logistics organization delivering responsive, customer-focused transportation solutions across domestic and international markets.
                </p>
                <p className="text-sm md:text-base">
                  Supported by a diversified group operating across logistics, global trade, strategy, data systems, infrastructure, and workforce solutions, Consylion combines commercial insight with hands-on execution to help customers move goods efficiently, reliably, and with confidence.
                </p>
              </div>

              <div className="h-px w-full bg-divider" />

              <div className="space-y-6">
                <h3 className="text-navy font-heading text-2xl font-bold leading-snug">
                  The Opportunity
                </h3>
                <p className="text-sm md:text-base">
                  Consylion is expanding its commercial presence across Canada and is seeking experienced, entrepreneurial <strong className="text-navy">Business Development Managers</strong> to develop and grow assigned territories.
                </p>
                <p className="text-sm md:text-base">
                  This is a highly autonomous, performance-driven opportunity for professionals who know how to build relationships, identify commercial opportunities, and convert customer needs into profitable freight and logistics solutions.
                </p>
                <p className="text-sm md:text-base">
                  You will be responsible for developing your own portfolio of clients while working closely with Consylion's operations team to ensure customers receive a seamless experience from initial inquiry through booking, customs coordination, and final delivery.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3 — VALUE PROPOSITION FOR CANDIDATES */}
      <section className="bg-navy text-white py-20 border-b border-gold/20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="font-body text-xs font-bold uppercase tracking-[0.3em] text-gold block mb-3">
              Why Join Consylion
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">
              Built for Commercial Entrepreneurs
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Uncapped Earning Potential",
                desc: "A performance-based compensation structure designed to reward customer acquisition, shipment volume, retention, and territory growth.",
                icon: <BarChart3 className="text-gold" size={24} />
              },
              {
                title: "Territory Ownership",
                desc: "Build and develop your own commercial market within the Consylion network with true entrepreneurial freedom.",
                icon: <Compass className="text-gold" size={24} />
              },
              {
                title: "Growth & Multi-Territory Participation",
                desc: "High performers may qualify for expanded territories, leadership opportunities, and multi-territory revenue participation.",
                icon: <Trophy className="text-gold" size={24} />
              },
              {
                title: "Complete Autonomy",
                desc: "Independently manage your schedule, prospecting approach, and customer-development strategy without corporate micromanagement.",
                icon: <Target className="text-gold" size={24} />
              },
              {
                title: "Dedicated Operational Support",
                desc: "Focus on developing customers while working alongside a execution team responsible for shipment handling and customer service.",
                icon: <Truck className="text-gold" size={24} />
              },
              {
                title: "Expanding Canadian Platform",
                desc: "Join a Canadian company building an increasingly broad logistics, trade, and supply-chain footprint.",
                icon: <Building2 className="text-gold" size={24} />
              }
            ].map((card, idx) => (
              <div key={idx} className="p-8 bg-white/5 border border-white/10 hover:border-gold/50 transition-all duration-300 group">
                <div className="mb-5 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h4 className="font-heading text-lg font-bold text-white mb-3">
                  {card.title}
                </h4>
                <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — ROLE SPECIFICATIONS (TABBED EDITORIAL BLOCK) */}
      <section id="role-details" className="py-24 bg-[#FBFBFB] border-b border-divider">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <SectionHeading 
              eyebrow="Detailed Breakdown" 
              title="Role Requirements & Expectations" 
              subtitle="Review the key operational accountabilities, qualifications, and performance metrics for this position."
              centered={false}
            />
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-divider mb-12">
            {[
              { id: "responsibilities", label: "Key Responsibilities" },
              { id: "qualifications", label: "What We're Looking For" },
              { id: "performance", label: "Performance Focus & Fit" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-heading text-xs font-bold uppercase tracking-widest transition-all border-b-2 ${
                  activeTab === tab.id
                    ? "border-gold text-navy bg-white shadow-xs"
                    : "border-transparent text-muted-foreground hover:text-navy"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Responsibilities */}
          {activeTab === "responsibilities" && (
            <div className="grid md:grid-cols-2 gap-8">
              {[
                "Develop new business through strategic prospecting, networking, referrals, and direct market engagement.",
                "Build and grow a profitable portfolio of commercial customers within your assigned territory.",
                "Identify customer transportation requirements and develop tailored air, ocean, ground, and project-logistics solutions.",
                "Establish trusted relationships with business owners, procurement teams, supply-chain professionals, and decision-makers.",
                "Develop account strategies focused on revenue growth, retention, and long-term customer value.",
                "Maintain an active and accurately managed sales pipeline from prospecting through conversion.",
                "Work closely with operations to ensure commercial commitments are operationally achievable and professionally executed.",
                "Conduct regular customer reviews and identify opportunities for additional lanes, services, and shipment volumes.",
                "Respond to customer concerns with urgency, professionalism, and strong commercial judgment.",
                "Monitor territory activity, market opportunities, and competitive developments.",
                "Consistently achieve agreed revenue, volume, customer-acquisition, and retention targets.",
                "Represent Consylion professionally in the Canadian marketplace."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white border border-divider hover:border-gold/40 transition-colors">
                  <CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" />
                  <p className="font-body text-sm text-navy/80 font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Qualifications */}
          {activeTab === "qualifications" && (
            <div className="bg-white border border-divider p-8 md:p-12 space-y-8">
              <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <h4 className="font-heading text-xs font-bold text-gold uppercase tracking-[0.2em] bg-navy px-3 py-1 inline-block">
                    Professional Experience
                  </h4>
                  <ul className="space-y-4 font-body text-sm text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span><strong>3–5+ years</strong> of successful sales, business development, or account-management experience.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Proven ability to independently generate, develop, and close new business accounts.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span><strong>Freight forwarding, logistics, transportation, or supply-chain experience</strong> is strongly preferred.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Existing industry relationships or a transferable commercial network is considered a significant advantage.</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-6">
                  <h4 className="font-heading text-xs font-bold text-gold uppercase tracking-[0.2em] bg-navy px-3 py-1 inline-block">
                    Competencies &amp; Mindset
                  </h4>
                  <ul className="space-y-4 font-body text-sm text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Strong negotiation, presentation, and consultative-selling capabilities.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Commercially minded, disciplined, and comfortable being held accountable for measurable results.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Ability to independently manage a large geographic territory and sales pipeline.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ArrowRight size={16} className="text-gold shrink-0 mt-1" />
                      <span>Bachelor's degree in Business, Marketing, Supply Chain or related field preferred, or equivalent experience.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Performance Focus */}
          {activeTab === "performance" && (
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-white border border-divider p-8 space-y-6">
                <div className="border-l-4 border-gold pl-4">
                  <h4 className="font-heading text-xl font-bold text-navy">Performance Metrics</h4>
                  <p className="font-body text-xs text-muted-foreground mt-1">Success in this role will be measured primarily through:</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    "New Customer Acquisition",
                    "Monthly Gross-Profit Contribution",
                    "Shipment Volume Growth",
                    "Territory Revenue Growth",
                    "Account Retention Rate",
                    "Active Pipeline Development"
                  ].map((metric, i) => (
                    <div key={i} className="p-4 bg-ivory border border-divider text-center">
                      <p className="font-heading text-xs font-bold text-navy uppercase tracking-wider">{metric}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 bg-navy text-white p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="font-body text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Candidate Profile</span>
                  <h4 className="font-heading text-2xl font-bold text-white">Who Will Thrive Here <span className="serif text-gold text-4xl">?</span></h4>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    You may be an excellent fit if you are commercially ambitious, comfortable creating your own opportunities, and motivated by a compensation structure where your earnings grow alongside the business you generate.
                  </p>
                  <p className="font-body text-sm text-gold italic">
                    Consylion is particularly interested in professionals who want to build a territory rather than simply manage a sales desk.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* SECTION 5 — SELECTION & APPLICATION TIMELINE */}
      <section className="py-24 bg-white border-b border-divider">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <SectionHeading 
              eyebrow="The Journey" 
              title="Selection Process" 
              subtitle="Our assessment is transparent, efficient, and structured to evaluate mutual fit."
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: <FileCheck className="text-gold" />,
                title: "Profile Submission",
                desc: "Submit your CV/Resume highlighting B2B sales or freight forwarding experience."
              },
              {
                step: "02",
                icon: <Users2 className="text-gold" />,
                title: "Initial Dialogue",
                desc: "A direct discussion with our leadership team regarding your commercial experience."
              },
              {
                step: "03",
                icon: <Landmark className="text-gold" />,
                title: "Territory Alignment",
                desc: "Review of territory strategy, target market accounts, and operational integration."
              },
              {
                step: "04",
                icon: <ShieldCheck className="text-gold" />,
                title: "Agreement & Launch",
                desc: "Formal agreement, tool provisioning, and active territory enablement."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-[#FBFBFB] border border-divider hover:border-gold transition-all duration-300 relative">
                <span className="font-heading text-3xl font-bold text-navy/10 absolute top-4 right-4">
                  {item.step}
                </span>
                <div className="mb-4">{item.icon}</div>
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider mb-2">{item.title}</h4>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — APPLICATION CTA BLOCK */}
      <section id="apply-now" className="bg-ivory py-24 border-t border-divider">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-stretch bg-white border border-divider shadow-brand-xl overflow-hidden">
            
            {/* Left Column: Visual Image Context */}
            <div className="lg:w-5/12 relative min-h-[320px] lg:min-h-auto bg-navy">
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop" 
                alt="Consylion Talent Operations" 
                className="w-full h-full object-cover grayscale contrast-125 brightness-75"
              />
              <div className="absolute inset-0 bg-navy/50 mix-blend-multiply z-10" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between z-20">
                <div>
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Application Gateway</p>
                  <h3 className="font-heading text-2xl font-bold text-white uppercase tracking-wider mt-1">Direct Submission</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-white/90">
                    <FileText size={18} className="text-gold" />
                    <p className="font-body text-xs tracking-wide">Résumé &amp; Commercial Track Record</p>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <Mail size={18} className="text-gold" />
                    <p className="font-body text-xs tracking-wide">Direct Executive Desk Review</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Email Routing Instructions */}
            <div className="lg:w-7/12 p-8 md:p-12 space-y-8 bg-card flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-l-4 border-gold pl-6">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy">
                    Ready to Build Something Substantial?
                  </h2>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xl">
                  Apply to join Consylion Global Logistics and help expand our Canadian commercial network. Submit your profile directly to our recruitment team.
                </p>
                <p className="font-body text-[11px] text-navy/80 italic bg-ivory p-3 border-l-2 border-navy/30 inline-block">
                  Note: Candidates must be legally authorized to work in Canada (Citizens, Permanent Residents, or valid Work Permit holders).
                </p>
              </div>

              <div className="border-t border-divider pt-8 space-y-6">
                <div>
                  <p className="font-body text-sm text-muted-foreground mb-2">
                    Send your résumé and brief cover introduction to:
                  </p>
                  <a 
                    href="mailto:hr@consylionholdings.com?subject=Application:%20Business%20Development%20Manager%20%E2%80%94%20International%20Freight%20Forwarding" 
                    className="font-heading text-xl md:text-2xl font-bold text-gold hover:underline tracking-tight block"
                  >
                    hr@consylionholdings.com
                  </a>
                </div>
                
                <div className="inline-block bg-navy text-ivory text-xs md:text-sm px-6 py-3 border border-divider">
                  Subject Header Target: <span className="text-gold italic font-bold">"Application: Business Development Manager — [Your Location/Province]"</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7 — COMMERCIAL FOOTER CTA */}
      <section className="bg-white py-20 border-t border-divider">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-stretch bg-white border border-divider shadow-brand-xl overflow-hidden min-h-[300px]">
            
            <div className="lg:w-1/3 relative min-h-[200px] lg:min-h-auto bg-navy">
              <img 
                src={index4} 
                alt="Consylion Capital" 
                className="w-full h-full object-cover grayscale contrast-125 brightness-90"
              />
              <div className="absolute inset-0 bg-navy/30 mix-blend-multiply z-10" />
            </div>

            <div className="lg:w-2/3 p-8 md:p-12 flex flex-col justify-between items-start gap-8 bg-card">
              <div className="border-l-4 border-gold pl-6 space-y-3 w-full">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy leading-tight">
                  Looking to engage Consylion for corporate services?
                </h2>
                <p className="text-muted-foreground font-body text-sm md:text-base max-w-xl">
                  Explore how Consylion Global Logistics aligns commercial strategy with operational execution for international shippers.
                </p>
              </div>

              <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-8 pt-4 border-t border-divider/60">
                <Link to="/contact" className="w-full sm:w-52 block">
                  <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-white h-12 w-full font-bold uppercase tracking-wider text-xs">
                    Speak to Advisor
                  </Button>
                </Link>

                <div className="text-left md:text-right space-y-1">
                  <h5 className="font-heading text-xs font-bold text-navy tracking-[0.2em] uppercase m-0">
                    Consylion Holdings Inc.
                  </h5>
                  <p className="font-body text-[10px] text-gold font-bold uppercase tracking-[0.25em] m-0">
                    Calgary, Alberta &middot; Canada
                  </p>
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