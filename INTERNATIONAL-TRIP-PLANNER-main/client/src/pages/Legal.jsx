import React, { useState } from "react";
import {
  Scale, FileText, Shield, AlertTriangle, ChevronDown, ChevronUp,
  CheckCircle, XCircle, BookOpen, Globe2, Lock, Copyright, Gavel,
  AlertCircle, Info, Star, ArrowRight, Mail, Phone, ExternalLink
} from "lucide-react";

const EFFECTIVE_DATE = "June 25, 2026";
const APP_NAME = "MOJO – My Own Journey Organiser";
const COMPANY = "MOJO Travel Technologies Pvt. Ltd.";
const CONTACT_EMAIL = "legal@mojo.travel";
const CONTACT_PHONE = "+91 22 6900-6656";

// ─── Reusable Section Box ──────────────────────────────────────────────────────
function Section({ icon: Icon, color, bg, border, title, children }) {
  return (
    <div className={`rounded-2xl border ${border} ${bg} p-6 space-y-4`}>
      <div className="flex items-center gap-3">
        <div className={`p-2.5 ${color.replace("text-","bg-").replace("-700","-100")} rounded-xl`}>
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
        <h3 className={`text-lg font-extrabold ${color} font-display`}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ─── Clause ───────────────────────────────────────────────────────────────────
function Clause({ number, title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border border-slate-200 overflow-hidden transition-all duration-300 ${open ? "shadow-md" : "hover:border-slate-300"}`}>
      <button
        className="w-full flex items-center gap-3 px-5 py-3.5 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className="shrink-0 w-7 h-7 bg-gradient-to-br from-violet-500 to-purple-600 text-white text-xs font-extrabold rounded-full flex items-center justify-center shadow-sm">
          {number}
        </span>
        <span className="flex-1 text-sm font-bold text-slate-800 group-hover:text-violet-700 transition-colors">{title}</span>
        {open ? <ChevronUp className="h-4 w-4 text-violet-500 shrink-0" /> : <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 pt-0">
          <div className="ml-10 pl-4 border-l-2 border-violet-200 text-sm text-slate-600 leading-relaxed space-y-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Bullet item ──────────────────────────────────────────────────────────────
function Bullet({ icon: Icon, color, children }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className={`h-4 w-4 ${color} mt-0.5 shrink-0`} />
      <span className="text-sm text-slate-700 leading-relaxed">{children}</span>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Legal() {
  const [activeTab, setActiveTab] = useState("copyright");

  const TABS = [
    { id: "copyright", label: "Copyright Policy", icon: Copyright, grad: "from-violet-600 to-purple-700" },
    { id: "rules", label: "Rules & Regulations", icon: Gavel, grad: "from-blue-600 to-indigo-700" },
    { id: "disclaimer", label: "Disclaimer", icon: AlertTriangle, grad: "from-amber-500 to-orange-600" },
    { id: "privacy", label: "Privacy Policy", icon: Lock, grad: "from-emerald-500 to-teal-600" },
  ];

  return (
    <div className="min-h-full pb-16">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #3730a3 40%, #6d28d9 70%, #7c3aed 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='white' fill-opacity='0.3'/%3E%3C/svg%3E\")" }} />
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/10 rounded-full" />
        <div className="relative px-6 pt-10 pb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
              <Scale className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Legal Center</h1>
              <p className="text-white/75 text-sm mt-0.5">Copyright, Rules, Regulations & Disclaimer</p>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3.5 flex items-start gap-3">
            <Info className="h-5 w-5 text-white/80 mt-0.5 shrink-0" />
            <div className="text-white/85 text-sm leading-relaxed">
              These policies govern your use of <strong className="text-white">{APP_NAME}</strong>. By using our platform you agree to all terms outlined below.
              <span className="block mt-1 text-white/60 text-xs">Effective Date: {EFFECTIVE_DATE} &nbsp;·&nbsp; Version 1.2.4</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="flex overflow-x-auto px-4 gap-1 py-2.5 hide-scrollbar">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 ${activeTab === t.id ? "bg-gradient-to-r " + t.grad + " text-white shadow-md" : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"}`}>
              <t.icon className="h-4 w-4" />{t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-6">

        {/* ══ COPYRIGHT POLICY ══ */}
        {activeTab === "copyright" && (
          <div className="space-y-6 animate-fade-in">
            {/* Header card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 p-6 text-white shadow-xl">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full" />
              <Copyright className="h-8 w-8 mb-3 relative" />
              <h2 className="text-2xl font-extrabold relative">Copyright Policy</h2>
              <p className="text-white/80 text-sm mt-1 relative">
                © {new Date().getFullYear()} {COMPANY}. All rights reserved.
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full relative">
                <CheckCircle className="h-3.5 w-3.5" /> Protected under Indian Copyright Act, 1957
              </div>
            </div>

            <Section icon={Copyright} color="text-violet-700" bg="bg-violet-50" border="border-violet-100" title="Ownership of Content">
              <Bullet icon={CheckCircle} color="text-violet-500">
                All content on MOJO — including text, graphics, logos, icons, images, AI-generated itineraries, map overlays, destination data, UI designs, and software code — is the exclusive property of {COMPANY} or its content suppliers.
              </Bullet>
              <Bullet icon={CheckCircle} color="text-violet-500">
                The MOJO name, logo, and tagline "My Own Journey Organiser" are registered trademarks. Unauthorised use constitutes infringement.
              </Bullet>
              <Bullet icon={CheckCircle} color="text-violet-500">
                AI-generated travel content, itineraries, and summaries produced within the app are subject to copyright and may not be reproduced commercially.
              </Bullet>
            </Section>

            <Section icon={CheckCircle} color="text-emerald-700" bg="bg-emerald-50" border="border-emerald-100" title="Permitted Use">
              <Bullet icon={CheckCircle} color="text-emerald-500">Personal, non-commercial use of the platform and its features.</Bullet>
              <Bullet icon={CheckCircle} color="text-emerald-500">Sharing itinerary links with travel companions for trip coordination.</Bullet>
              <Bullet icon={CheckCircle} color="text-emerald-500">Downloading and printing generated itineraries for personal offline reference.</Bullet>
              <Bullet icon={CheckCircle} color="text-emerald-500">Quoting brief excerpts from destination information with proper attribution to MOJO.</Bullet>
            </Section>

            <Section icon={XCircle} color="text-rose-700" bg="bg-rose-50" border="border-rose-100" title="Prohibited Uses">
              <Bullet icon={XCircle} color="text-rose-500">Reproducing, distributing, or commercially exploiting any platform content without written consent.</Bullet>
              <Bullet icon={XCircle} color="text-rose-500">Reverse-engineering, decompiling, or creating derivative works from the MOJO application.</Bullet>
              <Bullet icon={XCircle} color="text-rose-500">Using MOJO branding, trademarks, or logos in any third-party application or marketing.</Bullet>
              <Bullet icon={XCircle} color="text-rose-500">Scraping, harvesting, or automated extraction of any data, destination listings, or AI outputs.</Bullet>
              <Bullet icon={XCircle} color="text-rose-500">Re-publishing AI itineraries on blogs, social media, or commercial websites without attribution.</Bullet>
            </Section>

            <Section icon={Globe2} color="text-blue-700" bg="bg-blue-50" border="border-blue-100" title="Third-Party Content & Licences">
              <Bullet icon={Info} color="text-blue-500">Map tiles provided by CartoDB and OpenStreetMap under ODbL and CC-BY licences respectively.</Bullet>
              <Bullet icon={Info} color="text-blue-500">Leaflet.js used under BSD 2-Clause licence.</Bullet>
              <Bullet icon={Info} color="text-blue-500">Lucide icons used under the ISC licence.</Bullet>
              <Bullet icon={Info} color="text-blue-500">Hotel and flight data powered by third-party travel APIs — subject to their respective copyright terms.</Bullet>
              <Bullet icon={Info} color="text-blue-500">User-uploaded photos remain property of the uploader; by uploading, you grant MOJO a royalty-free licence to display them within the platform.</Bullet>
            </Section>

            <Section icon={Mail} color="text-indigo-700" bg="bg-indigo-50" border="border-indigo-100" title="Copyright Infringement Claims (DMCA)">
              <p className="text-sm text-slate-700 leading-relaxed">If you believe any content on MOJO infringes your copyright, please submit a written notice to our Copyright Agent including: (a) identification of the copyrighted work, (b) location of the infringing material, (c) your contact information, and (d) a statement of good faith belief.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={`mailto:${CONTACT_EMAIL}?subject=Copyright Infringement Notice`} className="inline-flex items-center gap-1.5 text-xs font-bold bg-indigo-600 text-white px-3 py-2 rounded-xl hover:bg-indigo-700 transition-colors">
                  <Mail className="h-3.5 w-3.5" /> {CONTACT_EMAIL}
                </a>
              </div>
            </Section>
          </div>
        )}

        {/* ══ RULES & REGULATIONS ══ */}
        {activeTab === "rules" && (
          <div className="space-y-6 animate-fade-in">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-xl">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full" />
              <Gavel className="h-8 w-8 mb-3 relative" />
              <h2 className="text-2xl font-extrabold relative">Rules & Regulations</h2>
              <p className="text-white/80 text-sm mt-1 relative">Terms of Use & Platform Guidelines — Effective {EFFECTIVE_DATE}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full relative">
                <Scale className="h-3.5 w-3.5" /> Governed by Indian IT Act, 2000 & Consumer Protection Laws
              </div>
            </div>

            <div className="space-y-3">
              <Clause number="1" title="Eligibility & Account Registration">
                <p>You must be at least 18 years of age to create an account. By registering, you represent that all information provided is accurate and current. You are responsible for maintaining the confidentiality of your login credentials.</p>
                <p>Accounts found to be fraudulent, duplicate, or created with false information will be suspended without notice.</p>
              </Clause>
              <Clause number="2" title="Booking & Transaction Rules">
                <p>All bookings made through MOJO are subject to availability and confirmation by the respective service provider (hotel, airline, cab operator).</p>
                <p>MOJO acts as an intermediary platform. Prices displayed are indicative; final prices are confirmed at checkout. Currency conversion rates are updated every 24 hours.</p>
                <p>Users must review all booking details carefully before confirming payment. MOJO is not liable for bookings made with incorrect dates, names, or passenger details entered by the user.</p>
              </Clause>
              <Clause number="3" title="Cancellation & Refund Policy">
                <p><strong>Flight Bookings:</strong> Cancellations 72+ hours before departure — full refund minus processing fee. 24–72 hours — 50% refund. Under 24 hours — no refund (airline policy applies).</p>
                <p><strong>Hotel Bookings:</strong> Free cancellation up to 48 hours before check-in for most properties. Non-refundable rates clearly marked at booking.</p>
                <p><strong>Cab Bookings:</strong> Free cancellation up to 1 hour before scheduled pickup.</p>
                <p>Refunds are processed within 5–7 business days to the original payment method.</p>
              </Clause>
              <Clause number="4" title="User Conduct & Prohibited Activities">
                <p>Users agree not to: (a) use the platform for any illegal purpose; (b) impersonate any person or entity; (c) post defamatory, obscene, or harmful content in feedback/reviews; (d) attempt to gain unauthorised access to any system; (e) use bots or automated scripts to interact with the platform.</p>
                <p>Violation of conduct rules may result in immediate account termination and legal action under applicable law.</p>
              </Clause>
              <Clause number="5" title="Intellectual Property Rights">
                <p>All platform features, AI models, map components, and design elements are proprietary to {COMPANY}. Users receive a limited, non-exclusive, non-transferable licence to use the platform solely for personal travel planning.</p>
              </Clause>
              <Clause number="6" title="Payment Security & Fraud Prevention">
                <p>MOJO employs PCI-DSS Level 1 compliant payment processing. Suspicious transactions may be flagged and held for manual review. Users must not attempt to use fraudulent payment methods; such activity will be reported to law enforcement.</p>
              </Clause>
              <Clause number="7" title="Data & Privacy Compliance">
                <p>MOJO processes personal data in compliance with the Digital Personal Data Protection Act, 2023 (India) and GDPR principles. Data is stored on secure Indian servers. Users may request data deletion by contacting {CONTACT_EMAIL}.</p>
              </Clause>
              <Clause number="8" title="Limitation of Liability">
                <p>MOJO's total liability for any claim shall not exceed the amount paid by the user for the specific transaction giving rise to the claim. MOJO is not liable for indirect, incidental, consequential, or punitive damages.</p>
              </Clause>
              <Clause number="9" title="Governing Law & Dispute Resolution">
                <p>These terms are governed by the laws of India. Any disputes shall first be attempted to be resolved through mediation. If unresolved, disputes shall be submitted to the exclusive jurisdiction of courts in Mumbai, Maharashtra, India.</p>
              </Clause>
              <Clause number="10" title="Modification of Terms">
                <p>MOJO reserves the right to modify these rules at any time. Users will be notified of material changes via email and in-app notification at least 14 days before they take effect. Continued use of the platform after notification constitutes acceptance.</p>
              </Clause>
            </div>

            {/* Highlighted obligations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", title: "Your Rights as a User", items: ["Full refund for provider-cancelled bookings", "Data portability and deletion on request", "Transparent pricing with no hidden fees", "24/7 support and dispute resolution", "Right to leave honest reviews"] },
                { icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", title: "Your Responsibilities", items: ["Provide accurate personal information", "Secure your account credentials", "Review booking details before confirming", "Comply with destination travel laws", "Respect other travellers in community features"] },
              ].map((col, i) => (
                <div key={i} className={`${col.bg} border ${col.border} rounded-2xl p-5`}>
                  <div className="flex items-center gap-2 mb-3">
                    <col.icon className={`h-5 w-5 ${col.color}`} />
                    <h4 className={`text-sm font-extrabold ${col.color}`}>{col.title}</h4>
                  </div>
                  <ul className="space-y-1.5">
                    {col.items.map((it, j) => <li key={j} className="text-xs text-slate-700 flex items-start gap-1.5"><span className={`font-bold ${col.color}`}>•</span> {it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ DISCLAIMER ══ */}
        {activeTab === "disclaimer" && (
          <div className="space-y-6 animate-fade-in">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-xl">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full" />
              <AlertTriangle className="h-8 w-8 mb-3 relative" />
              <h2 className="text-2xl font-extrabold relative">Disclaimer</h2>
              <p className="text-white/80 text-sm mt-1 relative">Please read carefully before using MOJO services</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full relative">
                <AlertTriangle className="h-3.5 w-3.5" /> Last Updated: {EFFECTIVE_DATE}
              </div>
            </div>

            {/* Main disclaimer block */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-base font-extrabold text-amber-800 mb-2">General Disclaimer</h3>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    The information provided on MOJO is for general travel planning and informational purposes only. While we strive for accuracy, <strong>MOJO makes no warranties, expressed or implied, regarding the completeness, reliability, suitability, or availability of any information, products, services, or related graphics contained on this platform for any purpose.</strong>
                  </p>
                  <p className="text-sm text-amber-900 leading-relaxed mt-2">
                    Any reliance you place on such information is strictly at your own risk. MOJO shall not be held responsible for any loss or damage — including, without limitation, indirect or consequential loss — arising from the use of this platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: Plane,
                  color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-100",
                  title: "Travel Information Disclaimer",
                  content: "Travel advisories, visa requirements, entry restrictions, and destination information are subject to change without notice. MOJO aggregates data from government and third-party sources but does not guarantee the accuracy or currency of visa fees, processing times, or travel restrictions. Always verify with official government sources and your country's embassy before travel."
                },
                {
                  icon: CreditCard,
                  color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-100",
                  title: "Pricing & Availability Disclaimer",
                  content: "Flight prices, hotel rates, and cab fares displayed on MOJO are sourced from third-party APIs and may change at any time. The price shown at search is indicative only; the final confirmed price is shown at checkout. MOJO is not responsible for price fluctuations, rate changes, or availability discrepancies caused by third-party providers."
                },
                {
                  icon: Star,
                  color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-100",
                  title: "AI-Generated Content Disclaimer",
                  content: "Itineraries, destination summaries, packing lists, and travel tips generated by our AI system are based on general data and algorithmic output. They are not a substitute for professional travel advice, local knowledge, or up-to-date destination research. AI outputs may contain inaccuracies — please verify all AI suggestions independently before making travel decisions."
                },
                {
                  icon: AlertCircle,
                  color: "text-orange-700", bg: "bg-orange-50", border: "border-orange-100",
                  title: "External Links Disclaimer",
                  content: "MOJO may contain links to third-party websites (airlines, hotels, visa portals, embassy websites). These links are provided for convenience only. MOJO does not endorse, control, or take responsibility for the content, privacy policies, or availability of external sites. Accessing external links is entirely at the user's own risk."
                },
                {
                  icon: Shield,
                  color: "text-indigo-700", bg: "bg-indigo-50", border: "border-indigo-100",
                  title: "No Warranty Disclaimer",
                  content: "MOJO is provided on an 'as is' and 'as available' basis without any warranties of any kind — either express or implied — including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. MOJO does not warrant that the platform will be uninterrupted, error-free, secure, or virus-free."
                },
                {
                  icon: Globe2,
                  color: "text-teal-700", bg: "bg-teal-50", border: "border-teal-100",
                  title: "Force Majeure Disclaimer",
                  content: "MOJO shall not be liable for any failure or delay in service caused by circumstances beyond our reasonable control including: natural disasters, pandemics, government-imposed travel bans, civil unrest, airline strikes, cybersecurity incidents, war, terrorism, or any other force majeure event. In such cases, we will endeavour to provide maximum assistance in rescheduling or refunding where possible."
                },
                {
                  icon: Lock,
                  color: "text-slate-700", bg: "bg-slate-50", border: "border-slate-200",
                  title: "Health & Safety Disclaimer",
                  content: "Travel health information, vaccination requirements, and safety advisories provided on MOJO are for general guidance only. We strongly recommend consulting a medical professional before travel to destinations with specific health requirements or advisories. MOJO is not liable for any health issues arising from travel to any destination."
                },
                {
                  icon: Scale,
                  color: "text-purple-700", bg: "bg-purple-50", border: "border-purple-100",
                  title: "Legal Limitation Disclaimer",
                  content: "To the maximum extent permitted by applicable law, MOJO excludes all representations, warranties, and conditions relating to our platform and its use. Nothing in this disclaimer will limit or exclude our or your liability for death or personal injury, fraud or fraudulent misrepresentation, or any other liability that cannot be excluded under applicable law."
                },
              ].map((sec, i) => (
                <div key={i} className={`${sec.bg} border ${sec.border} rounded-2xl p-5`}>
                  <div className="flex items-start gap-3">
                    <div className={`p-2 ${sec.bg} border ${sec.border} rounded-xl shrink-0`}>
                      <sec.icon className={`h-4.5 w-4.5 ${sec.color}`} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-extrabold ${sec.color} mb-1.5`}>{sec.title}</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{sec.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Acceptance block */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white">
              <h3 className="text-lg font-extrabold mb-2">Acceptance of Disclaimer</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                By using the MOJO platform, you acknowledge that you have read, understood, and agree to be bound by this Disclaimer. If you do not agree with any part of this Disclaimer, please discontinue use of the platform immediately.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 hover:bg-white/25 px-4 py-2.5 rounded-xl transition-colors border border-white/20">
                  <Mail className="h-3.5 w-3.5" /> {CONTACT_EMAIL}
                </a>
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g,"")}`} className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 hover:bg-white/25 px-4 py-2.5 rounded-xl transition-colors border border-white/20">
                  <Phone className="h-3.5 w-3.5" /> {CONTACT_PHONE}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ══ PRIVACY POLICY ══ */}
        {activeTab === "privacy" && (
          <div className="space-y-6 animate-fade-in">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-xl">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full" />
              <Lock className="h-8 w-8 mb-3 relative" />
              <h2 className="text-2xl font-extrabold relative">Privacy Policy</h2>
              <p className="text-white/80 text-sm mt-1 relative">How we collect, use, and protect your personal data</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full relative">
                <CheckCircle className="h-3.5 w-3.5" /> DPDP Act 2023 & GDPR Compliant
              </div>
            </div>

            <div className="space-y-3">
              <Clause number="1" title="Information We Collect">
                <p><strong>Account Data:</strong> Name, email address, phone number, and password (hashed).</p>
                <p><strong>Travel Data:</strong> Trip destinations, dates, preferences, itineraries, and booking history you create within MOJO.</p>
                <p><strong>Payment Data:</strong> Tokenised card information processed by PCI-DSS compliant payment gateways. We never store raw card numbers.</p>
                <p><strong>Device & Usage Data:</strong> IP address, browser type, device identifiers, pages visited, and feature usage patterns for analytics and security.</p>
                <p><strong>Location Data:</strong> Approximate location for map features (only when permission granted). We do not track location continuously.</p>
              </Clause>
              <Clause number="2" title="How We Use Your Data">
                <p>• To provide and improve travel planning features.</p>
                <p>• To process bookings and send confirmation notifications.</p>
                <p>• To personalise AI-generated itinerary recommendations.</p>
                <p>• To send transactional emails and service notifications.</p>
                <p>• To detect fraud, security threats, and policy violations.</p>
                <p>• To comply with legal obligations and regulatory requirements.</p>
              </Clause>
              <Clause number="3" title="Data Sharing & Third Parties">
                <p>We share limited data with: (a) Payment processors for transaction completion; (b) Hotel, airline, and cab APIs to fulfil bookings; (c) Cloud infrastructure providers for secure storage; (d) Analytics tools under data processing agreements.</p>
                <p>We do NOT sell your personal data to advertisers or data brokers.</p>
              </Clause>
              <Clause number="4" title="Data Retention">
                <p>Account data is retained for the duration of your account plus 2 years. Booking records are retained for 7 years for financial compliance. You may request earlier deletion by writing to {CONTACT_EMAIL}.</p>
              </Clause>
              <Clause number="5" title="Your Rights">
                <p>You have the right to: Access your data · Correct inaccurate data · Request deletion · Object to processing · Data portability · Withdraw consent at any time. Contact {CONTACT_EMAIL} to exercise any right.</p>
              </Clause>
              <Clause number="6" title="Cookies & Tracking">
                <p>We use essential cookies for authentication and session management, and analytics cookies (opt-out available) for product improvement. We do not use third-party advertising cookies. Manage cookie preferences in browser settings.</p>
              </Clause>
              <Clause number="7" title="Security Measures">
                <p>We employ: 256-bit AES data encryption · TLS 1.3 for data in transit · Multi-factor authentication · Regular penetration testing · SOC 2 Type II certified infrastructure · 24/7 security monitoring.</p>
              </Clause>
              <Clause number="8" title="Children's Privacy">
                <p>MOJO is not intended for users under 18. We do not knowingly collect data from minors. If you believe a child has created an account, contact us immediately for removal.</p>
              </Clause>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
              <h4 className="text-sm font-extrabold text-emerald-700 mb-3 flex items-center gap-2"><Shield className="h-4.5 w-4.5" /> Data Protection Officer</h4>
              <p className="text-sm text-slate-700">For any privacy concerns, data requests, or complaints, contact our Data Protection Officer:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={`mailto:dpo@mojo.travel`} className="inline-flex items-center gap-2 text-xs font-bold bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition-colors"><Mail className="h-3.5 w-3.5" /> dpo@mojo.travel</a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-xs font-bold bg-white border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl hover:bg-emerald-50 transition-colors"><Mail className="h-3.5 w-3.5" /> {CONTACT_EMAIL}</a>
              </div>
            </div>
          </div>
        )}

        {/* ── Footer note ── */}
        <div className="mt-8 pt-6 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {COMPANY} · All rights reserved.
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            For legal inquiries: <a href={`mailto:${CONTACT_EMAIL}`} className="text-violet-600 hover:underline font-bold">{CONTACT_EMAIL}</a>
            &nbsp;·&nbsp; <a href={`tel:${CONTACT_PHONE.replace(/\s/g,"")}`} className="text-violet-600 hover:underline font-bold">{CONTACT_PHONE}</a>
          </p>
          <p className="text-[10px] text-slate-300 mt-2 max-w-xl mx-auto">
            These policies were last reviewed and updated on {EFFECTIVE_DATE}. MOJO reserves the right to update these documents at any time.
          </p>
        </div>
      </div>
    </div>
  );
}
