import React, { useState, useRef, useEffect } from "react";
import {
  Phone, Mail, MessageCircle, HelpCircle, ChevronDown, ChevronUp,
  Send, CheckCircle, Clock, AlertTriangle, Headphones, Globe2,
  Zap, Shield, Star, ArrowRight, PhoneCall, Radio,
  FileText, BookOpen, Map, CreditCard, Plane, Users, Loader2
} from "lucide-react";

const HELPLINES = [
  { country: "🇮🇳 India", number: "1800-MOJO-HELP", sub: "+91 1800-665-6435", hours: "24/7", color: "from-orange-500 to-amber-500" },
  { country: "🇺🇸 USA / Canada", number: "+1 (855) MOJO-GO", sub: "+1 855-665-6046", hours: "24/7", color: "from-blue-500 to-indigo-600" },
  { country: "🇬🇧 United Kingdom", number: "+44 808 MOJO", sub: "+44 808-665-6000", hours: "8am–10pm GMT", color: "from-rose-500 to-pink-600" },
  { country: "🇦🇺 Australia", number: "+61 1800 MOJO", sub: "+61 1800-665-600", hours: "7am–11pm AEST", color: "from-emerald-500 to-teal-600" },
  { country: "🇦🇪 UAE / Middle East", number: "+971 800 MOJO", sub: "+971 800-665-6000", hours: "9am–9pm GST", color: "from-violet-500 to-purple-600" },
  { country: "🌍 International", number: "+91 22 6900-MOJO", sub: "+91 22 6900-6656", hours: "24/7", color: "from-cyan-500 to-sky-600" },
];

const FAQS = [
  { q: "How do I cancel or modify my booked trip?", a: "Go to Bookings & Payments, select your booking, and tap Modify / Cancel. Cancellations 48+ hours before departure are fully refundable.", icon: Plane, color: "text-blue-500", bg: "bg-blue-50 border-blue-100" },
  { q: "My payment was deducted but booking not confirmed?", a: "This usually resolves in 30 min. Your funds are protected by MOJO Payment Shield. Still stuck? Call 1800-MOJO-HELP (24/7, free).", icon: CreditCard, color: "text-rose-500", bg: "bg-rose-50 border-rose-100" },
  { q: "How does the AI Itinerary generator work?", a: "Our AI analyses your destination, budget, dates and preferences to create a personalised day-by-day itinerary with activities, restaurants and transport.", icon: Zap, color: "text-amber-500", bg: "bg-amber-50 border-amber-100" },
  { q: "Can I use MOJO offline without internet?", a: "Yes! Switch to Offline Map mode in the map view. Saved trips, itineraries and visa info are cached locally and accessible without internet.", icon: Globe2, color: "text-emerald-500", bg: "bg-emerald-50 border-emerald-100" },
  { q: "How do I share my itinerary with companions?", a: "Open your itinerary and tap the Share icon. Send via WhatsApp, Email, or generate a shareable link. Companions view-only unless you grant edit access.", icon: Users, color: "text-violet-500", bg: "bg-violet-50 border-violet-100" },
  { q: "Is my personal data and payment info secure?", a: "MOJO uses 256-bit AES encryption. Payments use PCI-DSS Level 1 compliant tokenisation. We never store raw card numbers on our servers.", icon: Shield, color: "text-indigo-500", bg: "bg-indigo-50 border-indigo-100" },
  { q: "How do I get a visa recommendation?", a: "Navigate to Visa Information in the sidebar. Select nationality and destination. MOJO shows the visa type, processing time, fees, required documents, and nearest embassy.", icon: FileText, color: "text-orange-500", bg: "bg-orange-50 border-orange-100" },
  { q: "How do I translate the app into my language?", a: "Tap the Languages icon in the top header. Choose from 100+ languages. The entire app translates in real time — including AI-generated content.", icon: Globe2, color: "text-teal-500", bg: "bg-teal-50 border-teal-100" },
];

