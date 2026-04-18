import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

const LOOKING_FOR_OPTIONS = ["Rooms", "PG Accommodation", "Jobs", "Courses & Education", "Business Support", "Collaborations & Promotions", "Events"];
const BUDGET_OPTIONS = ["Under ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹20,000", "₹20,000 – ₹50,000", "₹50,000+"];

interface Props {
  open: boolean;
  onClose: () => void;
}

const RequirementFormModal = ({ open, onClose }: Props) => {
  const [values, setValues] = useState({ name: "", phone: "", looking_for: "", option: "", budget: "", area: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const optionsMap: Record<string, string[]> = {
    "Rooms": ["Single Room", "Shared Room", "1BHK", "2BHK", "Other"],
    "PG Accommodation": ["Male", "Female", "Co-living"],
    "Jobs": ["Full-time", "Part-time", "Freelance", "Internship"],
    "Courses & Education": ["Online", "Offline", "Hybrid"],
    "Business Support": ["Setup", "Marketing", "Funding", "Operations"],
    "Collaborations & Promotions": ["Instagram", "YouTube", "Event Sponsorship", "All Platforms"],
    "Events": ["Tech Meetup", "Music Festival", "Networking", "Cultural"],
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!values.name.trim() || !values.phone.trim() || !values.looking_for) {
      toast.error("Please fill in Name, Phone and what you're looking for.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));

    let message = "Hi, I have a requirement:\n\n";
    Object.entries(values).forEach(([key, value]) => {
      if (value && String(value).trim() !== "") {
        const formattedKey = key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        message += `*${formattedKey}*: ${value}\n`;
      }
    });

    const whatsappUrl = `https://wa.me/917736113111?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setLoading(false);
    setSubmitted(true);
    setValues({ name: "", phone: "", looking_for: "", option: "", budget: "", area: "" });
  };

  const handleClose = () => {
    setSubmitted(false);
    setValues({ name: "", phone: "", looking_for: "", option: "", budget: "", area: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={handleClose}>
      <div className="bg-card rounded-2xl shadow-xl w-full max-w-md relative animate-in fade-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✅</span>
            </div>
            <h3 className="font-heading font-bold text-xl mb-2 text-foreground">Request Submitted!</h3>
            <p className="font-body text-sm text-muted-foreground mb-6">We'll get back to you shortly.</p>
            <button onClick={handleClose} className="btn-primary w-full">Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <h3 className="font-heading font-bold text-xl mb-1 text-foreground">
              Tell Us What <span className="text-primary">You Need</span>
            </h3>
            <p className="font-body text-xs text-muted-foreground mb-6">We'll connect you with the best options.</p>

            <div className="space-y-0 divide-y divide-border rounded-xl border border-border overflow-hidden bg-background">
              <input
                type="text"
                placeholder="Name"
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
                className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none placeholder:text-muted-foreground"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp"
                value={values.phone}
                onChange={(e) => setValues({ ...values, phone: e.target.value })}
                className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none placeholder:text-muted-foreground"
              />
              <div className="relative">
                <select
                  value={values.looking_for}
                  onChange={(e) => setValues({ ...values, looking_for: e.target.value, option: "" })}
                  className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none appearance-none cursor-pointer text-foreground"
                >
                  <option value="" disabled>Looking for</option>
                  {LOOKING_FOR_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">›</span>
              </div>
              {values.looking_for && optionsMap[values.looking_for] && (
                <div className="relative">
                  <select
                    value={values.option}
                    onChange={(e) => setValues({ ...values, option: e.target.value })}
                    className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none appearance-none cursor-pointer text-foreground"
                  >
                    <option value="" disabled>Select an option</option>
                    {optionsMap[values.looking_for].map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">›</span>
                </div>
              )}
              <input
                type="text"
                placeholder="Budget"
                value={values.budget}
                onChange={(e) => setValues({ ...values, budget: e.target.value })}
                className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none placeholder:text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Area"
                value={values.area}
                onChange={(e) => setValues({ ...values, area: e.target.value })}
                className="w-full px-4 py-3.5 font-body text-sm bg-transparent outline-none placeholder:text-muted-foreground"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
              {loading ? <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : null}
              Submit Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequirementFormModal;
