import { Phone } from "lucide-react";
import { SITE } from "@/config/site";

export default function TopBar() {
  return (
    <div className="hidden bg-topbar text-topbar-foreground sm:block">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-1.5 text-xs">
        <span>للحجز والاستفسار عبر واتساب:</span>
        <a
          href={`tel:${SITE.phone}`}
          dir="ltr"
          className="flex items-center gap-1.5 hover:opacity-80"
        >
          <Phone className="h-3 w-3" />
          {SITE.phone}
        </a>
      </div>
    </div>
  );
}
