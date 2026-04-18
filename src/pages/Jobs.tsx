import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Jobs = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", qualification: "", experience: "", job_type: "", location: "", contact: "", email: "", description: "",
  });

  return (
    <ServicePageLayout
      title="Find Jobs That Match Your Skills"
      subtitle="Full-time, part-time & freelance — all in Bengaluru."
      benefits={[
        "Curated job listings in Bengaluru",
        "Full-time, part-time & freelance options",
        "Personalized job matching",
        "Free career guidance included",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Qualification" value={values.qualification} onChange={(v) => setValue("qualification", v)} error={errors.qualification} placeholder="e.g. B.Tech, MBA" />
        <FormField label="Experience" value={values.experience} onChange={(v) => setValue("experience", v)} error={errors.experience} placeholder="e.g. 2 years" />
        <FormField label="Job Type" value={values.job_type} onChange={(v) => setValue("job_type", v)} error={errors.job_type} options={["Full-time", "Part-time", "Freelance", "Internship"]} />
        <FormField label="Preferred Location" value={values.location} onChange={(v) => setValue("location", v)} error={errors.location} placeholder="Area in Bengaluru" />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />
        <FormField label="Short Description" value={values.description} onChange={(v) => setValue("description", v)} error={errors.description} textarea placeholder="Tell us what you're looking for" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Get Job Opportunities
        </button>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Jobs;