import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Business = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", business_name: "", business_type: "", assistance: "", contact: "", email: "",
  });

  return (
    <ServicePageLayout
      title="Build, Grow & Scale Your Business"
      subtitle="From ideation to execution — we support you every step of the way."
      benefits={[
        "Business setup & registration help",
        "Marketing & social media strategies",
        "Investment & consulting connections",
        "Tailored support for startups & SMEs",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Business Name" value={values.business_name} onChange={(v) => setValue("business_name", v)} error={errors.business_name} placeholder="Your business name" />
        <FormField label="Business Type" value={values.business_type} onChange={(v) => setValue("business_type", v)} error={errors.business_type} placeholder="e.g. Restaurant, Tech Startup" />
        <FormField label="Assistance Needed" value={values.assistance} onChange={(v) => setValue("assistance", v)} error={errors.assistance} options={["Setup", "Marketing", "Funding", "Operations", "Other"]} />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Get Support
        </button>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Business;