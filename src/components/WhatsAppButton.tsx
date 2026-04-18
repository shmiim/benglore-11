import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917736113111?text=Hi%2C%20I%20need%20help%20with%20something%20in%20Bengaluru";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform wa-bounce group"
    aria-label="Chat with us on WhatsApp"
  >
    <MessageCircle size={28} className="text-white" fill="white" />
    <span className="absolute right-full mr-3 bg-dark text-white text-xs font-body px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
      Chat with us on WhatsApp
    </span>
  </a>
);

export default WhatsAppButton;