import { motion } from "motion/react";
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
} from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Software Consulting",
    desc: "Our subject-matter experts assess your problem and design optimal software solutions tailored to your business.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "End-to-End Development",
    desc: "Full software development cycle support — from architecture to deployment, with a team of diverse experts.",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Legacy Modernization",
    desc: "Re-code or re-architect outdated solutions to gain agility, efficiency, and modern maintainability.",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Enterprise Mobility",
    desc: "End-to-end mobile solutions for enterprises, supporting large-scale device management and user operations.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Digital Transformation",
    desc: "Your reliable digital transformation partner — leveraging technology to reshape business processes.",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Data Management",
    desc: "Strategic data management, predictive analytics, and intelligent automation using Big Data and AI.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Software Integration",
    desc: "Robust microservices, reliable APIs, and seamless data integration to strengthen your software infrastructure.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "POS Solutions",
    desc: "All-in-one POS platform: restaurant, delivery, ordering, customer apps, reporting and much more.",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Custom Enterprise Software",
    desc: "Scalable, industry-specific software solutions designed to support and grow your enterprise infrastructure.",
  },
];

const PROJECTS = [
  { name: "Lads Burger", type: "Mobile App", category: "App" },
  { name: "Carpet Service App", type: "Mobile App", category: "App" },
  { name: "NouNou POS", type: "Mobile App", category: "App" },
  { name: "FK Željezničar", type: "Mobile App", category: "App" },
  { name: "Salona Yachts", type: "Website", category: "Web" },
  { name: "Vibratech", type: "Website", category: "Web" },
  { name: "General-Logistic", type: "Website", category: "Web" },
  { name: "LuxLed d.o.o.", type: "Website", category: "Web" },
  { name: "Paphos Realty", type: "Website", category: "Web" },
  { name: "Sport Centar", type: "Website + App", category: "Web" },
  { name: "representacija.ba", type: "Mobile App", category: "App" },
  { name: "Rutmap", type: "Mobile App", category: "App" },
];

const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Years Experience" },
  { value: "30+", label: "Happy Clients" },
  { value: "5", label: "Countries Served" },
];

export default function Index() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-background/80 backdrop-blur-md border-b border-border">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
          <span className="text-primary">Dev</span>base
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => scrollTo("#contact")}
          className="hidden md:flex items-center gap-1 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition cursor-pointer"
        >
          Get in touch <ChevronRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
        </div>
        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 border border-primary/30 bg-primary/10 text-primary text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Software Agency · Visoko, Bosnia and Herzegovina
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tight mb-6 text-balance"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            We build solutions
            <br />
            <span className="text-primary">for your business</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Devbase employs best practices and development methodologies to build
            effective enterprise software — structured, systematic, and scalable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => scrollTo("#services")}
              className="bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-lg hover:opacity-90 transition cursor-pointer"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollTo("#work")}
              className="border border-border text-foreground font-semibold px-8 py-3.5 rounded-lg hover:bg-secondary transition cursor-pointer"
            >
              View Work
            </button>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          className="relative mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-border w-full max-w-3xl rounded-2xl overflow-hidden border border-border"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-card text-center px-6 py-8">
              <div
                className="text-3xl md:text-4xl font-extrabold text-primary mb-1"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">What we do</p>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Our Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" }}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-default"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/25 transition">
                {s.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Work / Projects */}
      <section id="work" className="py-28 px-6 md:px-12 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-16"
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Selected Work
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="group flex items-center justify-between bg-background border border-border rounded-xl px-5 py-4 hover:border-primary/40 transition cursor-default"
              >
                <div>
                  <div className="font-medium text-sm">{p.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{p.type}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">About Us</p>
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-6"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Agencija Devbase
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Based in Visoko, Bosnia and Herzegovina, Devbase is a software agency focused on
              delivering high-quality digital products and enterprise solutions. We bring together
              a team of skilled engineers, designers, and consultants committed to solving
              real business challenges.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether you need mobile applications, full-scale enterprise software, legacy modernization,
              or digital transformation consulting — we have the expertise to deliver results that matter.
            </p>
            <button
              onClick={() => scrollTo("#contact")}
              className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition cursor-pointer"
            >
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
              src="https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
              alt="Development workspace"
              className="w-full rounded-2xl object-cover aspect-[4/3]"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-background/60 via-transparent to-primary/10" />
            <div className="absolute bottom-6 left-6 bg-card/90 backdrop-blur border border-border rounded-xl px-5 py-4">
              <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif" }}>10+</div>
              <div className="text-xs text-muted-foreground">Years of Experience</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 md:px-12 bg-primary/10 border-y border-primary/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Ready to build something great?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Let{"'"}s talk about your project. We{"'"}d love to help.
            </p>
            <button
              onClick={() => scrollTo("#contact")}
              className="bg-primary text-primary-foreground font-semibold px-10 py-4 rounded-lg text-lg hover:opacity-90 transition cursor-pointer"
            >
              Get in Touch
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Let{"'"}s Talk</p>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Contact Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              Have a project in mind? Reach out to us and we{"'"}ll get back to you as soon as possible.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm font-medium">Address</div>
                  <div className="text-sm text-muted-foreground">Visoko, Bosnia and Herzegovina</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm font-medium">Phone</div>
                  <a href="tel:+38761451508" className="text-sm text-muted-foreground hover:text-primary transition">
                    +387 61 451 508
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm font-medium">Website</div>
                  <a
                    href="https://devbase.ba"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition"
                  >
                    devbase.ba
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onSubmit={(e) => e.preventDefault()}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <input
                type="text"
                placeholder="Project inquiry"
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                rows={5}
                placeholder="Tell us about your project..."
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition cursor-pointer"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 md:px-12 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>
            <span className="text-primary">Dev</span>base
          </span>
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Agencija Devbase. All rights reserved.
          </p>
          <a
            href="https://devbase.ba"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1"
          >
            devbase.ba <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
