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
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Software Consulting",
    desc: "Our subject-matter experts assess your problem and design optimal software solutions tailored to your business.",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: "End-to-End Development",
    desc: "Full software development cycle support — from architecture to deployment, with a team of diverse experts.",
  },
  {
    icon: <Settings className="w-5 h-5" />,
    title: "Legacy Modernization",
    desc: "Re-code or re-architect outdated solutions to gain agility, efficiency, and modern maintainability.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Enterprise Mobility",
    desc: "End-to-end mobile solutions for enterprises, supporting large-scale device management and user operations.",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Digital Transformation",
    desc: "Your reliable digital transformation partner — leveraging technology to reshape business processes.",
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "Data Management",
    desc: "Strategic data management, predictive analytics, and intelligent automation using Big Data and AI.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Software Integration",
    desc: "Robust microservices, reliable APIs, and seamless data integration to strengthen your software infrastructure.",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "POS Solutions",
    desc: "All-in-one POS platform: restaurant, delivery, ordering, customer apps, reporting and much more.",
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "Custom Enterprise Software",
    desc: "Scalable, industry-specific software solutions designed to support and grow your enterprise infrastructure.",
  },
];

const PROJECTS = [
  { name: "Lads Burger", type: "Mobile App" },
  { name: "Carpet Service App", type: "Mobile App" },
  { name: "NouNou POS", type: "Mobile App" },
  { name: "FK Željezničar", type: "Mobile App" },
  { name: "Salona Yachts", type: "Website" },
  { name: "Vibratech", type: "Website" },
  { name: "General-Logistic", type: "Website" },
  { name: "LuxLed d.o.o.", type: "Website" },
  { name: "Paphos Realty", type: "Website" },
  { name: "Sport Centar", type: "Website + App" },
  { name: "reprezentacija.ba", type: "Mobile App" },
  { name: "Rutmap", type: "Mobile App" },
];

const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Years Experience" },
  { value: "30+", label: "Happy Clients" },
  { value: "5", label: "Countries Served" },
];

export default function Index() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <img
            src="https://devbase.ba/img/logo.png"
            alt="Devbase"
            className="h-9 w-auto object-contain"
          />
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
        {/* Mobile menu */}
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

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden bg-background">
        {/* Subtle background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 border border-primary/25 bg-primary/8 text-primary text-xs font-semibold px-3.5 py-1.5 rounded-full mb-7"
          >
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            Software Agency · Visoko, Bosnia and Herzegovina
          </motion.div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6 text-balance text-foreground"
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
              className="border border-border bg-card text-foreground font-semibold px-8 py-3.5 rounded-lg hover:border-primary/40 transition cursor-pointer"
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
          className="relative mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border w-full max-w-3xl rounded-2xl overflow-hidden border border-border shadow-sm"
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

      {/* Hero image strip */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="md:col-span-2"
          >
            <img
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&q=80"
              alt="Team collaboration"
              className="w-full h-64 md:h-80 object-cover rounded-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1762341119237-98df67c9c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80"
              alt="Mobile app"
              className="w-full h-64 md:h-80 object-cover rounded-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-14"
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
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-md transition-all duration-300 cursor-default"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  {s.icon}
                </div>
                <h3 className="font-semibold text-base mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work / Projects */}
      <section id="work" className="py-24 px-6 md:px-12 bg-secondary/50">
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

          {/* Work image showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1758691737124-05c5bffe46f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                alt="Team at work"
                className="w-full h-60 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white font-semibold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>Mobile Apps</p>
                  <p className="text-white/80 text-sm">iOS & Android solutions</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1758691737212-3eebbc8f84ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                alt="Web development"
                className="w-full h-60 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white font-semibold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>Web Projects</p>
                  <p className="text-white/80 text-sm">Enterprise & commercial websites</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROJECTS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
                className="group flex items-center justify-between bg-background border border-border rounded-xl px-5 py-4 hover:border-primary/40 hover:shadow-sm transition cursor-default"
              >
                <div>
                  <div className="font-medium text-sm">{p.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{p.type}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
              src="https://images.unsplash.com/photo-1579389082978-de4aece6f446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80"
              alt="Our team"
              className="w-full rounded-2xl object-cover aspect-[4/3] shadow-lg"
            />
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur border border-border rounded-xl px-5 py-4 shadow-lg">
              <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "Syne, sans-serif" }}>10+</div>
              <div className="text-xs text-muted-foreground">Years of Experience</div>
            </div>
            <div className="absolute top-6 right-6 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg">
              <div className="text-xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>50+</div>
              <div className="text-xs opacity-80">Projects Done</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 md:px-12 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2
              className="text-4xl md:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Ready to build something great?
            </h2>
            <p className="text-white/75 text-lg mb-8">
              {"Let's"} talk about your project. We{"'d"} love to help.
            </p>
            <button
              onClick={() => scrollTo("#contact")}
              className="bg-white text-primary font-bold px-10 py-4 rounded-lg text-base hover:bg-white/90 transition cursor-pointer"
            >
              Get in Touch
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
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
                Have a project in mind? Reach out and {"we'll"} get back to you as soon as possible.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Address</div>
                    <div className="text-sm text-muted-foreground">Visoko, Bosnia and Herzegovina</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Phone</div>
                    <a href="tel:+38761451508" className="text-sm text-muted-foreground hover:text-primary transition">
                      +387 61 451 508
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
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

              {/* Office image */}
              <img
                src="https://images.unsplash.com/photo-1773777843445-2a1621b1201d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80"
                alt="Modern office"
                className="w-full h-52 object-cover rounded-2xl"
              />
            </motion.div>

            {/* Contact form */}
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
                  <input
                    type="text"
                    placeholder="John Smith"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="Project inquiry"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition resize-none"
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
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 md:px-12 py-8 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <img
            src="https://devbase.ba/img/logo.png"
            alt="Devbase"
            className="h-8 w-auto object-contain"
          />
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
