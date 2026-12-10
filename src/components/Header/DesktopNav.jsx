import Link from "next/link";
import { NAV_LINKS } from "@/config/navigation";

export default function DesktopNav() {
  return (
    <nav className="hidden items-center  md:gap-4 lg:gap-8 md:flex">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-foreground/80 transition hover:text-primary"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
