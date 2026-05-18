import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl('Hello Bliss Beauty Plus, I would like to book a service or order beauty products. I am interested in: Preferred date/product: Please share availability and next steps.')}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
