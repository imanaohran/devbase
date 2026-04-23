import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useState, useRef } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { toast } from "sonner";
import { ConvexError } from "convex/values";
import { usePageSeo } from "@/hooks/use-page-seo.ts";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Tech", href: "#tech" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { num: "01", title: "Custom Software Development", desc: "End-to-end engineering for web, mobile, and enterprise platforms — from architecture to deployment." },
  { num: "02", title: "CRM & ERP Systems", desc: "Business-critical platforms built to your exact process — scalable, integrated, and built to last." },
  { num: "03", title: "Mobile Applications", desc: "iOS, Android, and React Native apps used by thousands of daily active users." },
  { num: "04", title: "POS & Delivery Solutions", desc: "All-in-one point-of-sale with kitchen, delivery, call center, and customer app modules." },
  { num: "05", title: "Digital Transformation", desc: "Rearchitecting legacy systems and modernizing business processes with the right technology." },
  { num: "06", title: "Software Integration", desc: "Microservices, APIs, and data pipelines that connect your tools and power your operations." },
];

const TECH_ROW1 = ["React", "Next.js", "Vue.js", "TypeScript", "Node.js", "Laravel", "PHP", "PostgreSQL"];
const TECH_ROW2 = ["React Native", "iOS / Swift", "Android", "MySQL", "Firebase", "AWS", "Docker", "REST APIs"];

type PortfolioFilter = "All" | "App" | "Web";

