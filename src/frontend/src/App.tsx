import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  BarChart3,
  ChevronRight,
  Cpu,
  Facebook,
  Instagram,
  Lightbulb,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  TrendingUp,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitContactForm } from "./hooks/useQueries";

// ─── Data ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Consulting",
    description:
      "Strategic advisory services to help your organization identify opportunities, overcome challenges, and achieve sustainable growth.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Digital Strategy",
    description:
      "Craft a comprehensive digital roadmap that aligns technology investments with your business goals and market positioning.",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Technology Integration",
    description:
      "Seamlessly connect your existing systems and adopt emerging technologies to streamline operations and reduce costs.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Business Analytics",
    description:
      "Transform raw data into actionable insights with advanced analytics platforms and custom reporting dashboards.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Apex Solutions transformed our operations completely. Their team brought a level of expertise and commitment that exceeded every expectation. We saw a 40% productivity increase in just six months.",
    name: "Sarah Mitchell",
    title: "CEO, Horizon Industries",
    initials: "SM",
  },
  {
    quote:
      "The digital strategy they crafted for us was nothing short of brilliant. Our online revenue doubled within a year, and the team was with us every step of the way.",
    name: "James Okonkwo",
    title: "COO, NexGen Finance",
    initials: "JO",
  },
  {
    quote:
      "From technology integration to analytics, Apex Solutions delivered on every promise. Their consultants genuinely understand our industry and business model.",
    name: "Elena Vasquez",
    title: "VP Operations, StrataCorp",
    initials: "EV",
  },
];

