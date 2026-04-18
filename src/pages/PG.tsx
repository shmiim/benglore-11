import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const PG = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", location: "", budget: "", gender: "", food: "", contact: "", email: "",
  });

  return (
    <ServicePageLayout
      title="Comfortable PG Living in Bengaluru"
      subtitle="Budget-friendly. Verified. Hassle-free."
      benefits={[
        "Verified and inspected PGs",
        "Options with food & amenities",
        "Male, female & co-living options",
        "Budget range from ₹5,000 onwards",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Preferred Location" value={values.location} onChange={(v) => setValue("location", v)} error={errors.location} placeholder="Area in Bengaluru" />
        <FormField label="Budget" value={values.budget} onChange={(v) => setValue("budget", v)} error={errors.budget} placeholder="e.g. ₹5,000 – ₹10,000" />
        <FormField label="Gender" value={values.gender} onChange={(v) => setValue("gender", v)} error={errors.gender} options={["Male", "Female", "Any"]} />
        <FormField label="Food Required" value={values.food} onChange={(v) => setValue("food", v)} error={errors.food} options={["Yes", "No"]} />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Get PG Options
        </button>
        <p className="text-xs text-muted-foreground font-body text-center">⚡ Limited slots available — submit now</p>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default PG;