import { CheckCircle, X } from "lucide-react";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}

const SuccessModal = ({ open, onClose }: SuccessModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="animate-scale-fade-in bg-card rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
          <X size={20} />
        </button>
        <div className="flex justify-center mb-4">
          <CheckCircle size={64} className="text-[#22C55E]" />
        </div>
        <h3 className="font-heading font-bold text-xl mb-2 text-foreground">Submitted Successfully!</h3>
        <p className="text-muted-foreground font-body text-sm mb-6">
          We'll reach out within 24 hours.
        </p>
        <button onClick={onClose} className="btn-primary w-full">Close</button>
      </div>
    </div>
  );
};

export default SuccessModal;
