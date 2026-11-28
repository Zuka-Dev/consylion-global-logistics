import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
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
  Building2,
  Wallet,
  Users,
} from "lucide-react";

type Highlight = { title: string; desc: string };

type JobSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  highlights?: Highlight[];
  groups?: { heading: string; bullets: string[]; note?: string }[];
  note?: string;
};

type Job = {
  id: string;
  /** Short label used in the breadcrumb and the positions list */
  shortTitle: string;
  /** Large hero heading */
  heroTitle: string;
  /** Title shown at the top of the posting card */
  title: string;
  location: string;
  department?: string;
  compensation?: string;
  availableTo?: string;
  posted: string;
  sections: JobSection[];
  apply: {
    heading: string;
    blurb: string;
    subject: string;
    /** When set, replaces the default "Send an email to…" line */
    instructions?: string;
    closing?: string;
  };
};

const HR_EMAIL = "hr@consyliongloballogistics.com";

const JOBS: Job[] = [
  {
    id: "manager-business-development-logistics-operations",
    shortTitle: "Manager, Business Development & Logistics Operations",
    heroTitle: "Manager, Business Development & Logistics Operations",
    title: "Manager, Business Development & Logistics Operations",
    location: "Multiple Locations Across Canada",
    department: "Commercial & Logistics Operations",
    compensation: "Performance-Based Profit Sharing",
    availableTo: "External Applicants",
    posted: "November 28, 2026",
    sections: [
      {
        heading: "About Consylion",
        paragraphs: [
          "Join Consylion Global Logistics Inc., a division of Consylion Holdings Inc., connecting businesses, communities and markets worldwide through integrated air and ocean freight, cargo consolidation, customs coordination, warehousing, inland transportation and last-mile distribution solutions.",
          "At Consylion, we are committed to commercial innovation, operational excellence, integrity and sustainable growth. As we expand our domestic and international presence, we are seeking ambitious professionals who thrive on developing markets, building strategic relationships and delivering measurable business outcomes.",
          "Together, we connect markets, create opportunities and move businesses forward.",
        ],
      },
      {
        heading: "Purpose of the Position",
        paragraphs: [
          "Reporting to executive leadership, the Manager, Business Development & Logistics Operations is responsible for driving commercial growth, developing new markets, expanding customer acquisition and overseeing local logistics operations in alignment with corporate objectives.",
          "Through cross-functional collaboration with Commercial, Operations, Finance, Compliance and Customer Experience teams, this role drives revenue growth, operational efficiency, sustainable profitability and the expansion of Consylion's global logistics network.",
        ],
      },
      {
        heading: "Position Accountabilities",
        groups: [
          {
            heading: "Business Development & Commercial Strategy",
            bullets: [
              "Develop and execute commercial strategies to drive customer acquisition, market penetration, revenue growth and profitability.",
              "Build a diversified customer portfolio across corporate, small and medium-sized businesses and individual customer segments.",
              "Establish strategic relationships with importers, exporters, manufacturers, retailers, distributors and other commercial stakeholders.",
              "Leverage market intelligence and competitive analysis to identify emerging business opportunities, international trade lanes and service expansion initiatives.",
              "Drive customer retention, referrals and repeat business while managing sales pipelines, forecasts and performance targets.",
              "Represent Consylion at approved industry events, business forums and networking engagements.",
            ],
          },
          {
            heading: "Logistics Operations & Service Delivery",
            bullets: [
              "Oversee local cargo pickups, receiving, consolidation, warehousing, distribution and last-mile delivery.",
              "Ensure accurate cargo documentation, weight verification, inventory management and shipment preparation.",
              "Collaborate with head office on freight movements, customs clearance coordination and authorized cargo releases.",
              "Drive operational efficiency, cost optimization, service reliability and readiness for changing shipment volumes.",
              "Ensure compliance with corporate procedures and applicable transportation, safety, security and regulatory requirements.",
            ],
          },
          {
            heading: "Customer Acquisition & Experience Coordination",
            bullets: [
              "Facilitate customer registration, onboarding and initial service engagement through approved corporate systems.",
              "Communicate approved services, shipping procedures, pricing and commercial requirements.",
              "Receive, document and refer customer complaints and service concerns through the centralized case management system.",
              "Follow up internally with the designated case management team to support timely resolution and recommend service improvements.",
              "Maintain accurate and confidential customer and transaction records within corporate platforms.",
            ],
            note: "All complaint investigations, customer escalations, resolution communications, claims, refunds and compensation decisions are managed exclusively by head office.",
          },
          {
            heading: "Financial Performance & Corporate Governance",
            bullets: [
              "Monitor revenue, shipment volumes, profitability, operating expenses and key performance indicators (KPIs).",
              "Prepare commercial, financial and operational reports to support strategic decision-making.",
              "Identify business risks and continuous improvement opportunities that enhance productivity, profitability and scalability.",
              "Ensure customer transactions are processed through authorized corporate systems and payment channels.",
              "Maintain compliance with corporate pricing, financial controls, approval frameworks, confidentiality and governance standards.",
              "Collaborate with internal teams to support strategic partnerships and international network expansion.",
            ],
          },
        ],
      },
      {
        heading: "Position Requirements",
        bullets: [
          "Bachelor's degree in Business Administration, Marketing, International Business, Supply Chain Management, Logistics or a related discipline, or equivalent professional experience.",
          "3–5 years of progressive experience in business development, sales, commercial operations, logistics, transportation or supply chain management.",
          "Demonstrated success in customer acquisition, market development, revenue generation and strategic relationship management.",
          "Strong entrepreneurial mindset, commercial acumen and financial awareness.",
          "Excellent analytical, negotiation, communication, presentation and stakeholder management skills.",
          "Ability to work independently, exercise sound judgment and manage competing commercial and operational priorities.",
          "Proficiency in Microsoft Office, CRM systems and digital reporting platforms.",
          "Valid driver's licence and access to reliable transportation.",
        ],
      },
      {
        heading: "Preferred Qualifications",
        bullets: [
          "Experience in international freight forwarding, air cargo, ocean freight or third-party logistics (3PL).",
          "Established commercial networks and knowledge of international trade, customs and cross-border logistics.",
          "Experience with TMS, WMS, CRM or ERP platforms, commercial forecasting and operational performance management.",
          "Professional qualifications in CIFFA, SCMP, CCLP, ASCM, PMP or equivalent.",
          "Air Cargo Introductory Course or Dangerous Goods Regulations training is an asset.",
        ],
      },
      {
        heading: "Compensation & Earning Potential",
        paragraphs: [
          "Consylion offers an uncapped, performance-based profit-sharing compensation model that rewards customer acquisition, revenue growth, operational efficiency and sustainable profitability.",
          "Earning potential is directly influenced by individual initiative and measurable business performance. Detailed compensation arrangements will be communicated during the recruitment process and formalized in the applicable agreement.",
        ],
        note: "Profit-sharing participation does not confer equity, corporate ownership or proprietary rights over customer accounts.",
      },
      {
        heading: "What Consylion Has to Offer",
        highlights: [
          {
            title: "Uncapped earnings:",
            desc: "Performance-based earning potential.",
          },
          {
            title: "Autonomy:",
            desc: "Professional autonomy within an established corporate governance framework.",
          },
          {
            title: "Network access:",
            desc: "Access to expanding domestic and international logistics networks.",
          },
          {
            title: "Central support:",
            desc: "Centralized freight coordination, customs, compliance and customer experience support.",
          },
          {
            title: "Resources:",
            desc: "Access to corporate technology, marketing and operational resources.",
          },
          {
            title: "Growth:",
            desc: "Opportunities for professional development, market expansion and leadership advancement.",
          },
          {
            title: "Culture:",
            desc: "An entrepreneurial, collaborative and performance-driven environment.",
          },
        ],
      },
      {
        heading: "Working Conditions",
        bullets: [
          "Combination of administrative, commercial, field-based and operational activities.",
          "Local travel to customer locations, warehouses, cargo terminals and distribution facilities.",
          "Flexibility to accommodate shipment schedules and business requirements.",
        ],
      },
      {
        heading: "Background Investigation",
        paragraphs: [
          "Successful candidates may be required to undergo criminal record checks, education and professional certification verification, employment and reference checks, and driver's licence verification.",
        ],
      },
      {
        heading: "Culture of Inclusion",
        paragraphs: [
          "Consylion Global Logistics is committed to fostering a diverse, inclusive and respectful professional environment. We welcome applications from all qualified individuals and provide recruitment accommodations upon request.",
        ],
      },
      {
        heading: "Information for Applicants",
        bullets: [
          "Applicants must be legally authorized to work in Canada.",
          "Multiple opportunities are available across Canadian markets.",
          "Applicant information will be managed in accordance with applicable Canadian privacy legislation.",
          "Only candidates selected for further consideration will be contacted.",
        ],
      },
    ],
    apply: {
      heading: "How to Apply",
      blurb: "Build markets. Connect businesses. Drive global growth.",
      instructions:
        "Qualified candidates are invited to submit their application and current résumé to hr@consyliongloballogistics.com, specifying their preferred province of operation in the email subject line as follows:",
      subject:
        "Manager, Business Development & Logistics Operations – [Preferred Province]",
      closing:
        "We appreciate your interest in career opportunities with Consylion Global Logistics. Only candidates selected to advance in the recruitment process will be contacted.",
    },
  },
  {
    id: "business-development-manager",
    shortTitle: "Business Development Representative Program",
    heroTitle: "Provincial Business Development Representative Program",
    title: "Business Development Manager — Global Logistics",
    location: "Remote — Opportunities Across Canada",
    posted: "August 10, 2026",
    sections: [
      {
        heading: "Company Description",
        paragraphs: [
          "Consylion Global Logistics Inc., a division of Consylion Holdings Inc., is a Canadian international freight forwarding and logistics organization connecting businesses and individuals to markets worldwide.",
          "Consylion provides integrated solutions across air freight, ocean freight, cargo consolidation, customs coordination, warehousing, inland transportation and last-mile delivery. Through a trusted network of carriers and logistics partners, the company delivers reliable, compliant and customer-focused transportation solutions across domestic and international markets.",
        ],
      },
      {
        heading: "The Opportunity",
        paragraphs: [
          "Consylion is expanding its commercial presence across Canada and is seeking experienced Business Development Managers to develop new markets, acquire customers and drive sustainable revenue growth.",
          "This is a highly autonomous, performance-driven opportunity for professionals who can identify commercial opportunities, build strong relationships and translate customer transportation needs into viable freight and logistics solutions.",
          "You will develop and grow your own portfolio of customers, identify new commercial opportunities and build strong client relationships while partnering with Consylion's internal teams to transition qualified business opportunities for execution.",
        ],
      },
      {
        heading: "Key Responsibilities",
        bullets: [
          "Generate new business through strategic prospecting, networking, referrals and direct market engagement.",
          "Build and grow a profitable portfolio of commercial customers within your market.",
          "Identify customer transportation requirements and position appropriate air, ocean, ground and project-logistics solutions.",
          "Build trusted relationships with business owners, procurement teams, supply-chain professionals and senior decision-makers.",
          "Develop proposals, support commercial negotiations and convert qualified opportunities into new business.",
          "Grow existing accounts by identifying opportunities for additional shipment volume, services and trade lanes.",
          "Maintain an organized commercial pipeline and ensure qualified opportunities are accurately transitioned to internal teams for pricing, onboarding and operational execution.",
        ],
      },
      {
        heading: "What We're Looking For",
        bullets: [
          "Experience: 2–4 years of successful sales, business development or account-management experience, preferably within freight forwarding, logistics, transportation or supply chain. Practical air-cargo or freight-forwarding experience is strongly preferred.",
          "Education & Certifications: Bachelor's degree in Business, Marketing, Supply Chain, Logistics or a related field preferred. Air Cargo Introductory Course, Dangerous Goods Regulations or Dangerous Goods Acceptance training is considered a strong asset.",
          "Proven ability to independently prospect, develop, negotiate and close new business.",
          "Strong understanding of freight forwarding, international transportation and supply-chain solutions.",
          "Excellent communication, negotiation, presentation and relationship-management capabilities.",
          "Commercially driven, self-directed and capable of independently developing a geographic market and managing a sales pipeline.",
          "Existing relationships within freight forwarding, airline cargo, transportation, importing or exporting are considered an advantage.",
        ],
      },
      {
        heading: "Why Join Consylion",
        highlights: [
          {
            title: "Uncapped earning potential:",
            desc: "Performance-based compensation designed to reward profitable customer acquisition, shipment volume, retention and growth.",
          },
          {
            title: "Build your own market:",
            desc: "Develop a commercial portfolio and establish long-term customer relationships within Consylion's growing Canadian network.",
          },
          {
            title: "Autonomy:",
            desc: "Independently manage your schedule, prospecting approach and business development activities.",
          },
          {
            title: "Operational support:",
            desc: "Focus on developing business while Consylion's internal teams manage pricing, onboarding and shipment execution.",
          },
          {
            title: "Growth potential:",
            desc: "Strong commercial performance can lead to expanded market opportunities and additional earning potential.",
          },
        ],
      },
    ],
    apply: {
      heading: "Ready to build something substantial?",
      blurb:
        "Join Consylion Global Logistics and help expand our commercial network across Canada.",
      subject:
        "Application: Business Development Manager — International Freight Forwarding",
    },
  },
];

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3">
        <CheckCircle2 size={18} className="text-gold shrink-0 mt-1" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Note = ({ children }: { children: string }) => (
  <p className="text-sm italic text-slate-600 border-l-4 border-gold/60 bg-slate-50 px-4 py-3 rounded-r">
    {children}
  </p>
);

