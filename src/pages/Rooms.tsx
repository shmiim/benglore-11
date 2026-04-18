import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Rooms = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", location: "", budget: "", type: "", move_in_date: "", contact: "", email: "",
  });

  return (
    <ServicePageLayout
      title="Find Your Perfect Room in Bengaluru"
      subtitle="Verified listings. Zero brokerage. Fast turnaround."
      benefits={[
        "Verified listings across Bengaluru",
        "Zero brokerage hassle",
        "Budget-friendly options available",
        "Quick turnaround — find in days, not weeks",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Preferred Location" value={values.location} onChange={(v) => setValue("location", v)} error={errors.location} placeholder="Area in Bengaluru" />
        <FormField label="Budget Range" value={values.budget} onChange={(v) => setValue("budget", v)} error={errors.budget} placeholder="e.g. ₹5,000 – ₹15,000" />
        <FormField label="Type" value={values.type} onChange={(v) => setValue("type", v)} error={errors.type} options={["Single Room", "Shared Room", "1BHK", "2BHK", "Other"]} />
        <FormField label="Move-in Date" value={values.move_in_date} onChange={(v) => setValue("move_in_date", v)} error={errors.move_in_date} type="date" />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Find My Room
        </button>
        <p className="text-xs text-muted-foreground font-body text-center">⚡ Limited slots available — submit now</p>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Rooms;