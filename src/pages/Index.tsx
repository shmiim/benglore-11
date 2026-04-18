import { useState } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Home, Building2, Briefcase, GraduationCap, Rocket, Megaphone, CalendarDays, MousePointerClick, Send, MessageSquare, Star, ChevronDown, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const WHATSAPP_URL = "https://wa.me/917736113111?text=Hi%2C%20I%20need%20help%20with%20something%20in%20Bengaluru";

const services = [
  { icon: Home, title: "Find Rooms & Apartments", desc: "Verified listings. Zero brokerage.", path: "/rooms" },
  { icon: Building2, title: "PG Accommodation", desc: "Comfortable, budget-friendly living.", path: "/pg" },
  { icon: Briefcase, title: "Jobs in Bengaluru", desc: "Opportunities that match your skills.", path: "/jobs" },
  { icon: GraduationCap, title: "Courses & Education", desc: "Upskill with the best programs.", path: "/education" },
  { icon: Rocket, title: "Business Support", desc: "Launch and scale with confidence.", path: "/business" },
  { icon: Megaphone, title: "Collaborations & Promotions", desc: "Grow your brand with us.", path: "/collaboration" },
  { icon: CalendarDays, title: "Events & Networking", desc: "Connect, learn, and celebrate.", path: "/events" },
];

const steps = [
  { icon: MousePointerClick, num: "01", title: "Select Your Need", desc: "Choose from our range of services" },
  { icon: Send, num: "02", title: "Submit Your Requirement", desc: "Fill a quick form — takes 30 seconds" },
  { icon: MessageSquare, num: "03", title: "Get Contacted Instantly", desc: "We reach out with the best options" },
];

const testimonials = [
  { name: "Priya S.", role: "Software Engineer", text: "Got my PG within 2 days. Incredible speed!" },
  { name: "Arjun K.", role: "Marketing Manager", text: "Found my dream job through this platform." },
  { name: "Sneha R.", role: "Student", text: "Best page for everything Bengaluru. Highly recommend!" },
];

import RequirementFormModal from "@/components/RequirementFormModal";
import heroBg from "@/assets/bengaluru-hero.jpg";

const Index = () => {
  const [formOpen, setFormOpen] = useState(false);

  return (
  <div>
    {/* HERO */}
    <section className="relative min-h-screen flex items-center justify-center bg-dark overflow-hidden px-4 pt-20">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      {/* Layered overlays for readability */}
      <div className="absolute inset-0 bg-dark/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/40 to-dark" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-dark/60" aria-hidden="true" />

      {/* Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-blob absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/15 blur-[120px]" />
        <div className="hero-blob-delayed absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span className="text-white/80 text-sm font-body">Trusted by 10,000+ people in Bengaluru</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            New to Bengaluru?<br /><span className="text-primary">We've Got You.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-white/50 font-body text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Rooms. Jobs. PG. Courses. Business. Events. All in one trusted platform.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <a href="#services" className="btn-primary text-center">Get Started →</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary text-center inline-flex items-center justify-center gap-2">
              <MessageCircle size={18} />
              Chat with Us
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
        <ChevronDown size={28} />
      </div>
    </section>

    {/* SERVICES */}
    <section id="services" className="bg-light py-20 px-4 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="section-label mb-3">WHAT WE DO</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-12">
            Everything Bengaluru, One Platform
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((s, i) => (
            <ScrollReveal key={s.path} delay={i * 100}>
              <Link to={s.path} className="card-service block p-6 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{s.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{s.desc}</p>
                <span className="text-primary text-sm font-body font-medium">Learn more →</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* HOW IT WORKS */}
    <section className="bg-card py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label mb-3 text-center">HOW IT WORKS</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-16 text-center">
            Three Simple Steps
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Dashed line */}
          <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px border-t-2 border-dashed border-primary/30" />

          {steps.map((s, i) => (
            <ScrollReveal key={i} delay={i * 150} className="text-center relative">
              <span className="font-heading font-extrabold text-6xl text-primary/15 absolute -top-4 left-1/2 -translate-x-1/2">
                {s.num}
              </span>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 relative z-10">
                <s.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{s.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{s.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section className="bg-light py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="section-label mb-3">SOCIAL PROOF</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-12">
            Helping People Settle, Grow & Succeed
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="bg-card rounded-xl shadow-card p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={16} className="text-primary fill-primary" />
                  ))}
                </div>
                <p className="font-body text-sm text-foreground mb-4 italic">"{t.text}"</p>
                <p className="font-body font-semibold text-sm text-foreground">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-body text-muted-foreground">
            <span>✅ Verified Assistance</span>
            <span>⚡ Fast Response</span>
            <span>🏆 10,000+ Helped</span>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* CTA BANNER */}
    <section className="bg-primary py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-primary-foreground mb-4">
            Tell Us What You Need.<br />We'll Handle the Rest.
          </h2>
          <p className="font-body text-primary-foreground/70 mb-8">
            Submit your requirement and get connected to the right opportunities in Bengaluru.
          </p>
          <button onClick={() => setFormOpen(true)} className="inline-block bg-card text-foreground font-body font-semibold px-8 py-3 rounded-lg hover:scale-[1.03] transition-transform cursor-pointer">
            Submit Your Requirement →
          </button>
          <p className="text-primary-foreground/50 text-xs font-body mt-4">⚡ Limited slots available — act now</p>
        </ScrollReveal>
      </div>
    </section>

    <RequirementFormModal open={formOpen} onClose={() => setFormOpen(false)} />
  </div>
  );
};

export default Index;