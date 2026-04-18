import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  benefits: string[];
  tags: string[];
  children: ReactNode;
}

const WHATSAPP_URL = "https://wa.me/917736113111?text=Hi%2C%20I%20need%20help%20with%20something%20in%20Bengaluru";

const ServicePageLayout = ({ title, subtitle, benefits, tags, children }: ServicePageLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Header */}
      <section className="bg-dark pt-28 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 flex items-center gap-1.5 text-white/70 hover:text-white transition-colors font-body text-sm"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span className="text-white/80 text-xs font-body">Trusted by 10,000+ people in Bengaluru</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white mb-4">{title}</h1>
          <p className="text-white/60 font-body text-lg max-w-xl mx-auto">{subtitle}</p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-light py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left panel */}
          <ScrollReveal className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <h3 className="font-heading font-bold text-xl mb-6 text-foreground">Why Choose Us</h3>
              <ul className="space-y-4 mb-8">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#22C55E] mt-0.5">✅</span>
                    <span className="font-body text-foreground text-sm">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                {tags.map((t, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 text-xs font-body font-medium text-muted-foreground bg-white px-3 py-1.5 rounded-full shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right form */}
          <ScrollReveal className="lg:col-span-3" delay={150}>
            <div className="bg-card rounded-2xl shadow-card p-6 sm:p-8">
              {children}
              <p className="text-xs text-center font-body mt-4">
                Prefer to chat directly?{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Message us on WhatsApp →
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default ServicePageLayout;