const CLIENT_LOGOS = [
  "Horizon Industries",
  "NexGen Finance",
  "StrataCorp",
  "Pinnacle Group",
  "Vantage Systems",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ─── Components ──────────────────────────────────────────────────────────────

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-xs">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-foreground"
          data-ocid="nav.link"
        >
          <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold">
            A
          </span>
          Apex Solutions
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => scrollTo(link.href.slice(1))}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <Button
          onClick={() => scrollTo("contact")}
          variant="outline"
          size="sm"
          className="hidden md:inline-flex border-primary text-primary hover:bg-primary hover:text-white transition-colors"
          data-ocid="nav.primary_button"
        >
          Request Quote
        </Button>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMenuOpen((v) => !v)}
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white px-6 pb-4"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => {
                  scrollTo(link.href.slice(1));
                  setMenuOpen(false);
                }}
                className="block w-full text-left py-3 text-sm font-medium text-muted-foreground hover:text-primary"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => {
                scrollTo("contact");
                setMenuOpen(false);
              }}
              size="sm"
              className="mt-2 w-full bg-primary text-white"
              data-ocid="nav.primary_button"
            >
              Request Quote
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="bg-white min-h-[90vh] flex items-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-accent px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Trusted by 200+ Companies
          </span>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
            Grow Your Business{" "}
            <span className="text-primary">With Confidence</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
            Apex Solutions delivers world-class consulting, digital strategy,
            and technology integration to help ambitious companies scale faster
            and smarter.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => scrollTo("services")}
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 font-semibold px-6"
              data-ocid="hero.primary_button"
            >
              Explore Our Services
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              onClick={() => scrollTo("about")}
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:border-primary hover:text-primary font-semibold px-6"
              data-ocid="hero.secondary_button"
            >
              Learn More
            </Button>
          </div>
          {/* Stats */}
          <div className="mt-12 flex gap-10 border-t border-border pt-8">
            {[
              { value: "200+", label: "Clients Served" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "15+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden shadow-card-hover h-[420px] lg:h-[520px]"
        >
          <img
            src="/assets/generated/hero-business-team.dim_800x600.jpg"
            alt="Business team collaborating"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
          {/* Floating card */}
          <div className="absolute bottom-6 left-6 bg-white rounded-xl p-4 shadow-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">
                +40% Growth
              </div>
              <div className="text-xs text-muted-foreground">
                Average client result
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-background py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-4xl font-extrabold text-foreground mt-2">
            Our Services
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            End-to-end solutions tailored to accelerate your growth and sharpen
            your competitive edge.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                className="h-full bg-card border border-border shadow-card hover:shadow-card-hover transition-shadow"
                data-ocid={`services.item.${i + 1}`}
              >
                <CardContent className="p-6 flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary mb-5">
                    {service.icon}
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    className="mt-4 text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Read More <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden h-80 lg:h-[420px] shadow-card-hover"
        >
          <img
            src="/assets/generated/about-office.dim_600x400.jpg"
            alt="Our modern office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-4xl font-extrabold text-foreground mt-2 mb-5 leading-tight">
            Partnering for Long-Term Success
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Founded in 2009, Apex Solutions has grown from a boutique
            consultancy into a full-service business transformation firm with
            offices across North America, Europe, and Asia-Pacific.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Our multidisciplinary team of 350+ experts combines deep industry
            knowledge with cutting-edge technological expertise. We believe in
            transparent partnerships, measurable outcomes, and sustainable
            growth strategies.
          </p>
          <div className="flex gap-8 mb-8">
            {[
              { value: "350+", label: "Experts" },
              { value: "18", label: "Countries" },
              { value: "$2B+", label: "Client Revenue" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <Button
            onClick={() => scrollTo("contact")}
            className="bg-primary text-white hover:bg-primary/90 font-semibold"
            data-ocid="about.primary_button"
          >
            Meet the Team
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-background py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            Client Success
          </span>
          <h2 className="text-4xl font-extrabold text-foreground mt-2">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Client logos */}
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-14">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo}
              className="text-sm font-bold text-muted-foreground/60 tracking-wide uppercase"
            >
              {logo}
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="bg-card rounded-2xl shadow-card p-8 md:p-12 relative text-center"
            data-ocid="testimonials.card"
          >
            <Quote className="w-10 h-10 text-primary/20 mx-auto mb-6" />
            <blockquote className="text-lg md:text-xl text-foreground font-medium leading-relaxed mb-8">
              &ldquo;{TESTIMONIALS[active].quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-sm">
                {TESTIMONIALS[active].initials}
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">
                  {TESTIMONIALS[active].name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {TESTIMONIALS[active].title}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Chevrons */}
        <div className="flex justify-center gap-3 mt-8">
          {TESTIMONIALS.map((t, i) => (
            <button
              type="button"
              key={t.name}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === active ? "bg-primary" : "bg-border"
              }`}
              data-ocid="testimonials.toggle"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const submitMutation = useSubmitContactForm();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync(form);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent! We'll get back to you shortly.");
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            Contact Us
          </span>
          <h2 className="text-4xl font-extrabold text-foreground mt-2">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Ready to transform your business? Our team is here to answer any
            questions and start the conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-foreground mb-6">
              Contact Information
            </h3>
            <div className="space-y-5">
              {[
                {
                  icon: <Mail className="w-5 h-5" />,
                  label: "Email",
                  value: "hello@apexsolutions.com",
                },
                {
                  icon: <Phone className="w-5 h-5" />,
                  label: "Phone",
                  value: "+1 (800) 273-9742",
                },
                {
                  icon: <MapPin className="w-5 h-5" />,
                  label: "Location",
                  value: "350 5th Avenue, New York, NY 10118",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-foreground mt-0.5">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-xl bg-background border border-border">
              <h4 className="font-bold text-foreground mb-2">Office Hours</h4>
              <p className="text-sm text-muted-foreground">
                Monday – Friday: 9:00 AM – 6:00 PM (EST)
              </p>
              <p className="text-sm text-muted-foreground">
                Saturday: 10:00 AM – 2:00 PM
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card
              className="border border-border shadow-card"
              data-ocid="contact.card"
            >
              <CardContent className="p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                      data-ocid="contact.success_state"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                        <svg
                          aria-label="Success checkmark"
                          role="img"
                          className="w-8 h-8 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6">
                        Thank you for reaching out. We'll respond within 24
                        hours.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                        data-ocid="contact.secondary_button"
                      >
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Full Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          required
                          className="border-border focus:ring-primary"
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Email Address
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@company.com"
                          required
                          className="border-border focus:ring-primary"
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your business needs..."
                          required
                          rows={5}
                          className="border-border focus:ring-primary resize-none"
                          data-ocid="contact.textarea"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={submitMutation.isPending}
                        className="w-full bg-primary text-white hover:bg-primary/90 font-semibold"
                        data-ocid="contact.submit_button"
                      >
                        {submitMutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 font-extrabold text-xl mb-4">
              <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold">
                A
              </span>
              Apex Solutions
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Empowering businesses with world-class consulting and digital
              transformation services since 2009.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/80 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href.slice(1))}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/80 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                    data-ocid="footer.link"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/80 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Mail className="w-4 h-4 shrink-0" />
                hello@apexsolutions.com
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Phone className="w-4 h-4 shrink-0" />
                +1 (800) 273-9742
              </li>
              <li className="flex items-start gap-2 text-sm text-white/60">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                350 5th Avenue, New York, NY 10118
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {year} Apex Solutions. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white/80 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </>
  );
}
