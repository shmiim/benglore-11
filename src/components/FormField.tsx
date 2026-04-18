interface FormFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  textarea?: boolean;
}

const FormField = ({ label, value, onChange, error, type = "text", placeholder, options, textarea }: FormFieldProps) => (
  <div>
    <label className="block text-sm font-body font-medium text-foreground mb-1.5">{label}</label>
    {options ? (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`input-field ${error ? "border-destructive" : ""}`}
      >
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    ) : textarea ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`input-field resize-none ${error ? "border-destructive" : ""}`}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`input-field ${error ? "border-destructive" : ""}`}
      />
    )}
    {error && <p className="text-destructive text-xs font-body mt-1">{error}</p>}
  </div>
);

export default FormField;
