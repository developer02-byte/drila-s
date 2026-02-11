import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917016748704?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Dr%20Ila's%20Ayurveda"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142_70%_45%)] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-glow-pulse group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-[hsl(0_0%_100%)] group-hover:scale-110 transition-transform" />
    </a>
  );
}
