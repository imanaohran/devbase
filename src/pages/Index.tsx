import { motion, useScroll, useTransform } from "motion/react";
import {
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  TrendingUp,
  Zap,
  ChevronRight,
  Database,
  Settings,
  ArrowUpRight,
  Menu,
  X,
  ShoppingCart,
  FileText,
  Truck,
  Building2,
  Monitor,
} from "lucide-react";
import { useState, useRef } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Tech", href: "#tech" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const TECH_STACK = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  { name: "PHP", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "React Native", category: "Mobile" },
  { name: "Android", category: "Mobile" },
  { name: "iOS / Swift", category: "Mobile" },
  { name: "REST APIs", category: "Backend" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "DevOps" },
  { name: "Firebase", category: "Backend" },
];

const MARQUEE_ITEMS = [...TECH_STACK, ...TECH_STACK];

const PRODUCT_CATEGORIES = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "CRM & ERP Systems",
    desc: "Custom enterprise resource planning and customer relationship management platforms built to scale.",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    accent: "blue",
    span: "md:col-span-2",
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "POS Solutions",
    desc: "Restaurant, retail, and service industry point-of-sale with real-time reporting.",
    color: "bg-violet-50 text-violet-600 border-violet-100",
    accent: "violet",
    span: "",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Delivery Apps",
    desc: "Driver tracking, dispatch, route optimization, and customer-facing ordering apps.",
    color: "bg-amber-50 text-amber-600 border-amber-100",
    accent: "amber",
    span: "",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Invoicing Systems",
    desc: "Automated billing, invoice generation, payment tracking, and financial reporting tools.",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    accent: "emerald",
    span: "",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Apps",
    desc: "iOS, Android, and cross-platform apps used by thousands of end users daily.",
    color: "bg-rose-50 text-rose-600 border-rose-100",
    accent: "rose",
    span: "",
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "Web Platforms",
    desc: "Full-stack web applications and marketing sites across every industry vertical.",
    color: "bg-sky-50 text-sky-600 border-sky-100",
    accent: "sky",
    span: "",
  },
];

type PortfolioFilter = "All" | "App" | "Web";