const Careers = () => {
  const [copied, setCopied] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const job = JOBS.find((j) => j.id === searchParams.get("job")) ?? JOBS[0];

  const selectJob = (id: string) => {
    setSearchParams({ job: id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}?job=${job.id}`;
    if (navigator.share) {
      navigator.share({ title: job.heroTitle, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const mailto = `mailto:${HR_EMAIL}?subject=${encodeURIComponent(job.apply.subject)}`;

  const meta = [
    job.department && {
      icon: Building2,
      label: "Department",
      value: job.department,
    },
    { icon: MapPin, label: "Location", value: job.location },
    job.compensation && {
      icon: Wallet,
      label: "Compensation",
      value: job.compensation,
    },
    job.availableTo && {
      icon: Users,
      label: "Available to",
      value: job.availableTo,
    },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string }[];

  return (
    <Layout>
      {/* HEADER BAR */}
      <div className="bg-slate-100 border-b border-slate-200 py-3 text-xs text-slate-600 font-body print:hidden">
        <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-navy font-medium">
              Home
            </Link>
            <ChevronRight size={12} className="text-slate-400" />
            <Link to="/careers" className="hover:text-navy font-medium">
              Careers
            </Link>
            <ChevronRight size={12} className="text-slate-400" />
            <span className="text-navy font-bold">{job.shortTitle}</span>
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
              {job.heroTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gold font-body pt-4">
              <div className="flex items-center gap-2 font-semibold">
                <Globe2 size={18} />
                <span>Canada–Nigeria Freight Corridor</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <span>{job.posted}</span>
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
            <div className="lg:col-span-8 space-y-8 min-w-0">
              {/* MOBILE POSITION PICKER */}
              {JOBS.length > 1 && (
                <div className="lg:hidden print:hidden">
                  <label
                    htmlFor="job-select"
                    className="block text-xs font-bold uppercase tracking-widest text-navy mb-2"
                  >
                    Open Positions ({JOBS.length})
                  </label>
                  <select
                    id="job-select"
                    value={job.id}
                    onChange={(e) => selectJob(e.target.value)}
                    className="w-full border border-slate-300 rounded-md bg-white px-3 py-2.5 text-sm text-navy font-medium focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    {JOBS.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* JOB POSTING */}
              <div
                id="job-posting"
                className="bg-white border border-slate-200 p-6 sm:p-8 shadow-sm rounded-md space-y-8 font-body text-slate-700 leading-relaxed"
              >
                <div className="space-y-6">
                  <div className="text-center sm:text-left space-y-3">
                    <h3 className="font-heading text-xl font-bold text-navy">
                      {job.title}
                    </h3>
                    {meta.length === 1 ? (
                      <p className="text-sm font-medium flex items-center justify-center sm:justify-start gap-2 text-gold">
                        <MapPin /> {job.location}
                      </p>
                    ) : (
                      <dl className="grid sm:grid-cols-2 gap-3 text-sm text-left">
                        {meta.map(({ icon: Icon, label, value }) => (
                          <div
                            key={label}
                            className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded px-3 py-2.5"
                          >
                            <Icon
                              size={16}
                              className="text-gold shrink-0 mt-0.5"
                            />
                            <div>
                              <dt className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                                {label}
                              </dt>
                              <dd className="text-navy font-medium">{value}</dd>
                            </div>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {job.sections.map((section) => (
                    <div key={section.heading} className="space-y-3">
                      <h4 className="font-heading text-lg font-bold text-navy">
                        {section.heading}
                      </h4>

                      {section.paragraphs?.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}

                      {section.bullets && (
                        <BulletList items={section.bullets} />
                      )}

                      {section.groups?.map((group) => (
                        <div key={group.heading} className="space-y-2 pt-2">
                          <h5 className="font-heading text-base font-semibold text-navy">
                            {group.heading}
                          </h5>
                          <BulletList items={group.bullets} />
                          {group.note && <Note>{group.note}</Note>}
                        </div>
                      ))}

                      {section.highlights && (
                        <div className="space-y-3">
                          {section.highlights.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <Sparkles
                                size={18}
                                className="text-gold shrink-0 mt-1"
                              />
                              <div>
                                <strong className="text-navy">
                                  {item.title}{" "}
                                </strong>
                                <span>{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {section.note && <Note>{section.note}</Note>}
                    </div>
                  ))}

                  <div
                    id="apply"
                    className="bg-navy text-white p-8 md:p-10 border-l-8 border-gold mt-10 rounded-r-lg shadow-xl space-y-6"
                  >
                    <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-gold tracking-tight">
                      {job.apply.heading}
                    </h3>
                    <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-2xl">
                      {job.apply.blurb}
                    </p>
                    {job.apply.instructions ? (
                      <div className="space-y-4 text-white/80 text-sm md:text-base break-words">
                        <p>
                          {job.apply.instructions
                            .split(HR_EMAIL)
                            .flatMap((part, idx) =>
                              idx === 0
                                ? [part]
                                : [
                                    <a
                                      key={idx}
                                      href={mailto}
                                      className="text-gold font-semibold underline underline-offset-4 decoration-gold/50"
                                    >
                                      {HR_EMAIL}
                                    </a>,
                                    part,
                                  ],
                            )}
                        </p>
                        <p className="bg-white/5 border border-gold/30 rounded px-4 py-3 font-medium">
                          <span className="text-white">Subject: </span>
                          <span className="italic text-gold">{job.apply.subject}</span>
                        </p>
                        {job.apply.closing && (
                          <p className="text-white/70">{job.apply.closing}</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-white/80 text-sm md:text-base font-medium break-words">
                        Send an email to{" "}
                        <span className="text-gold font-semibold underline underline-offset-4 decoration-gold/50">
                          {HR_EMAIL}
                        </span>{" "}
                        with subject{" "}
                        <span className="italic text-gold/90 font-medium">
                          "{job.apply.subject}"
                        </span>
                      </p>
                    )}
                    <div className="pt-3">
                      <a href={mailto}>
                        <Button className="bg-gold hover:bg-gold/90 text-navy font-black text-sm md:text-base uppercase tracking-wider px-8 py-3 h-auto shadow-md transition-all transform hover:-translate-y-0.5 whitespace-normal">
                          Apply Direct via Email{" "}
                          <ArrowRight
                            size={18}
                            className="ml-2.5 inline-block"
                          />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: NAVIGATION SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-6 sticky top-24 hidden lg:block print:hidden">
              {/* OPEN POSITIONS */}
              <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-navy">
                  <Briefcase size={18} className="text-gold" />
                  <span className="font-heading text-xs font-bold uppercase tracking-widest">
                    Open Positions ({JOBS.length})
                  </span>
                </div>
                <ul className="space-y-2">
                  {JOBS.map((j) => {
                    const active = j.id === job.id;
                    return (
                      <li key={j.id}>
                        <button
                          onClick={() => selectJob(j.id)}
                          aria-current={active ? "page" : undefined}
                          className={`w-full text-left rounded px-3 py-2.5 border transition-colors ${
                            active
                              ? "bg-navy border-navy text-white"
                              : "bg-slate-50 border-slate-200 text-navy hover:border-gold"
                          }`}
                        >
                          <span className="block text-sm font-semibold leading-snug">
                            {j.shortTitle}
                          </span>
                          <span
                            className={`flex items-center gap-1 text-xs mt-1 ${active ? "text-gold" : "text-slate-500"}`}
                          >
                            <MapPin size={12} /> {j.location}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* ENTERPRISE FOOTPRINT CARD */}
              <div className="bg-navy text-white p-6 rounded-md border border-navy shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-gold">
                  <Globe2 size={18} />
                  <span className="font-heading text-xs font-bold uppercase tracking-widest">
                    Global Reach
                  </span>
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">
                    Consylion Holdings Inc.
                  </h4>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    A Canadian enterprise operating across logistics, global
                    trade, strategy, data systems, infrastructure and workforce
                    solutions.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <Link
                    to="/about"
                    className="text-xs text-gold hover:underline flex items-center gap-1 font-semibold"
                  >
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
