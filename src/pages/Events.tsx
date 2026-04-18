import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Events = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", event_type: "", location: "", contact: "", email: "",
  });

  return (
    <ServicePageLayout
      title="Discover What's Happening in Bengaluru"
      subtitle="Stay connected with the best events, meetups, and experiences."
      benefits={[
        "Tech meetups & networking events",
        "Music, food & cultural festivals",
        "Exclusive early access to events",
        "Curated picks just for you",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Event Type" value={values.event_type} onChange={(v) => setValue("event_type", v)} error={errors.event_type} placeholder="e.g. Tech Meetup, Music Festival" />
        <FormField label="Location" value={values.location} onChange={(v) => setValue("location", v)} error={errors.location} placeholder="Preferred area in Bengaluru" />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Explore Events
        </button>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Events;