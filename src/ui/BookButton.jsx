import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/config/site";

export default function BookButton({ className = "" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:opacity-90  ${className}`}
    >
      <MessageCircle className="h-4 w-4" />
      احجز موعدك الآن
    </a>
  );
}
