import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export function useServiceForm<T extends Record<string, string>>(initialValues: T) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setValue = (key: keyof T, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof T, string>> = {};
    for (const key in values) {
      if (!values[key]?.trim()) {
        newErrors[key] = "This field is required";
      }
      if (key === "email" && values[key] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[key])) {
        newErrors[key] = "Please enter a valid email";
      }
      if (key === "contact" && values[key] && !/^\d{10}$/.test(values[key].replace(/\D/g, ""))) {
        newErrors[key] = "Enter a valid 10-digit number";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    await new Promise((r) => setTimeout(r, 500)); // Short delay for UX

    try {
      // Format all non-empty values into a readable message
      let message = "Hi, here are my form submission details:\n\n";
      Object.entries(values).forEach(([key, value]) => {
        if (value && String(value).trim() !== "") {
          const formattedKey = key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
          message += `*${formattedKey}*: ${value}\n`;
        }
      });
      
      const whatsappUrl = `https://wa.me/917736113111?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      setSuccess(true);
      setValues(initialValues);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { values, setValue, errors, loading, success, setSuccess, handleSubmit };
}