const CATEGORIES = [
  { label: "Booking Issues", icon: Plane, grad: "from-blue-500 to-indigo-600", bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100" },
  { label: "Payment Problems", icon: CreditCard, grad: "from-rose-500 to-pink-600", bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-100" },
  { label: "Account & Profile", icon: Users, grad: "from-violet-500 to-purple-600", bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-100" },
  { label: "Maps & Navigation", icon: Map, grad: "from-emerald-500 to-teal-600", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-100" },
  { label: "Visa & Documents", icon: FileText, grad: "from-amber-500 to-orange-600", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100" },
  { label: "Technical Issues", icon: Zap, grad: "from-cyan-500 to-sky-600", bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-100" },
];

const INIT_CHAT = [{ from: "bot", text: "👋 Hi! I'm MOJO Assistant.\n\nI can help with bookings, payments, visa info, maps and more!\n\nWhat can I help you with today?" }];

const BOT_REPLIES = {
  booking: "I can help with your booking! 📋\n\nGo to Bookings & Payments. For urgent issues:\n📞 1800-MOJO-HELP (Free, 24/7)",
  payment: "Payment issues are top priority! 💳\n\nYour money is protected by MOJO Payment Shield.\n\nStill stuck? Call 📞 1800-MOJO-HELP",
  visa: "For visa requirements: 🛂\n\nNavigate to Visa Information → select nationality + destination. We show full requirements, fees and embassy details!",
  cancel: "For cancellations: ✈️\n• 48+ hours: Full refund\n• 24-48 hours: 50% refund\n\nGo to Bookings → Select trip → Cancel/Modify",
  map: "Our maps work online AND offline! 🗺️\n\nTap the Offline Map button in the map view. Pins and routes show without internet.",
  translate: "To translate: 🌍\n\nTap the 🌐 Languages icon in the top header. Choose from 100+ languages — translates instantly!",
  def: "Thank you for reaching out! 🙏\n\n📞 India (Free): 1800-MOJO-HELP\n📞 International: +91-22-6900-6656\n💬 WhatsApp: +91 90000-6656\n\nOr raise a Support Ticket in the Ticket tab!"
};

export default function Support({ user }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState(null);
  const [ticketForm, setTicketForm] = useState({ category: "", subject: "", message: "", priority: "normal" });
  const [ticketSent, setTicketSent] = useState(false);
  const [ticketLoading, setTicketLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState(INIT_CHAT);
  const [chatInput, setChatInput] = useState("");
  const [chatTyping, setChatTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages, chatTyping]);

  const getBotReply = (msg) => {
    const l = msg.toLowerCase();
    if (l.match(/book|trip|reserv/)) return BOT_REPLIES.booking;
    if (l.match(/pay|money|refund|charg/)) return BOT_REPLIES.payment;
    if (l.match(/visa|passport|document/)) return BOT_REPLIES.visa;
    if (l.match(/cancel/)) return BOT_REPLIES.cancel;
    if (l.match(/map|offline|locat/)) return BOT_REPLIES.map;
    if (l.match(/translat|language/)) return BOT_REPLIES.translate;
    return BOT_REPLIES.def;
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMessages(prev => [...prev, { from: "user", text: msg }]);
    setChatInput("");
    setChatTyping(true);
    setTimeout(() => {
      setChatTyping(false);
      setChatMessages(prev => [...prev, { from: "bot", text: getBotReply(msg) }]);
    }, 1000 + Math.random() * 700);
  };

  const handleTicketSubmit = async (e) => {
    e.preventDefault();
    setTicketLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setTicketLoading(false);
    setTicketSent(true);
  };

  const TABS = [
    { id: "overview", label: "Help Center", icon: HelpCircle },
    { id: "helpline", label: "Helplines", icon: Phone },
    { id: "chat", label: "Live Chat", icon: MessageCircle },
    { id: "ticket", label: "Raise Ticket", icon: FileText },
    { id: "faq", label: "FAQs", icon: BookOpen },
  ];

  const ticketId = "MOJO-" + Math.random().toString(36).slice(2,8).toUpperCase();

  return (
    <div className="min-h-full pb-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 35%, #f093fb 65%, #f5576c 100%)" }}>
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white/10 rounded-full" />
        <div className="relative px-6 pt-10 pb-8">
          <div className="flex items-center gap-4 mb-5">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
              <Headphones className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">MOJO Support Center</h1>
              <p className="text-white/75 text-sm">We're here 24/7 — every journey, every moment</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 max-w-sm mb-6">
            {[{ l: "Avg Response", v: "< 2 min", I: Clock }, { l: "Satisfaction", v: "98.7%", I: Star }, { l: "Agents Online", v: "500+", I: Users }].map((s, i) => (
              <div key={i} className="bg-white/15 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-white/20">
                <s.I className="h-3.5 w-3.5 mx-auto mb-1 text-white/80" />
                <div className="text-lg font-extrabold text-white">{s.v}</div>
                <div className="text-[9px] text-white/60 uppercase tracking-wide font-bold">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-5 py-4">
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-60" />
              <div className="relative w-9 h-9 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <PhoneCall className="h-4 w-4 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-extrabold text-white/70 uppercase tracking-widest">🚨 Emergency Travel Helpline</div>
              <div className="text-2xl font-extrabold text-white tracking-wide">1800-MOJO-HELP</div>
              <div className="text-[10px] text-white/55 font-semibold">Toll Free · 24/7 · All Countries</div>
            </div>
            <a href="tel:+918006656435" className="shrink-0 flex items-center gap-1.5 bg-white text-violet-700 font-extrabold text-sm px-4 py-2.5 rounded-xl hover:bg-white/90 active:scale-95 transition-all shadow-xl">
              <Phone className="h-4 w-4" /> Call
            </a>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="flex overflow-x-auto px-4 gap-1 py-2.5">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={"shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 " + (activeTab === t.id ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md" : "text-slate-500 hover:text-slate-800 hover:bg-slate-100")}>
              <t.icon className="h-4 w-4" />{t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 max-w-5xl mx-auto">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            <section>
              <h2 className="text-lg font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                <Radio className="h-5 w-5 text-violet-500" /> Get Help Instantly
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Phone, label: "Call Helpline", sub: "1800-MOJO-HELP", desc: "Free · 24/7 support", grad: "from-emerald-400 to-teal-600", action: () => window.open("tel:+918006656435"), btn: "Call Now" },
                  { icon: MessageCircle, label: "Live AI Chat", sub: "Avg 2 min response", desc: "Chat with MOJO Assistant", grad: "from-violet-500 to-purple-700", action: () => setActiveTab("chat"), btn: "Start Chat" },
                  { icon: Mail, label: "Email Support", sub: "support@mojo.travel", desc: "Response in under 4 hours", grad: "from-blue-500 to-indigo-700", action: () => window.open("mailto:support@mojo.travel"), btn: "Send Email" },
                ].map((c, i) => (
                  <div key={i} onClick={c.action} className={"relative overflow-hidden rounded-2xl p-5 text-white bg-gradient-to-br " + c.grad + " shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"}>
                    <div className="absolute -top-5 -right-5 w-24 h-24 bg-white/10 rounded-full" />
                    <c.icon className="h-7 w-7 mb-3 relative" />
                    <div className="text-lg font-extrabold relative">{c.label}</div>
                    <div className="text-sm font-semibold relative mt-0.5 text-white/85">{c.sub}</div>
                    <div className="text-[11px] relative mt-0.5 text-white/65">{c.desc}</div>
                    <button className="mt-4 relative text-xs font-bold bg-white/20 hover:bg-white/35 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">{c.btn} <ArrowRight className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-blue-500" /> What do you need help with?
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat, i) => (
                  <button key={i} onClick={() => setActiveTab("ticket")} className={"" + cat.bg + " border " + cat.border + " rounded-2xl p-4 flex flex-col items-center gap-2.5 hover:shadow-lg hover:-translate-y-0.5 transition-all group"}>
                    <div className={"p-2.5 bg-gradient-to-br " + cat.grad + " text-white rounded-xl shadow-md group-hover:scale-110 transition-transform"}><cat.icon className="h-5 w-5" /></div>
                    <span className={"text-xs font-extrabold " + cat.text + " text-center leading-tight"}>{cat.label}</span>
                  </button>
                ))}
              </div>
            </section>

            <div className="rounded-2xl overflow-hidden shadow-lg" style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" }}>
              <div className="p-5 flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-2xl shrink-0">
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="text-white flex-1">
                  <div className="text-lg font-extrabold">WhatsApp Support</div>
                  <div className="text-sm text-white/80 mt-0.5">Chat instantly, share screenshots, get real-time help.</div>
                  <div className="text-sm font-bold mt-1">+91 90000-MOJO (+91 90000-6656)</div>
                </div>
                <a href="https://wa.me/919000066560?text=Hi+MOJO+Support" target="_blank" rel="noopener noreferrer"
                  className="shrink-0 bg-white text-green-700 font-extrabold text-sm px-4 py-2.5 rounded-xl hover:bg-green-50 transition-colors shadow-lg flex items-center gap-2">
                  Chat <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <section>
              <h2 className="text-lg font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" /> Support Availability
              </h2>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { ch: "📞 Phone Helpline", hours: "24/7 — Always on", note: "All regions, toll-free" },
                  { ch: "🤖 AI Chat Assistant", hours: "24/7 — Instant", note: "No wait time" },
                  { ch: "🎧 Human Chat Agent", hours: "6am – 12am IST", note: "Mon – Sun" },
                  { ch: "📧 Email Tickets", hours: "< 4 hour response", note: "All days" },
                  { ch: "📱 WhatsApp", hours: "8am – 11pm IST", note: "Mon – Sat" },
                  { ch: "🎥 Video Call", hours: "By appointment", note: "Premium members" },
                ].map((h, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/80 rounded-xl border border-amber-100">
                    <div className="flex-1"><div className="text-sm font-bold text-slate-800">{h.ch}</div><div className="text-xs text-slate-400">{h.note}</div></div>
                    <div className="text-xs font-extrabold text-amber-700 text-right">{h.hours}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* HELPLINES */}
        {activeTab === "helpline" && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Global Helpline Directory</h2>
              <p className="text-slate-500 text-sm">All lines are toll-free from local networks and staffed 24/7.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HELPLINES.map((h, i) => (
                <div key={i} className={"relative overflow-hidden rounded-2xl bg-gradient-to-br " + h.color + " p-5 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"}>
                  <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
                  <div className="text-base font-extrabold mb-1">{h.country}</div>
                  <div className="text-2xl font-extrabold tracking-wide">{h.number}</div>
                  <div className="text-sm text-white/80 mt-0.5 mb-2">{h.sub}</div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] bg-white/20 border border-white/20 px-2.5 py-1 rounded-full font-bold">
                    <Clock className="h-3 w-3" /> {h.hours}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <a href={"tel:" + h.sub.replace(/\s/g,"")} className="flex-1 text-center text-xs font-bold bg-white/20 hover:bg-white/35 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-white/20">
                      <Phone className="h-3.5 w-3.5" /> Call Now
                    </a>
                    <a href={"https://wa.me/" + h.sub.replace(/[\s\+\-\(\)]/g,"") + "?text=Hi+MOJO"} target="_blank" rel="noopener noreferrer"
                      className="flex-1 text-center text-xs font-bold bg-white/20 hover:bg-white/35 py-2.5 rounded-xl transition-colors flex items-center justify-center border border-white/20">
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-rose-50 p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-500 rounded-2xl shrink-0 shadow-lg"><AlertTriangle className="h-6 w-6 text-white" /></div>
                <div className="flex-1">
                  <h3 className="text-xl font-extrabold text-red-700">🆘 Emergency Travel SOS</h3>
                  <p className="text-sm text-red-600 mt-2 leading-relaxed">Lost passport, medical emergency, or stranded abroad? Our SOS line connects you to a dedicated coordinator in under 60 seconds — any country, any time.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href="tel:1800665767" className="inline-flex items-center gap-2 bg-red-600 text-white font-extrabold text-sm px-5 py-3 rounded-xl hover:bg-red-700 shadow-lg">
                      <PhoneCall className="h-4 w-4" /> SOS: 1800-665-SOS
                    </a>
                    <a href="tel:+919000066560" className="inline-flex items-center gap-2 bg-white border-2 border-red-300 text-red-700 font-extrabold text-sm px-5 py-3 rounded-xl hover:bg-red-50">
                      <Phone className="h-4 w-4" /> +91 90000-6656
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LIVE CHAT */}
        {activeTab === "chat" && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xl flex flex-col" style={{ height: "540px" }}>
              <div className="flex items-center gap-3 px-5 py-4 shrink-0" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
                <div className="relative">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl border border-white/30">🤖</div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                </div>
                <div className="flex-1">
                  <div className="font-extrabold text-white text-sm">MOJO AI Assistant</div>
                  <div className="text-[11px] text-white/65 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Online · Replies instantly
                  </div>
                </div>
                <button onClick={() => window.open("tel:+918006656435")} className="p-2 bg-white/15 rounded-xl hover:bg-white/25 transition-colors text-white">
                  <Phone className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: "linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)" }}>
                {chatMessages.map((msg, i) => (
                  <div key={i} className={"flex gap-2 " + (msg.from === "user" ? "justify-end" : "justify-start")}>
                    {msg.from === "bot" && <div className="w-8 h-8 shrink-0 mt-0.5 bg-gradient-to-br from-violet-500 to-purple-700 rounded-full flex items-center justify-center shadow-md text-base">🤖</div>}
                    <div className={"max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-sm " + (msg.from === "user" ? "bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-br-sm" : "bg-white border border-slate-100 text-slate-800 rounded-bl-sm")}>{msg.text}</div>
                    {msg.from === "user" && <div className="w-8 h-8 shrink-0 mt-0.5 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-xs font-extrabold text-white shadow-md">{(user?.fullName || "U")[0]}</div>}
                  </div>
                ))}
                {chatTyping && (
                  <div className="flex gap-2 justify-start">
                    <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-700 rounded-full flex items-center justify-center text-base">🤖</div>
                    <div className="bg-white border border-slate-100 px-4 py-3.5 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1.5">
                      {[0,150,300].map(d => <span key={d} className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: d+"ms" }} />)}
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
                {["Booking issue","Payment help","Cancel trip","Visa info","Offline map"].map(q => (
                  <button key={q} onClick={() => setChatInput(q)} className="shrink-0 text-xs font-semibold px-3 py-1.5 bg-violet-50 text-violet-700 border border-violet-200 rounded-full hover:bg-violet-100 transition-colors whitespace-nowrap">{q}</button>
                ))}
              </div>
              <div className="p-3 bg-white border-t border-slate-200 flex gap-2 shrink-0">
                <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Type your question..." className="flex-1 text-sm px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all" />
                <button onClick={sendChat} disabled={!chatInput.trim()} className="p-2.5 bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-40 shadow-md"><Send className="h-4 w-4" /></button>
              </div>
            </div>
            <p className="text-center text-xs text-slate-400 mt-3">🔒 End-to-end encrypted. Human agents 6am–12am IST.</p>
          </div>
        )}

        {/* RAISE TICKET */}
        {activeTab === "ticket" && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            {ticketSent ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl"><CheckCircle className="h-10 w-10 text-white" /></div>
                <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Ticket Submitted! 🎉</h2>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">Our team will respond within <strong>4 hours</strong> to <strong>{user?.email || "your email"}</strong>.</p>
                <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold px-5 py-2.5 rounded-xl">
                  <Clock className="h-4 w-4" /> Ticket: #{ticketId}
                </div>
                <div className="mt-6 flex justify-center gap-3">
                  <button onClick={() => { setTicketSent(false); setTicketForm({ category:"",subject:"",message:"",priority:"normal" }); }} className="text-sm font-bold text-violet-600 hover:underline">Raise another ticket</button>
                  <button onClick={() => setActiveTab("overview")} className="text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:opacity-90">Back to Help</button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Raise a Support Ticket</h2>
                <p className="text-slate-500 text-sm mb-6">Describe your issue. A specialist will respond within 4 hours.</p>
                <form onSubmit={handleTicketSubmit} className="space-y-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xl">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2.5">Issue Category *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CATEGORIES.map((cat, i) => (
                        <button key={i} type="button" onClick={() => setTicketForm(f => ({ ...f, category: cat.label }))}
                          className={"flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border-2 transition-all " + (ticketForm.category === cat.label ? "border-violet-500 bg-violet-50 text-violet-700" : "border-slate-200 hover:border-slate-300 text-slate-600")}>
                          <cat.icon className="h-3.5 w-3.5 shrink-0" /> {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2.5">Priority</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[{val:"low",label:"🟢 Low",sel:"bg-emerald-50 border-emerald-400 text-emerald-700"},{val:"normal",label:"🔵 Normal",sel:"bg-blue-50 border-blue-400 text-blue-700"},{val:"high",label:"🟠 High",sel:"bg-orange-50 border-orange-400 text-orange-700"},{val:"urgent",label:"🔴 Urgent",sel:"bg-red-50 border-red-400 text-red-700"}].map(p => (
                        <button key={p.val} type="button" onClick={() => setTicketForm(f => ({ ...f, priority: p.val }))} className={"py-2 text-xs font-extrabold rounded-xl border-2 transition-all " + (ticketForm.priority === p.val ? p.sel : "border-slate-200 text-slate-500 hover:border-slate-300")}>{p.label}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Subject *</label>
                    <input required type="text" placeholder="Brief description..." value={ticketForm.subject} onChange={e => setTicketForm(f => ({ ...f, subject: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2">Detailed Description *</label>
                    <textarea required rows={5} placeholder="Describe what happened, when, any errors seen..." value={ticketForm.message} onChange={e => setTicketForm(f => ({ ...f, message: e.target.value }))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all resize-none" />
                  </div>
                  <div className="bg-violet-50 border border-violet-100 rounded-xl p-3 flex items-start gap-2">
                    <Shield className="h-4 w-4 text-violet-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-violet-700">Account details will be automatically attached to speed up resolution. Account: <strong>{user?.email || "your email"}</strong></p>
                  </div>
                  <button type="submit" disabled={ticketLoading || !ticketForm.subject || !ticketForm.message} className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-700 text-white font-extrabold rounded-xl hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg">
                    {ticketLoading ? <><Loader2 className="h-5 w-5 animate-spin" /> Submitting...</> : <><Send className="h-5 w-5" /> Submit Support Ticket</>}
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        {/* FAQ */}
        {activeTab === "faq" && (
          <div className="space-y-3 animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Frequently Asked Questions</h2>
              <p className="text-slate-500 text-sm">Quick answers to the most common questions about MOJO.</p>
            </div>
            {FAQS.map((faq, i) => (
              <div key={i} className={"rounded-2xl border transition-all duration-300 overflow-hidden " + (openFaq === i ? "border-violet-300 shadow-lg" : "border-slate-200 hover:border-slate-300 hover:shadow-md")}>
                <button className="w-full flex items-center gap-4 px-5 py-4 text-left group" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <div className={"p-2 " + faq.bg + " rounded-xl shrink-0 border"}><faq.icon className={"h-4 w-4 " + faq.color} /></div>
                  <span className="flex-1 text-sm font-bold text-slate-800 group-hover:text-violet-700 transition-colors">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="h-5 w-5 text-violet-500 shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <div className="ml-12 pl-4 border-l-2 border-violet-200">
                      <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                      <div className="mt-3 flex gap-3">
                        <button className="text-xs font-bold text-emerald-600 flex items-center gap-1"><CheckCircle className="h-3.5 w-3.5" /> Helpful</button>
                        <button className="text-xs font-bold text-violet-600" onClick={() => setActiveTab("chat")}>Still need help? Chat →</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
