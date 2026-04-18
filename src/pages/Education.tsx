import ServicePageLayout from "@/components/ServicePageLayout";
import FormField from "@/components/FormField";
import SuccessModal from "@/components/SuccessModal";
import { useServiceForm } from "@/hooks/useServiceForm";
import { Loader2 } from "lucide-react";

const Education = () => {
  const { values, setValue, errors, loading, success, setSuccess, handleSubmit } = useServiceForm({
    full_name: "", course: "", mode: "", budget: "", contact: "", email: "",
  });

  return (
    <ServicePageLayout
      title="Upgrade Your Skills. Upgrade Your Life."
      subtitle="Discover the best courses and training programs in Bengaluru."
      benefits={[
        "Top institutes & online platforms",
        "Career-focused programs",
        "Flexible budgets & schedules",
        "Guidance from industry experts",
      ]}
      tags={["● Verified Assistance", "⚡ Fast Response"]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" value={values.full_name} onChange={(v) => setValue("full_name", v)} error={errors.full_name} placeholder="Your full name" />
        <FormField label="Course Interested" value={values.course} onChange={(v) => setValue("course", v)} error={errors.course} placeholder="e.g. Data Science, UI/UX" />
        <FormField label="Preferred Mode" value={values.mode} onChange={(v) => setValue("mode", v)} error={errors.mode} options={["Online", "Offline", "Hybrid"]} />
        <FormField label="Budget" value={values.budget} onChange={(v) => setValue("budget", v)} error={errors.budget} placeholder="e.g. ₹10,000 – ₹50,000" />
        <FormField label="Contact Number" value={values.contact} onChange={(v) => setValue("contact", v)} error={errors.contact} type="tel" placeholder="10-digit number" />
        <FormField label="Email" value={values.email} onChange={(v) => setValue("email", v)} error={errors.email} type="email" placeholder="you@email.com" />

        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading && <Loader2 size={18} className="animate-spin" />}
          Explore Courses
        </button>
      </form>
      <SuccessModal open={success} onClose={() => setSuccess(false)} />
    </ServicePageLayout>
  );
};

export default Education;