const PROJECTS: { name: string; type: string; filter: PortfolioFilter; img: string; url?: string }[] = [
  { name: "Lads Burger", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/LadsBurger.png" },
  { name: "Carpet Service App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/Nodi.png" },
  { name: "Ordering", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/Ordering.png" },
  { name: "Clean App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/CleanApp.png" },
  { name: "NouNou POS", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouPos.png" },
  { name: "NouNou Operation", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouOperation.png" },
  { name: "NouNou Delivery", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouDelivery.png" },
  { name: "reprezentacija.ba", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/reprezentacija.ba.jpg" },
  { name: "Sport Centar App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/sportcentar.jpg" },
  { name: "Rutmap", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/rutmap.png" },
  { name: "Spazio Caffe", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/spazio.png" },
  { name: "FK Željezničar", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/zeljoapp.png" },
  { name: "Tap the Ball", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/taptheball.png" },
  { name: "Domaćica.com", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/domacica.png" },
  { name: "LuxLed d.o.o.", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/luxled.png", url: "https://www.luxled.ba/" },
  { name: "The Towels", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/thetowels.png", url: "https://www.the-towels.com/" },
  { name: "General-Logistic", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/generallogistic.png", url: "http://www.general-logistic.ba/" },
  { name: "Salona Yachts", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/salonayachts.png", url: "http://www.salonayachts.com/" },
  { name: "My Business Support", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/mybusinesssupport.png" },
  { name: "BPI", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/bpi.png", url: "http://www.bpi.ba/" },
  { name: "Sport Centar Web", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/scsport_web.png", url: "http://www.scsport.ba/" },
  { name: "Al Hayat", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/alhayat.png", url: "https://www.alhayat.ba/" },
  { name: "Avia Global LLC", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/aviaglobal.png", url: "https://www.aviagloballlc.net/" },
  { name: "Rai-See", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/rai-see.png" },
  { name: "Vibratech", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/vibratech.png" },
  { name: "Pineto", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/pineto.png", url: "http://pineto.ba" },
  { name: "Telefoni", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/telefoni.png", url: "http://www.telefoni.ba/" },
  { name: "Inter Club Fedeli", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/interclubfedeli.png" },
  { name: "Wutabout", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/wutabout.png" },
  { name: "Prevent", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/prevent.png", url: "http://www.prevent.ba/" },
  { name: "Adverco", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/adverco.png", url: "http://www.adverco.com.au/" },
  { name: "Paphos Realty", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/paphosrealty.png" },
  { name: "Meundo", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/meundo.png" },
  { name: "Nunciam", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/nunciam.png" },
  { name: "Fashion Banks", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/fashionbanks.png" },
  { name: "I Paid 2 Much 4 That", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/ipaid2much4that.png" },
  { name: "Coupon Mega", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/couponmega.png" },
];

const MARKETS = [
  { region: "USA", desc: "Enterprise software & SaaS", flag: "🇺🇸" },
  { region: "Europe", desc: "Web, mobile & custom platforms", flag: "🇪🇺" },
  { region: "Middle East", desc: "ERP, CRM & enterprise systems", flag: "🌍" },
];

const STATS = [
  { value: "200+", label: "Projects Delivered" },
  { value: "18", label: "Years of Experience" },
  { value: "80+", label: "Happy Clients" },
  { value: "3", label: "Continents" },
];

// ─── Scrolling marquee row ────────────────────────────────────────────────────

function TechMarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex gap-0 whitespace-nowrap w-max ${reverse ? "animate-[marquee-reverse_25s_linear_infinite]" : "animate-[marquee_25s_linear_infinite]"}`}
      >
        {doubled.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-5 text-sm font-semibold text-white/40 uppercase tracking-widest">
            <span className="w-1 h-1 rounded-full bg-primary/60" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Portfolio auto-scroll rows ───────────────────────────────────────────────

function PortfolioScrollRow({ projects, reverse = false }: { projects: typeof PROJECTS; reverse?: boolean }) {
  const doubled = [...projects, ...projects];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex gap-4 w-max ${reverse ? "animate-[portfolio-reverse_60s_linear_infinite]" : "animate-[portfolio_60s_linear_infinite]"}`}
      >
        {doubled.map((p, i) => (
          <div
            key={i}
            className="group relative rounded-2xl overflow-hidden shrink-0 w-72 h-48 bg-white/5 border border-white/10"
          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <p className="text-white font-semibold text-sm">{p.name}</p>
              <p className="text-white/60 text-xs">{p.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Index() {
  usePageSeo({
    title: "Devbase | Custom Software, CRM, ERP and Mobile Apps",
    description:
      "Devbase is a full-stack software agency from Visoko, Bosnia and Herzegovina. We build custom web, mobile, CRM, ERP, POS and delivery solutions for businesses in the USA, Europe and the Middle East.",
    path: "/",
  });

  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>("All");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const submitRequest = useMutation(api.project_requests.submit);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.94] as const);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const filtered = PROJECTS.filter((p) => portfolioFilter === "All" || p.filter === portfolioFilter);
  const row1 = PROJECTS.filter((_, i) => i % 2 === 0);
  const row2 = PROJECTS.filter((_, i) => i % 2 === 1);

  return (
    <div className="min-h-screen bg-[#07080d] text-white overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#07080d]/80 backdrop-blur-lg border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="flex items-baseline gap-0 select-none">
            <span className="text-2xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>//</span>
            <span className="text-2xl font-extrabold text-white" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>devbase</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button key={l.label} onClick={() => scrollTo(l.href)}
                className="text-sm font-medium text-white/50 hover:text-white transition cursor-pointer">
                {l.label}
              </button>
            ))}
          </div>
          <button onClick={() => scrollTo("#contact")}
            className="hidden md:flex items-center gap-1.5 bg-white text-[#07080d] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-white/90 transition cursor-pointer">
            Start a project <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="md:hidden p-2 cursor-pointer text-white/70" onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-[#07080d] border-t border-white/[0.06] px-6 py-4 space-y-3">
            {NAV_LINKS.map((l) => (
              <button key={l.label} onClick={() => scrollTo(l.href)}
                className="block w-full text-left text-sm font-medium text-white/50 hover:text-white transition cursor-pointer py-1">
                {l.label}
              </button>
            ))}
            <button onClick={() => scrollTo("#contact")}
              className="w-full mt-2 bg-white text-[#07080d] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-white/90 transition cursor-pointer">
              Start a project
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-12 pt-24">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative max-w-7xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 border border-white/10 bg-white/5 text-white/60 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Full-Stack Software Agency · Visoko, Bosnia · Since 2006
          </motion.div>

          {/* Giant headline */}
          <div className="overflow-hidden mb-3">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-[clamp(56px,10vw,130px)] font-extrabold leading-none tracking-[-0.04em] text-white"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              We build
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-3">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-[clamp(56px,10vw,130px)] font-extrabold leading-none tracking-[-0.04em]"
              style={{
                fontFamily: "Syne, sans-serif",
                WebkitTextStroke: "2px rgba(255,255,255,0.2)",
                color: "transparent",
                backgroundImage: "linear-gradient(135deg, #4f8ef7, #a855f7)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              software
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-12">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-[clamp(56px,10vw,130px)] font-extrabold leading-none tracking-[-0.04em] text-white"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              that works.
            </motion.h1>
          </div>

          {/* Bottom row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end gap-8 justify-between"
          >
            <p className="text-white/50 text-lg max-w-md leading-relaxed">
              From mobile apps to enterprise ERP — we deliver full-stack digital products
              for businesses across the USA, Europe, and the Middle East.
            </p>
            <div className="flex gap-4">
              <button onClick={() => scrollTo("#work")}
                className="border border-white/15 text-white/80 font-semibold px-7 py-3.5 rounded-lg hover:border-white/40 hover:text-white transition cursor-pointer text-sm">
                View Work
              </button>
              <button onClick={() => scrollTo("#contact")}
                className="bg-primary text-white font-semibold px-7 py-3.5 rounded-lg hover:opacity-90 transition cursor-pointer text-sm flex items-center gap-2">
                Let{"'"}s Talk <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats strip at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
          className="relative mt-20 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.07] border-t border-white/[0.07]"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-8 py-7 first:pl-0">
              <div className="text-4xl font-extrabold text-white mb-1" style={{ fontFamily: "Syne, sans-serif" }}>{s.value}</div>
              <div className="text-xs text-white/35 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Tech Stack ── */}
      <section id="tech" className="py-20 border-t border-white/[0.06] space-y-4">
        <TechMarqueeRow items={TECH_ROW1} />
        <TechMarqueeRow items={TECH_ROW2} reverse />
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-28 px-6 md:px-12 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
          >
            <div>
              <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Services</p>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                What we do
              </h2>
            </div>
            <p className="text-white/40 max-w-xs text-sm leading-relaxed">
              We specialize in building complex digital products — from the first line of code to production.
            </p>
          </motion.div>

          <div className="divide-y divide-white/[0.07]">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" }}
                className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-7 cursor-default"
              >
                <span className="text-xs font-bold text-white/20 tracking-widest shrink-0 group-hover:text-primary transition">{s.num}</span>
                <h3 className="text-xl md:text-2xl font-bold text-white/80 group-hover:text-white transition flex-1" style={{ fontFamily: "Syne, sans-serif" }}>
                  {s.title}
                </h3>
                <p className="text-white/35 text-sm leading-relaxed md:max-w-sm group-hover:text-white/55 transition">{s.desc}</p>
                <ArrowUpRight className="w-5 h-5 text-white/10 group-hover:text-primary transition shrink-0 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio Auto-Scroll ── */}
      <section id="work" className="py-28 border-t border-white/[0.06] overflow-hidden">
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Portfolio</p>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                Selected Work
              </h2>
            </div>
            {/* Filter tabs */}
            <div className="flex items-center gap-2">
              {(["All", "App", "Web"] as PortfolioFilter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setPortfolioFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition cursor-pointer ${
                    portfolioFilter === f
                      ? "bg-primary text-white"
                      : "border border-white/10 text-white/40 hover:border-white/30 hover:text-white/70"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* When "All" show the two auto-scroll rows */}
        {portfolioFilter === "All" ? (
          <div className="space-y-4">
            <PortfolioScrollRow projects={row1} />
            <PortfolioScrollRow projects={row2} reverse />
          </div>
        ) : (
          // When filtered show a static grid
          <div className="px-6 md:px-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
                  className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/[0.08] aspect-[4/3] cursor-default"
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-white font-semibold text-sm">{p.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-white/60 text-xs">{p.type}</p>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                          className="text-white/60 hover:text-white transition">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── Markets ── */}
      <section className="py-28 px-6 md:px-12 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-20"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Global Reach</p>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
              Where we work
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MARKETS.map((m, i) => (
              <motion.div
                key={m.region}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-10 hover:bg-white/[0.06] transition"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition" />
                <div className="text-5xl mb-6">{m.flag}</div>
                <h3 className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>{m.region}</h3>
                <p className="text-white/40 text-sm">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-28 px-6 md:px-12 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">About</p>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8" style={{ fontFamily: "Syne, sans-serif" }}>
                Built since<br />
                <span className="text-white/25">2006.</span>
              </h2>

              {/* Founder quote */}
              <blockquote className="border-l-2 border-primary pl-6 mb-8">
                <p className="text-white/60 text-lg leading-relaxed italic">
                  {"\""}We don{"'"}t just write code — we understand your business and build solutions that outlast trends.{"\""}
                </p>
                <footer className="mt-3 text-sm font-semibold text-white/40">— Inas Suljic, Founder</footer>
              </blockquote>

              <p className="text-white/45 leading-relaxed mb-8">
                Based in Visoko, Bosnia and Herzegovina, Devbase is a specialized software agency founded by
                Inas Suljic. With roots going back to 2006, we have delivered products across three continents —
                combining deep engineering expertise with a partnership-first approach.
              </p>

              {/* Timeline */}
              <div className="flex items-center gap-1">
                {[
                  { year: "2006", label: "Founded" },
                  { year: "2012", label: "Mobile" },
                  { year: "2017", label: "Enterprise" },
                  { year: "2024", label: "Global" },
                ].map((t, i, arr) => (
                  <div key={t.year} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      <div className="mt-2 text-center">
                        <p className="text-xs font-bold text-primary">{t.year}</p>
                        <p className="text-[10px] text-white/25">{t.label}</p>
                      </div>
                    </div>
                    {i < arr.length - 1 && <div className="h-px w-10 md:w-16 bg-white/10 mb-6 mx-1" />}
                  </div>
                ))}
              </div>

              <button onClick={() => scrollTo("#contact")}
                className="mt-10 flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition cursor-pointer">
                Start a Project <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1579389082978-de4aece6f446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
                alt="Team at work"
                className="w-full rounded-2xl object-cover aspect-[4/3] opacity-70"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              <div className="absolute bottom-6 left-6 bg-[#07080d]/90 border border-white/10 backdrop-blur rounded-xl px-5 py-4">
                <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif" }}>30+</div>
                <div className="text-xs text-white/40">Happy Clients</div>
              </div>
              <div className="absolute top-6 right-6 bg-primary rounded-xl px-4 py-3">
                <div className="text-xl font-extrabold text-white" style={{ fontFamily: "Syne, sans-serif" }}>18+</div>
                <div className="text-xs text-white/80">Years of craft</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-28 px-6 md:px-12 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          {/* Large CTA headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-20"
          >
            <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Contact</p>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none" style={{ fontFamily: "Syne, sans-serif" }}>
              Have a project<br />
              <span className="text-white/20">in mind?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-2 space-y-8"
            >
              {[
                { label: "Location", value: "Visoko, Bosnia and Herzegovina" },
                { label: "Phone", value: "+387 61 451 508", href: "tel:+38761451508" },
                { label: "Website", value: "devbase.ba", href: "https://devbase.ba" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-white/25 uppercase tracking-widest mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                      className="text-white/70 hover:text-white transition font-medium">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white/70 font-medium">{item.value}</p>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!form.name || !form.email || !form.message) {
                  toast.error("Please fill in all required fields.");
                  return;
                }
                setSubmitting(true);
                try {
                  await submitRequest(form);
                  toast.success("Message sent! We'll get back to you soon.");
                  setForm({ name: "", email: "", subject: "", message: "" });
                } catch (err) {
                  if (err instanceof ConvexError) {
                    const data = err.data as { message: string };
                    toast.error(data.message);
                  } else {
                    toast.error("Something went wrong. Please try again.");
                  }
                } finally {
                  setSubmitting(false);
                }
              }}
              className="lg:col-span-3 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your name *"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                  className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary/50 transition"
                />
                <input
                  type="email"
                  placeholder="Email address *"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                  className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary/50 transition"
                />
              </div>
              <input
                type="text"
                placeholder="What are you building?"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary/50 transition"
              />
              <textarea
                rows={5}
                placeholder="Tell us about your project... *"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                required
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary/50 transition resize-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition cursor-pointer text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.06] px-6 md:px-12 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#" className="flex items-baseline gap-0 select-none">
            <span className="text-lg font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>//</span>
            <span className="text-lg font-extrabold text-white" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.04em" }}>devbase</span>
          </a>
          <p className="text-xs text-white/25">&copy; {new Date().getFullYear()} Agencija Devbase. All rights reserved.</p>
          <a href="https://devbase.ba" target="_blank" rel="noopener noreferrer"
            className="text-xs text-white/25 hover:text-white/60 transition flex items-center gap-1">
            devbase.ba <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
