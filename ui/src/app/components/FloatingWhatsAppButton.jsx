import { MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl('Hi Kalash Jewellers, mujhe jewellery collection ke bare me details chahiye.')}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
      title="WhatsApp Chat"
    >
      <span className="relative inline-flex h-7 w-7 items-center justify-center" aria-hidden="true">
        <MessageCircle className="absolute inset-0 h-7 w-7" strokeWidth={2.2} />
        <Phone className="h-3 w-3" strokeWidth={2.6} />
      </span>
      <span className="floating-whatsapp-text">Chat</span>
    </a>
  );
}
