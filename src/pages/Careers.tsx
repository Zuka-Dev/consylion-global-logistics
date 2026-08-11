import { useState } from "react";
import { Link } from "react-router-dom";
import { PDFDownloadLink } from "@react-pdf/renderer";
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
  AlertTriangle,
  FileText,
  BarChart,
  ListChecks,
  Banknote,
  Download
} from "lucide-react";
import ContractPDF from "@/components/ContractPDF";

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
            
            <p className="text-white/80 text-lg md:text-xl font-medium max-w-3xl pt-2">
              Job Posting • Independent Contractor Agreement • Commission & Incentive Plan • KPI Framework • Standard Operating Process
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gold font-body pt-4">
              <div className="flex items-center gap-2 font-semibold">
                <Globe2 size={18} />
                <span>Canada–Nigeria Freight Corridor</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <span>Prepared for internal use | August 10, 2026</span>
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
              
              {/* IMPORTANT NOTES BEFORE USE */}
              <div className="bg-red-50 border-l-4 border-red-600 p-6 shadow-sm rounded-r-md text-red-900 font-body text-sm leading-relaxed space-y-4">
                <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-red-700">
                  <AlertTriangle size={20} />
                  Important Notes Before Use
                </h2>
                <p>
                  This package is a working draft, not legal advice. Employment/contractor law is provincial. Before deploying nationally, have an employment lawyer licensed in each province where you engage a rep review the Independent Contractor Agreement — particularly the restrictive covenants and the contractor-classification language. Two issues are addressed directly below because they materially affect enforceability.
                </p>
                <div className="space-y-3">
                  <div>
                    <strong className="block font-bold mb-1">1. The requested 5-year, blanket non-compete will not be enforceable as written</strong>
                    <p>
                      Ontario has banned non-compete clauses for employees outright since October 2021 (Employment Standards Act, 2019 amendments), with narrow exceptions only for C-suite executives and business sales. If any representative is based in Ontario, a non-compete clause is void by statute regardless of how it's worded.
                    </p>
                    <p className="mt-2">
                      In the other provinces, courts apply a 'reasonableness' test to non-competes and will strike (not narrow) a clause that is broader than necessary in duration, geographic scope, or activity restricted. A 5-year, all-of-Canada, 'no logistics company of any kind' restriction is very likely to be found unreasonable and unenforceable for a commission-based sales role — and an unenforceable clause protects you less than a well-drafted narrower one.
                    </p>
                    <p className="mt-2">
                      What holds up much better and achieves your real goal — protecting your customer base and confidential information — is a combination of: (a) a non-solicitation clause, (b) a confidentiality clause, and (c) an explicit customer/IP ownership clause. I've built the agreement around these, plus added a narrower supplementary non-compete (12 months, defined territory, excludes Ontario) rather than the 5-year version. You can extend the non-compete duration with provincial legal review, but I'd strongly advise against filing 5 years nationally.
                    </p>
                  </div>
                  <div className="pt-2">
                    <strong className="block font-bold mb-1">2. "Commission-only, no base pay" requires true independent contractor status</strong>
                    <p>
                      If Consylion controls a worker's hours, exclusivity, methods, and tools the way an employer would, provincial employment standards legislation can deem them an employee regardless of the label on the document — which would trigger minimum wage entitlement even on a commission structure. To lawfully pay commission-only, the relationship needs to reflect genuine contractor characteristics: the rep controls their own schedule and methods, isn't exclusive to Consylion, invoices for payment, and handles their own tax remittances (no CPP/EI source deductions).
                    </p>
                    <p className="mt-2">
                      I've therefore structured this as an Independent Contractor Agreement rather than an employment offer letter. This is what actually gives you the commission-only structure you're asking for — an employment offer letter with no base pay would be a compliance risk in most provinces.
                    </p>
                  </div>
                </div>
              </div>

              {/* 1. JOB POSTING */}
              <div id="job-posting" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
                    <Briefcase size={24} className="text-gold" />
                    1. Job Posting
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="text-center sm:text-left">
                    <h3 className="font-heading text-xl font-bold text-navy">Business Development Manager — Global Logistics</h3>
                    <p className="text-sm font-medium mt-1">Location: Remote — Opportunities Across Canada</p>
                    <p className="text-sm font-medium">Engagement: Independent Contractor | Performance-Based Compensation</p>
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

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">Commercial Performance</h4>
                    <p>Success will be driven by the commercial outcomes that matter most:</p>
                    <div className="p-4 bg-slate-50 border border-slate-200 font-semibold text-navy text-sm text-center">
                      New Customer Acquisition | Gross-Profit Contribution | Shipment Volume | Revenue Growth | Customer Retention | Account Expansion
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-bold text-navy">Who Will Thrive Here</h4>
                    <p>This opportunity is suited to a commercially ambitious professional who enjoys creating opportunities, developing relationships and building a substantial portfolio of business.</p>
                    <p>Consylion is looking for individuals who want to build a market, not simply manage a sales desk.</p>
                  </div>

                  <div id="apply" className="bg-navy text-white p-8 md:p-10 border-l-8 border-gold mt-10 rounded-r-lg shadow-xl space-y-6">
                    <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-gold tracking-tight">
                      Ready to build something substantial?
                    </h3>
                    <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-2xl">
                      Join Consylion Global Logistics and help expand our commercial network across Canada.
                    </p>
                    <p className="text-white/80 text-sm md:text-base font-medium">
                      Send an email to <span className="text-gold font-semibold underline underline-offset-4 decoration-gold/50">hr@consylionholdings.com</span> with subject <span className="italic text-gold/90 font-medium">"Application: Business Development Manager — International Freight Forwarding"</span>
                    </p>
                    <div className="pt-3">
                      <a href="mailto:hr@consylionholdings.com?subject=Application:%20Business%20Development%20Manager%20%E2%80%94%20International%20Freight%20Forwarding">
                        <Button className="bg-gold hover:bg-gold/90 text-navy font-black text-sm md:text-base uppercase tracking-wider px-8 py-3 h-auto shadow-md transition-all transform hover:-translate-y-0.5">
                          Apply Direct via Email <ArrowRight size={18} className="ml-2.5 inline-block" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 italic pt-4">
                    Posting note: state the specific territory in each version you publish (e.g., "...Business Development Manager – Alberta"), and confirm with legal counsel whether "independent contractor" postings need different phrasing than employee postings under your province's employment/recruitment advertising rules before publishing. Compensation is intentionally described as performance-based/variable only — no base salary is referenced, consistent with the independent contractor structure in Section 2.
                  </div>
                </div>
              </div>

              {/* 2. INDEPENDENT CONTRACTOR AGREEMENT */}
              <div id="contractor-agreement" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
                    <FileText size={24} className="text-gold" />
                    2. Independent Contractor Agreement
                  </h2>
                  <PDFDownloadLink 
                    document={<ContractPDF />} 
                    fileName="Consylion_Independent_Contractor_Agreement.pdf"
                    className="shrink-0"
                  >
                    {({ loading }) => (
                      <Button 
                        disabled={loading} 
                        variant="outline" 
                        className="flex items-center gap-2 border-navy text-navy hover:bg-navy hover:text-white transition-colors"
                      >
                        <Download size={16} />
                        {loading ? "Generating PDF..." : "Download Template"}
                      </Button>
                    )}
                  </PDFDownloadLink>
                </div>

                <div className="space-y-6 text-sm">
                  <div className="text-center font-bold">
                    CONSYLION GLOBAL LOGISTICS INC.<br/>
                    Business Development Representative — Independent Contractor Agreement
                  </div>
                  
                  <p>This Agreement is made between Consylion Global Logistics Inc. ("the Company"), a division of Consylion Holdings Inc., and [CONTRACTOR FULL LEGAL NAME] ("the Contractor"), effective as of [START DATE].</p>

                  {[
                    {
                      title: "2.1 Nature of Relationship",
                      content: [
                        "The Contractor is engaged as an independent contractor, not an employee, of the Company. Nothing in this Agreement creates an employment, partnership, joint venture, or agency relationship except as expressly stated.",
                        "The Contractor controls the manner, means, and hours of performing the services, subject only to the deliverables and standards described in this Agreement and its schedules.",
                        "The Contractor is not required to perform services exclusively for the Company and may provide services to other clients, provided this does not conflict with Sections 2.7–2.9 (Confidentiality, Non-Solicitation, and Restrictive Covenants).",
                        "The Contractor is responsible for their own income tax remittances, CPP/EI contributions (if applicable to their business structure), business licensing, and insurance. The Company will not make source deductions and will issue the applicable tax reporting slip (e.g., T4A) annually.",
                        "The Contractor is responsible for their own equipment, vehicle, phone, and incidental business expenses unless otherwise agreed in writing."
                      ]
                    },
                    {
                      title: "2.2 Territory & Scope",
                      content: [
                        "The Contractor is assigned the territory of [PROVINCE(S)] under this national program, which operates across all Canadian provinces, and services will be marketed and delivered primarily within the assigned territory.",
                        "The Contractor's role includes: customer outreach and acquisition, marketing of Company services, customer account management, and post-customs-clearance pickup and distribution coordination within the assigned territory, as further described in the Standard Operating Process (Schedule B).",
                        "A Contractor may be assigned an additional province, subject to written approval from the Company and the Multi-Province Override terms in Schedule A (Section 3.6), where an existing top-performing Contractor expands into a new, currently-unserved territory rather than the Company recruiting a separate new Contractor for it.",
                        "Customs clearance itself is performed centrally by the Company; the Contractor's physical role begins after goods are released from customs."
                      ]
                    },
                    {
                      title: "2.3 Compensation",
                      content: [
                        "The Contractor is compensated solely through commission and incentive payments as set out in the Commission & Incentive Plan (Schedule A). No base salary or minimum guaranteed payment is provided under this Agreement, consistent with the Contractor's independent contractor status under Section 2.1.",
                        "Commission is calculated and paid bi-weekly in arrears, within 5 business days of each pay-period end, based on confirmed, invoiced, and collected freight revenue (i.e., revenue Consylion has actually received from the customer).",
                        "If a customer's payment is subsequently reversed, refunded, or written off as bad debt within 60 days of the original transaction, the corresponding commission and bonus amounts will be deducted (clawed back) from the Contractor's next scheduled payment.",
                        "The Company reserves the right to amend the Commission & Incentive Plan prospectively with [30] days' written notice; amendments will not apply retroactively to revenue already earned."
                      ]
                    },
                    {
                      title: "2.4 Customer & Data Ownership",
                      content: [
                        "All customer relationships, leads, accounts, contact information, and shipment history generated by the Contractor in the course of this engagement are and remain the sole property of the Company, both during and after the term of this Agreement.",
                        "The Contractor will use Company-provided or Company-approved systems (CRM, order forms, communication templates) to record all customer interactions, and will not maintain a separate, personal customer database for Company customers.",
                        "Upon termination of this Agreement for any reason, the Contractor will provide the Company with full records of all customer accounts, communications, and pipeline activity, and will cease all use of that customer data."
                      ]
                    },
                    {
                      title: "2.5 Marketing & Brand Use",
                      content: [
                        "The Contractor will represent the Company using only Company-approved branding, marketing materials, and messaging, and will not make representations, promises, or pricing commitments on the Company's behalf beyond what is authorized in writing."
                      ]
                    },
                    {
                      title: "2.6 Handling of Goods",
                      content: [
                        "The Contractor will collect goods from the Company-designated customs release point and coordinate handoff/distribution to the customer, exercising reasonable care for the goods while in the Contractor's possession.",
                        "The Contractor will maintain proof of pickup and proof of delivery/handoff for every shipment handled, per the Standard Operating Process (Schedule B).",
                        "This pickup/distribution function is an interim arrangement pending the Company's engagement of a dedicated last-mile distribution partner, at which point this Section may be removed by written amendment."
                      ]
                    },
                    {
                      title: "2.7 Confidentiality",
                      content: [
                        "The Contractor will keep confidential all non-public information of the Company, including customer lists, pricing, rate structures, business plans, and vendor relationships, both during and after the term of this Agreement, and will use such information solely to perform services under this Agreement."
                      ]
                    },
                    {
                      title: "2.8 Non-Solicitation (Customers & Personnel)",
                      content: [
                        "During the term of this Agreement and for 24 months following its termination, the Contractor will not, directly or indirectly, solicit or accept business from any customer the Contractor serviced or had access to through the Company, for the purpose of providing competing freight forwarding, logistics, or customs brokerage services.",
                        "During the term of this Agreement and for 24 months following its termination, the Contractor will not solicit any other Consylion representative, employee, or contractor to leave their engagement with the Company."
                      ]
                    },
                    {
                      title: "2.9 Restrictive Covenant (Limited Non-Competition)",
                      content: [
                        "During the term of this Agreement and for 24 months following its termination, the Contractor will not, within [assigned Canadian province(s), excluding Ontario], own, operate, or hold a controlling interest in a business that directly competes with the Company's Canada–Nigeria freight forwarding services.",
                        "This clause does not apply to Contractors based in Ontario, where non-competition covenants for individuals providing services are void by statute (Employment Standards Act, 2000, as amended). It also does not restrict the Contractor from employment or business activity outside the Canada–Nigeria freight forwarding niche."
                      ],
                      note: "Drafting note: 24 months is longer than the 12-month version and closer to the outer edge of what Canadian courts have upheld for sales-type restrictive covenants — reasonableness is still assessed case by case (duration + geographic scope + necessity, together), so a 24-month term combined with a broad geographic scope raises the risk of a court striking it as overreaching, which would leave zero protection rather than a reduced one. It is strongest for provinces where the Contractor's territory is well-defined and narrow. Have provincial counsel confirm 24 months is defensible in each specific province before relying on it, particularly outside Alberta/BC where case law is thinner on this length for non-executive roles."
                    },
                    {
                      title: "2.10 Consequences of Breach",
                      content: [
                        "A breach of Sections 2.4 (Customer & Data Ownership), 2.7 (Confidentiality), 2.8 (Non-Solicitation), or 2.9 (Restrictive Covenant) may cause harm to the Company that is difficult to quantify in money alone. The Company may seek injunctive relief (a court order to stop the breach) in addition to damages, without needing to prove that monetary compensation would be inadequate.",
                        "The Contractor acknowledges that a court finding any restriction in this Agreement to be broader than reasonably necessary may modify (\"blue-pencil\") or void that specific restriction, and that such a finding does not invalidate the remainder of the Agreement.",
                        "Nothing in this Section limits any statutory remedy available to the Company under applicable provincial law, including claims for breach of fiduciary duty where applicable."
                      ]
                    },
                    {
                      title: "2.11 Term & Termination",
                      content: [
                        "This Agreement may be terminated by either party with [14] days' written notice, or immediately by the Company for material breach, including breach of Sections 2.4, 2.7, 2.8, or 2.9.",
                        "Commission earned on revenue confirmed and paid prior to the termination date remains payable per Schedule A's standard payment terms; commission on revenue not yet confirmed as of the termination date is not owed unless otherwise agreed in writing."
                      ]
                    },
                    {
                      title: "2.12 Governing Law",
                      content: [
                        "This Agreement is governed by the laws of the Province of [Contractor's Province] and the federal laws of Canada applicable therein."
                      ]
                    }
                  ].map((section, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4 className="font-heading font-bold text-navy">{section.title}</h4>
                      {section.content.map((p, i) => <p key={i}>{p}</p>)}
                      {section.note && (
                        <p className="text-xs text-slate-500 italic mt-2 p-3 bg-slate-50 border border-slate-100 rounded">{section.note}</p>
                      )}
                    </div>
                  ))}

                  <div className="pt-6 border-t border-slate-200 mt-6">
                    <h4 className="font-heading font-bold text-navy mb-4">2.13 Signatures</h4>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <p className="font-semibold text-slate-600">For Consylion Global Logistics Inc.:</p>
                        <p>Name: Jane Alexander, Founder & Group CEO</p>
                        <p>Signature: ________________________________</p>
                        <p>Date: ____________________________________</p>
                      </div>
                      <div className="space-y-4">
                        <p className="font-semibold text-slate-600">Contractor:</p>
                        <p>Name: ____________________________________</p>
                        <p>Signature: ________________________________</p>
                        <p>Date: ____________________________________</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

           {/* 3. COMMISSION & INCENTIVE PLAN */}
              <div id="commission-plan" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
                    <Banknote size={24} className="text-gold" />
                    3. Commission & Incentive Plan (Schedule A)
                  </h2>
                </div>

                <div className="space-y-6 text-sm">
                  <p className="italic text-slate-500">The percentages below are illustrative, benchmarked against typical freight-forwarding agent commission ranges. I don't have your actual per-kg margin, so treat these as a starting structure to plug your real numbers into. This version is deliberately weighted to protect Company margin during a Contractor's ramp-up period (Tiers 1–2, where onboarding/support cost per customer is highest) while paying materially more at high volume — so top performers are strongly rewarded, but the early/average case stays clearly profitable for Consylion.</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">3.1 Structure Overview</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Commission is calculated on gross margin generated (freight revenue collected minus Consylion's direct freight cost), not gross revenue — this keeps commission profitable at every tier regardless of route pricing swings.</li>
                      <li>Commission tier is determined by the Contractor's total confirmed, collected shipment volume (kg) in the calendar month, combining both directions (Canada→Nigeria and Nigeria→Canada).</li>
                      <li>Commission is uncapped at the top end — the more volume and margin a Contractor generates, the more they earn — but weighted so the Company retains a larger share of margin at lower volumes, where per-customer service cost is highest.</li>
                      <li>Paid bi-weekly (Agreement Section 2.3) against revenue actually collected in that pay period; monthly tier placement is recalculated each pay period using trailing 30-day volume, so a Contractor's rate can move up or down as volume changes.</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">3.2 Monthly Volume Commission Tiers</h4>
                    <div className="overflow-x-auto border border-slate-200 rounded-md">
                      <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="p-3 font-semibold text-navy">Tier</th>
                            <th className="p-3 font-semibold text-navy">Monthly Volume (kg)</th>
                            <th className="p-3 font-semibold text-navy">Commission on Gross Margin</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          <tr><td className="p-3">1</td><td className="p-3">0 – 499 kg</td><td className="p-3">4%</td></tr>
                          <tr><td className="p-3 bg-slate-50/50">2</td><td className="p-3 bg-slate-50/50">500 – 1,999 kg</td><td className="p-3 bg-slate-50/50">6%</td></tr>
                          <tr><td className="p-3">3</td><td className="p-3">2,000 – 4,999 kg</td><td className="p-3">8%</td></tr>
                          <tr><td className="p-3 bg-slate-50/50">4</td><td className="p-3 bg-slate-50/50">5,000 – 9,999 kg</td><td className="p-3 bg-slate-50/50">10%</td></tr>
                          <tr><td className="p-3 font-bold">5</td><td className="p-3 font-bold">10,000 kg+</td><td className="p-3 font-bold text-gold">13%</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="bg-slate-50 p-4 rounded text-xs mt-2 border border-slate-200">
                      <strong>Example:</strong> if a Contractor generates 3,200 kg in a month at an average margin of $2.50/kg ($8,000 total margin), Tier 3 applies (8%) → $640 for that period, before bonuses below and before the Company's retained 92% of that margin.<br/><br/>
                      <strong>Why this favours the Company at scale:</strong> at Tier 1–3, Consylion retains 92–96% of gross margin generated — commission only becomes a larger share of margin (13%) once a Contractor is generating enough volume (10,000kg+/month) that the Company's cost-to-serve per kg has already dropped and the relationship is clearly high-value to retain. This rewards growth without giving away margin on the early, most cost-intensive volume.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-navy text-base">3.3 New Customer Acquisition Bonus</h4>
                      <table className="w-full text-left border border-slate-200 rounded-md overflow-hidden">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr><th className="p-2 text-xs">Milestone</th><th className="p-2 text-xs">Bonus</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                          <tr><td className="p-2">Each new customer's first completed & paid shipment</td><td className="p-2 font-bold">$75 flat bonus</td></tr>
                          <tr><td className="p-2">10 new customers acquired in a calendar month</td><td className="p-2 font-bold">Additional $250</td></tr>
                          <tr><td className="p-2">25 new customers acquired in a calendar month</td><td className="p-2 font-bold">Additional $750</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-navy text-base">3.4 Customer Retention Bonus (Quarterly)</h4>
                      <p className="text-xs">Based on territory retention rate (% of active customers from prior quarter shipping again in current quarter).</p>
                      <table className="w-full text-left border border-slate-200 rounded-md overflow-hidden">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr><th className="p-2 text-xs">Quarterly Retention Rate</th><th className="p-2 text-xs">Bonus</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                          <tr><td className="p-2">Below 60%</td><td className="p-2 font-bold">$0</td></tr>
                          <tr><td className="p-2">60% – 79%</td><td className="p-2 font-bold">$150</td></tr>
                          <tr><td className="p-2">80% – 89%</td><td className="p-2 font-bold">$350</td></tr>
                          <tr><td className="p-2 text-gold font-bold">90%+</td><td className="p-2 font-bold text-gold">$600</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">3.5 Pickup & Distribution Handling Fee</h4>
                    <p className="text-sm">Separate from sales commission — compensates the Contractor's operational role of collecting cleared goods from customs and coordinating distribution.</p>
                    <table className="w-full text-left border border-slate-200 rounded-md overflow-hidden max-w-lg">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr><th className="p-3 text-sm">Shipment Size</th><th className="p-3 text-sm">Flat Handling Fee (per shipment)</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        <tr><td className="p-3">Under 50 kg</td><td className="p-3 font-bold">$15</td></tr>
                        <tr><td className="p-3">50 – 200 kg</td><td className="p-3 font-bold">$25</td></tr>
                        <tr><td className="p-3">Over 200 kg</td><td className="p-3 font-bold">$40</td></tr>
                      </tbody>
                    </table>
                    <p className="text-xs italic text-slate-500 mt-2">This is a placeholder scaled to typical local pickup/delivery effort — adjust once you know real distances and vehicle costs per province. This fee should be discontinued for a given province once a dedicated distribution partner takes over that function, per Agreement Section 2.6.3.</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">3.6 National Expansion Incentives</h4>
                    <div className="space-y-4">
                      <div>
                        <strong className="block text-navy">New Province Launch Bonus</strong>
                        <p>The first Contractor to establish 15+ active, paying customers in a previously-unserved Canadian province receives a $500 launch bonus, plus a temporary Tier 2 minimum rate (6%) for their first 3 months in that province regardless of actual volume — protecting their income while the new territory ramps up.</p>
                      </div>
                      <div>
                        <strong className="block text-navy">Multi-Province Override</strong>
                        <p>A Contractor rated "Exceeding" (Section 4.2) for 3+ consecutive months in their home province may apply, with Company approval, to take on an additional province.</p>
                        <p className="mt-1">On the additional province, the Contractor earns their normal tiered commission (Section 3.2) on that province's volume, plus a 1.5% override on that province's total gross margin for the first 12 months — compensating for the extra coordination effort without the Company having to source, hire, and onboard a second Contractor from scratch.</p>
                        <p className="mt-1 font-semibold text-xs">This is capped at 2 additional provinces per Contractor at any time, to keep coverage and service quality high in each.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">3.7 Payment Terms</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>All commission and bonuses are calculated on revenue that has been invoiced to and actually collected from the customer — no commission is paid on outstanding/unpaid invoices, and amounts are subject to clawback on refunds/chargebacks per Agreement Section 2.3.</li>
                      <li>Paid bi-weekly in arrears within 5 business days of each pay-period end, by e-transfer or direct deposit, against the Contractor's invoice, across all Canadian provinces on the same national payment schedule.</li>
                      <li>The Contractor is responsible for remitting applicable taxes (e.g., GST/HST registration if their revenue exceeds the small-supplier threshold) on invoices submitted to the Company.</li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* 4. KPI FRAMEWORK */}
              <div id="kpi-framework" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
                    <BarChart size={24} className="text-gold" />
                    4. KPI & Monthly Performance Review Framework
                  </h2>
                </div>

                <div className="space-y-6 text-sm">
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">4.1 Core Monthly KPIs</h4>
                    <div className="overflow-x-auto border border-slate-200 rounded-md">
                      <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="p-3 font-semibold text-navy">KPI</th>
                            <th className="p-3 font-semibold text-navy">Target (adjust per province maturity)</th>
                            <th className="p-3 font-semibold text-navy">Data Source</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-sm">
                          <tr><td className="p-3 font-semibold">New customers acquired</td><td className="p-3">8–15 / month (ramping over first 6 months)</td><td className="p-3 text-slate-500">CRM</td></tr>
                          <tr><td className="p-3 font-semibold">Total shipment volume (kg)</td><td className="p-3">Tier-linked, min. Tier 1 by month 3</td><td className="p-3 text-slate-500">Shipment records</td></tr>
                          <tr><td className="p-3 font-semibold">Gross margin generated</td><td className="p-3">Tracked, no fixed target initially</td><td className="p-3 text-slate-500">Finance/CRM</td></tr>
                          <tr><td className="p-3 font-semibold">Customer retention rate</td><td className="p-3">≥ 70% quarterly</td><td className="p-3 text-slate-500">CRM</td></tr>
                          <tr><td className="p-3 font-semibold">Lead-to-customer conversion rate</td><td className="p-3">≥ 20%</td><td className="p-3 text-slate-500">CRM</td></tr>
                          <tr><td className="p-3 font-semibold">Average pickup-to-distribution time</td><td className="p-3">≤ 48 hours from customs release</td><td className="p-3 text-slate-500">Pickup log</td></tr>
                          <tr><td className="p-3 font-semibold">Customer complaints / escalations</td><td className="p-3 text-red-600 font-bold">0 unresolved beyond 5 business days</td><td className="p-3 text-slate-500">Support log</td></tr>
                          <tr><td className="p-3 font-semibold">Reporting compliance</td><td className="p-3">100% — weekly pipeline update + monthly report submitted on time</td><td className="p-3 text-slate-500">Manager sign-off</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">4.2 Monthly Performance Review Process</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Contractor submits a Monthly Activity Report by the 3rd business day of the following month, covering: new customers, total volume, revenue, pipeline/leads in progress, and any issues encountered.</li>
                      <li>Company reviews CRM and shipment data against the report and the KPI table above.</li>
                      <li>A brief review call (15–20 minutes) is held between the Contractor and their Company manager to discuss performance, blockers, and support needed.</li>
                    </ul>
                    
                    <p className="font-semibold pt-2">Performance is scored on a simple scale for internal tracking:</p>
                    <table className="w-full text-left border border-slate-200 rounded-md overflow-hidden">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr><th className="p-3 text-sm">Rating</th><th className="p-3 text-sm">Criteria</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        <tr><td className="p-3 font-bold text-green-700">Exceeding</td><td className="p-3">Meets/exceeds volume target AND retention ≥ 80% AND reporting 100% on time</td></tr>
                        <tr><td className="p-3 font-bold text-blue-700">On Track</td><td className="p-3">Meets volume target OR is within 20% of it, with acceptable retention and reporting</td></tr>
                        <tr><td className="p-3 font-bold text-orange-600">Needs Improvement</td><td className="p-3">Below 80% of volume target for 2 consecutive months, or retention {"<"} 60%, or reporting non-compliance</td></tr>
                        <tr><td className="p-3 font-bold text-red-600">At Risk</td><td className="p-3">Below 50% of volume target for 3 consecutive months, or repeated unresolved complaints</td></tr>
                      </tbody>
                    </table>
                    <p className="text-xs bg-slate-50 p-3 rounded mt-2">
                      Contractors rated "At Risk" for 2 consecutive quarters may have their territory reassigned or Agreement terminated per Section 2.11 — this is a business performance matter, not a disciplinary one, consistent with the independent contractor relationship.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-bold text-navy text-base">4.3 Recognition</h4>
                    <p>"Exceeding" performers are eligible for the Annual Top-Performer Incentive (Section 3.6) and priority consideration for territory expansion.</p>
                  </div>
                </div>
              </div>

              {/* 5. STANDARD OPERATING PROCESS */}
              <div id="sop" className="bg-white border border-slate-200 p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
                    <ListChecks size={24} className="text-gold" />
                    5. Standard Operating Process (Schedule B)
                  </h2>
                </div>

                <div className="space-y-6 text-sm">
                  
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">5.1 Customer Acquisition Flow</h4>
                    <ol className="list-decimal pl-5 space-y-2">
                      <li><strong>Prospecting:</strong> Contractor identifies individuals/businesses in their province shipping (or likely to ship) goods to/from Nigeria — via community networks, referrals, local business outreach, and Company-provided marketing materials.</li>
                      <li><strong>First contact & pitch:</strong> Contractor introduces Consylion's service using approved messaging, explains routes, general pricing bands, and process.</li>
                      <li><strong>Lead entry:</strong> Contractor logs the lead in the Company CRM/system immediately — this is mandatory and is how customer ownership and commission are tracked (Agreement Section 2.4).</li>
                      <li><strong>Quoting:</strong> Contractor requests or generates a quote via Company-approved tools; does not freelance pricing outside approved bands.</li>
                      <li><strong>Conversion:</strong> Customer confirms shipment, completes intake/declaration form, and makes payment through Company channels.</li>
                      <li><strong>Handoff to operations:</strong> Company's central operations team handles booking, customs documentation, and clearance.</li>
                    </ol>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">5.2 Post-Customs Pickup & Distribution Flow (Interim)</h4>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Company notifies the Contractor when a shipment for their territory has cleared customs and is ready for pickup, including location and reference number.</li>
                      <li>Contractor collects the goods from the designated release point, verifying piece count/condition against the shipment manifest, and logs proof of pickup (photo + signature/reference) in the system.</li>
                      <li>Contractor contacts the customer to arrange handoff (customer pickup point or Contractor-coordinated drop-off, per current process).</li>
                      <li>Contractor logs proof of delivery/handoff (photo + customer confirmation) — this closes the shipment and triggers the pickup/distribution fee (Section 3.5) and finalizes commission eligibility for that shipment.</li>
                      <li>Any discrepancy, damage, or delay is reported to Company operations within 24 hours.</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">5.3 Ongoing Account Management</h4>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Contractor checks in with active customers proactively (not just when they reach out) to encourage repeat shipments — this directly drives the retention bonus (Section 3.4).</li>
                      <li>Contractor flags upsell opportunities (e.g., a personal shipper who could also serve as a small business referral) to their manager.</li>
                      <li>All customer communication history is kept in the Company system, not personal phone/WhatsApp only, so it remains Company property per Agreement Section 2.4.</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">5.4 Reporting Cadence</h4>
                    <ul className="list-none space-y-2">
                      <li><strong>Weekly:</strong> brief pipeline update (new leads, quotes out, shipments in progress) — lightweight, can be a CRM view rather than a separate report.</li>
                      <li><strong>Monthly:</strong> full Activity Report by the 3rd business day of the following month (Section 4.2), feeding the performance review and commission calculation.</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-navy text-base">5.5 Escalation Path</h4>
                    <ul className="list-none space-y-2 bg-slate-50 p-4 border border-slate-200 rounded">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={16} className="text-gold mt-1 shrink-0" />
                        <span><strong>Customs delays, customer disputes, or damaged goods</strong> → escalate to Company operations same-day.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={16} className="text-gold mt-1 shrink-0" />
                        <span><strong>Contractor performance concerns</strong> → handled through the monthly review process (Section 4.2), not ad hoc.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={16} className="text-gold mt-1 shrink-0" />
                        <span><strong>Non-compliance with customer data / CRM logging requirements</strong> → treated as a Section 2.4 issue, addressed directly by the Company given its bearing on customer ownership.</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: NAVIGATION SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-6 sticky top-24 hidden lg:block">
              <div className="bg-white border border-slate-200 p-6 shadow-xs rounded-md space-y-4">
                <h3 className="font-heading text-base font-bold text-navy uppercase tracking-wider mb-2 border-b border-slate-100 pb-2">
                  Document Navigation
                </h3>
                <nav className="flex flex-col space-y-2 text-sm font-medium">
                  <a href="#job-posting" className="flex items-center gap-2 text-slate-600 hover:text-navy transition-colors py-1">
                    <Briefcase size={16} className="text-gold" />
                    1. Job Posting
                  </a>
                  <a href="#contractor-agreement" className="flex items-center gap-2 text-slate-600 hover:text-navy transition-colors py-1">
                    <FileText size={16} className="text-gold" />
                    2. Independent Contractor Agreement
                  </a>
                  <a href="#commission-plan" className="flex items-center gap-2 text-slate-600 hover:text-navy transition-colors py-1">
                    <Banknote size={16} className="text-gold" />
                    3. Commission & Incentive Plan
                  </a>
                  <a href="#kpi-framework" className="flex items-center gap-2 text-slate-600 hover:text-navy transition-colors py-1">
                    <BarChart size={16} className="text-gold" />
                    4. KPI Framework
                  </a>
                  <a href="#sop" className="flex items-center gap-2 text-slate-600 hover:text-navy transition-colors py-1">
                    <ListChecks size={16} className="text-gold" />
                    5. Standard Operating Process
                  </a>
                </nav>

                <div className="pt-4 border-t border-slate-100">
                  <a href="#apply" className="block">
                    <Button className="w-full bg-navy hover:bg-navy/90 text-white font-bold text-xs uppercase tracking-widest py-3 h-12">
                      Apply to Program
                    </Button>
                  </a>
                </div>
              </div>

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