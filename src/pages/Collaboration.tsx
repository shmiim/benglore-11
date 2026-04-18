import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Collaboration = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", business_name: "", promotion_type: "", description: "", contact: "", email: "", location: "",
  });

  return (
    <ServicePageLayout
      title="Promote Your Brand to Thousands in Bengaluru"
      subtitle="Partner with us and get your business in front of the right audience."
      benefits={[
        "Reach a targeted local audience",
        "Boost visibility with high-engagement content",
        "Instagram, YouTube & event promotions",
        "Affordable packages for every budget",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Business Name" value={values.business_name} onChange={(v) => setValue("business_name", v)} error={errors.business_name} placeholder="Your business name" />
        <FormField label="Type of Promotion" value={values.promotion_type} onChange={(v) => setValue("promotion_type", v)} error={errors.promotion_type} options={["Instagram", "YouTube", "Event Sponsorship", "All Platforms", "Other"]} />
        <FormField label="Business Description" value={values.description} onChange={(v) => setValue("description", v)} error={errors.description} textarea placeholder="Tell us about your business" />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email ID" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />
        <FormField label="Location" value={values.location} onChange={(v) => setValue("location", v)} error={errors.location} placeholder="Your location in Bengaluru" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Get Featured 🚀
        </button>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Collaboration;