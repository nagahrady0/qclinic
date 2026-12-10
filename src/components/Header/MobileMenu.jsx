import Link from "next/link";
import { NAV_LINKS } from "@/config/navigation";
import BookButton from "@/ui/BookButton";

const itemClass =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-background";

export default function MobileMenu({ user, loading, onClose, onLogout }) {
  return (
    <div className="border-t border-border bg-surface md:hidden">
      <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={itemClass}
          >
            {link.label}
          </Link>
        ))}

        <BookButton className="mt-2 inline-flex" />
      </nav>
    </div>
  );
}
