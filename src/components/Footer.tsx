import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const serviceLinks = [
  { label: "Rooms & Apartments", path: "/rooms" },
  { label: "PG Accommodation", path: "/pg" },
  { label: "Jobs", path: "/jobs" },
  { label: "Courses & Education", path: "/education" },
  { label: "Business Support", path: "/business" },
  { label: "Collaborations", path: "/collaboration" },
  { label: "Events", path: "/events" },
];

const Footer = () => (
  <footer className="bg-dark text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Stories from Bengaluru" className="h-8 w-auto" />
            <span className="font-heading font-bold text-xl">Stories from Bengaluru</span>
          </div>
          <p className="text-white/60 font-body text-sm leading-relaxed">
            Helping you find your place in the city.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-bold text-sm mb-4 text-primary">Services</h4>
          <ul className="space-y-2">
            {serviceLinks.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-white/60 hover:text-primary text-sm font-body transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-sm mb-4 text-primary">Contact</h4>
          <p className="text-white/60 text-sm font-body leading-relaxed">
            Have questions? Reach out to us on WhatsApp or submit a request through any of our service pages.
          </p>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
        <p className="text-white/40 text-xs font-body">
          © 2026 Stories from Bengaluru. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;