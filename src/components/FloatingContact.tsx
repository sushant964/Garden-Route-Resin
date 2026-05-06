import { MessageCircle } from "lucide-react";

export function FloatingContact() {
  return (
    <a
      href="https://wa.me/275550123"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#0A0A0A]/80 backdrop-blur-md border border-white/10 text-[#F2F2F2] rounded-full shadow-2xl hover:bg-[#0F0F0F] hover:text-green-400 hover:border-green-400/30 hover:scale-105 transition-all duration-300"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