const PROJECTS: { name: string; type: string; filter: PortfolioFilter; img: string; url?: string }[] = [
  { name: "Lads Burger", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/LadsBurger.png" },
  { name: "Carpet Service App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/Nodi.png" },
  { name: "Ordering", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/Ordering.png" },
  { name: "Clean App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/CleanApp.png" },
  { name: "NouNou POS", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouPos.png" },
  { name: "NouNou Operation", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouOperation.png" },
  { name: "NouNou Delivery", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/NouNouDelivery.png" },
  { name: "reprezentacija.ba", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/reprezentacija.ba.jpg", url: "https://play.google.com/store/apps/details?id=com.reprezentacijaba/" },
  { name: "Sport Centar App", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/sportcentar.jpg", url: "https://play.google.com/store/apps/details?id=ba.scsport" },
  { name: "Rutmap", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/rutmap.png" },
  { name: "Spazio Caffe", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/spazio.png" },
  { name: "FK Željezničar", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/zeljoapp.png", url: "https://play.google.com/store/apps/details?id=ba.fkzeljeznicar" },
  { name: "Tap the Ball", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/taptheball.png" },
  { name: "Domaćica.com", type: "Mobile App", filter: "App", img: "https://devbase.ba/images/portfolio/domacica.png" },
  { name: "LuxLed d.o.o.", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/luxled.png", url: "https://www.luxled.ba/" },
  { name: "The Towels", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/thetowels.png", url: "https://www.the-towels.com/" },
  { name: "General-Logistic", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/generallogistic.png", url: "http://www.general-logistic.ba/" },
  { name: "Salona Yachts", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/salonayachts.png", url: "http://www.salonayachts.com/" },
  { name: "My Business Support", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/mybusinesssupport.png", url: "http://www.mybusiness-support.com/" },
  { name: "BPI", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/bpi.png", url: "http://www.bpi.ba/" },
  { name: "Sport Centar Web", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/scsport_web.png", url: "http://www.scsport.ba/" },
  { name: "Al Hayat", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/alhayat.png", url: "https://www.alhayat.ba/" },
  { name: "Avia Global LLC", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/aviaglobal.png", url: "https://www.aviagloballlc.net/" },
  { name: "Rai-See", type: "Website", filter: "Web", img: "https://devbase.ba/images/portfolio/rai-see.png", url: "http://www.rai-see.org/" },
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
  { region: "USA", desc: "Enterprise software & SaaS products", flag: "🇺🇸" },
  { region: "Europe", desc: "Web, mobile, POS & custom platforms", flag: "🇪🇺" },
  { region: "Middle East", desc: "ERP, CRM & enterprise deployments", flag: "🌍" },
];

const STATS = [
  { value: "50+", label: "Projects" },
  { value: "18", label: "Years Active" },
  { value: "30+", label: "Happy Clients" },
  { value: "3", label: "Continents" },
];

// ─── Components ──────────────────────────────────────────────────────────────

function MarqueeTicker() {
  return (
    <div className="relative overflow-hidden py-6 border-y border-border bg-card">
      <div className="flex gap-0 animate-[marquee_30s_linear_infinite] whitespace-nowrap w-max">
        {MARQUEE_ITEMS.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 mx-6 text-sm font-semibold"
          >
            <span className={`inline-block w-2 h-2 rounded-full ${
              t.category === "Frontend" ? "bg-blue-500" :
              t.category === "Backend" ? "bg-violet-500" :
              t.category === "Mobile" ? "bg-rose-500" :
              t.category === "Database" ? "bg-emerald-500" :
              "bg-amber-500"
            }`} />
            <span className="text-foreground">{t.name}</span>
            <span className="text-muted-foreground/50 text-xs">{t.category}</span>
          </span>
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-card to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-card to-transparent pointer-events-none" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Index() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>("All");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Wordmark */}
          <a href="#" className="flex items-center gap-0 select-none">
            <span
              className="text-2xl font-extrabold tracking-tight text-foreground"
              style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.03em" }}
            >
              Dev
            </span>
            <span
              className="text-2xl font-extrabold tracking-tight text-primary"
              style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.03em" }}
            >
              base
            </span>
            <span className="ml-1.5 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase border border-border rounded px-1 py-0.5 self-center">
              est. 2006
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => scrollTo("#contact")}
            className="hidden md:flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition cursor-pointer"
          >
            Get in touch <ChevronRight className="w-4 h-4" />
          </button>
          <button
            className="md:hidden p-2 cursor-pointer text-foreground"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="block w-full text-left text-sm font-medium text-muted-foreground hover:text-foreground transition cursor-pointer py-1"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="w-full mt-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden"
      >
        {/* Parallax background image */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-[0.07]"
          />
        </motion.div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />

        {/* Decorative blobs */}
        <div className="absolute top-32 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-60 h-60 bg-violet-400/10 rounded-full blur-[80px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 border border-primary/20 bg-primary/8 text-primary text-xs font-semibold px-3.5 py-1.5 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Full-Stack Software Agency · Since 2006
          </motion.div>

          <h1
            className="text-5xl md:text-7xl lg:text-[90px] font-extrabold leading-[0.95] tracking-[-0.03em] mb-7 text-balance"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            We build software
            <br />
            <span className="text-primary">that works.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            From mobile apps to enterprise ERP — Devbase delivers full-stack solutions
            for businesses across the USA, Europe, and the Middle East.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <button
              onClick={() => scrollTo("#work")}
              className="bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-lg hover:opacity-90 transition cursor-pointer"
            >
              See Our Work
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="border border-border bg-card text-foreground font-semibold px-8 py-3.5 rounded-lg hover:border-primary/40 transition cursor-pointer"
            >
              Start a Project
            </button>
          </motion.div>

          {/* Stats inline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border shadow-sm"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-background text-center px-6 py-7">
                <div
                  className="text-3xl font-extrabold text-primary mb-0.5"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Tech Marquee ── */}
      <MarqueeTicker />

      {/* ── Tech Stack Detail ── */}
      <section id="tech" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Stack</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Technologies we master
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                label: "Frontend",
                color: "blue",
                items: ["React", "Next.js", "Vue.js", "TypeScript"],
                img: "https://images.unsplash.com/photo-1633791583517-c828e6f851a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500&q=80",
              },
              {
                label: "Backend",
                color: "violet",
                items: ["Node.js", "Laravel", "PHP", "REST APIs"],
                img: "https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500&q=80",
              },
              {
                label: "Mobile",
                color: "rose",
                items: ["React Native", "Android", "iOS / Swift"],
                img: "https://images.unsplash.com/photo-1762341119237-98df67c9c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500&q=80",
              },
              {
                label: "Data & Cloud",
                color: "emerald",
                items: ["PostgreSQL", "MySQL", "Firebase", "AWS"],
                img: "https://images.unsplash.com/photo-1641549935096-ed2f6c03207d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500&q=80",
              },
            ].map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/90" />
                  <span
                    className={`absolute top-3 left-3 text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                      cat.color === "blue" ? "bg-blue-100 text-blue-700" :
                      cat.color === "violet" ? "bg-violet-100 text-violet-700" :
                      cat.color === "rose" ? "bg-rose-100 text-rose-700" :
                      "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {cat.label}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium bg-secondary text-secondary-foreground border border-border px-2.5 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Build — Bento Grid ── */}
      <section className="py-24 px-6 md:px-12 bg-secondary/40">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">What We Build</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Products {"&"} Platforms
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" }}
                className={`group relative bg-background border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 ${cat.span}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${cat.color}`}
                >
                  {cat.icon}
                </div>
                <h3
                  className="text-lg font-extrabold mb-2"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {cat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section id="work" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Selected Work
            </h2>
          </motion.div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 mb-10">
            {(["All", "App", "Web"] as PortfolioFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setPortfolioFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                  portfolioFilter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                {f === "All" ? `All (${PROJECTS.length})` : f === "App" ? `Apps (${PROJECTS.filter((p) => p.filter === "App").length})` : `Web (${PROJECTS.filter((p) => p.filter === "Web").length})`}
              </button>
            ))}
          </div>

          {/* Portfolio image grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PROJECTS.filter((p) => portfolioFilter === "All" || p.filter === portfolioFilter).map((p, i) => (
              <motion.div
                key={p.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: i * 0.03, ease: "easeOut" }}
                className="group relative rounded-xl overflow-hidden border border-border bg-card aspect-[4/3] cursor-default"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=60";
                  }}
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white font-semibold text-sm leading-tight">{p.name}</p>
                  <p className="text-white/70 text-xs mt-0.5">{p.type}</p>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 inline-flex items-center gap-1 text-xs text-white/80 hover:text-white transition"
                    >
                      View <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {/* Category badge */}
                <span className="absolute top-2 right-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/50 text-white backdrop-blur-sm">
                  {p.filter}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Markets ── */}
      <section className="py-24 px-6 md:px-12 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-14"
          >
            <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-3">Global Reach</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold text-white"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Where we work
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MARKETS.map((m, i) => (
              <motion.div
                key={m.region}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="border border-white/15 rounded-2xl p-8 bg-white/5 hover:bg-white/10 transition"
              >
                <div className="text-5xl mb-4">{m.flag}</div>
                <h3
                  className="text-2xl font-extrabold text-white mb-2"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {m.region}
                </h3>
                <p className="text-white/65 text-sm">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Founder ── */}
      <section id="about" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-2"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Built since 2006
            </h2>
            <p className="text-muted-foreground text-sm mb-6">Founded by <span className="font-semibold text-foreground">Inas Suljic</span></p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Devbase was founded by Inas Suljic with over two decades of software engineering experience.
              Since 2006, we have grown from a boutique consultancy into a specialized team
              delivering complex software products to clients across three continents.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Based in Visoko, Bosnia and Herzegovina, we combine deep technical expertise
              with a hands-on, partnership-driven approach — delivering real outcomes,
              not just code.
            </p>

            {/* Timeline dots */}
            <div className="flex items-start gap-0">
              {[
                { year: "2006", label: "Founded" },
                { year: "2012", label: "Mobile" },
                { year: "2017", label: "Enterprise" },
                { year: "2024", label: "Global" },
              ].map((t, i, arr) => (
                <div key={t.year} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div className="mt-2 text-center">
                      <p className="text-xs font-bold text-primary" style={{ fontFamily: "Syne, sans-serif" }}>{t.year}</p>
                      <p className="text-[10px] text-muted-foreground">{t.label}</p>
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="h-px w-12 md:w-20 bg-border mb-5 mx-1" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10">
              <button
                onClick={() => scrollTo("#contact")}
                className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition cursor-pointer"
              >
                Start a Project <ChevronRight className="w-4 h-4" />
              </button>
            </div>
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
              alt="Our team"
              className="w-full rounded-2xl object-cover aspect-[4/3] shadow-lg"
            />
            {/* Floating badges */}
            <div className="absolute bottom-6 left-6 bg-white border border-border rounded-xl px-5 py-4 shadow-lg">
              <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif" }}>30+</div>
              <div className="text-xs text-muted-foreground">Happy Clients</div>
            </div>
            <div className="absolute top-6 right-6 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg">
              <div className="text-xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>18+</div>
              <div className="text-xs opacity-80">Years of craft</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 px-6 md:px-12 bg-secondary/40">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Services</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              How we help
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: <Code2 className="w-5 h-5" />, title: "Software Consulting", desc: "Subject-matter experts who assess your problem and design optimal solutions." },
              { icon: <Layers className="w-5 h-5" />, title: "End-to-End Development", desc: "Architecture, development, testing, and deployment — all under one roof." },
              { icon: <Settings className="w-5 h-5" />, title: "Legacy Modernization", desc: "Re-code or re-architect outdated systems for speed, efficiency, and scale." },
              { icon: <Smartphone className="w-5 h-5" />, title: "Enterprise Mobility", desc: "Large-scale mobile device management and enterprise mobile applications." },
              { icon: <TrendingUp className="w-5 h-5" />, title: "Digital Transformation", desc: "A reliable partner for reshaping your processes with the right digital tools." },
              { icon: <Database className="w-5 h-5" />, title: "Data Management", desc: "Predictive analytics, Big Data strategy, and intelligent automation." },
              { icon: <Globe className="w-5 h-5" />, title: "Software Integration", desc: "Microservices, API design, and seamless data integration across platforms." },
              { icon: <Zap className="w-5 h-5" />, title: "POS Solutions", desc: "All-in-one restaurant, retail, and service POS with delivery and reporting." },
              { icon: <Cpu className="w-5 h-5" />, title: "Custom Enterprise Software", desc: "Scalable CRM, ERP, and industry-specific platforms built to your specs." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="group bg-background border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-md transition-all duration-300 cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  {s.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1.5">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">{"Let's"} Talk</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Contact Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-6"
            >
              <p className="text-muted-foreground text-lg leading-relaxed">
                Have a project in mind? Reach out and {"we'll"} get back to you quickly.
              </p>
              <div className="space-y-3">
                {[
                  { icon: <MapPin className="w-4 h-4 text-primary" />, label: "Address", value: "Visoko, Bosnia and Herzegovina" },
                  { icon: <Phone className="w-4 h-4 text-primary" />, label: "Phone", value: "+387 61 451 508", href: "tel:+38761451508" },
                  { icon: <Mail className="w-4 h-4 text-primary" />, label: "Website", value: "devbase.ba", href: "https://devbase.ba" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <img
                src="https://images.unsplash.com/photo-1758691737060-3814f16d5aba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                alt="Team"
                className="w-full h-52 object-cover rounded-2xl"
              />
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4 bg-card border border-border rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input type="text" placeholder="John Smith" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" placeholder="example@gmail.com" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input type="text" placeholder="Project inquiry" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea rows={5} placeholder="Tell us about your project..." className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition resize-none" />
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition cursor-pointer">
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border px-6 md:px-12 py-8 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-0 select-none">
            <span className="text-xl font-extrabold text-foreground" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.03em" }}>Dev</span>
            <span className="text-xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.03em" }}>base</span>
          </a>
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Agencija Devbase. All rights reserved.
          </p>
          <a href="https://devbase.ba" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1">
            devbase.ba <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
