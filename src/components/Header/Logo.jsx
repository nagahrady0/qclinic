import Link from "next/link";
import { SITE } from "@/config/site";

function ToothIcon({ className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 9c-4-3-10-4-15-1-6 3-8 10-6 18 1 5 3 8 4 14 1 6 2 13 6 13s4-8 6-13c1-3 2-4 5-4s4 1 5 4c2 5 2 13 6 13s5-7 6-13c1-6 3-9 4-14 2-8 0-15-6-18-5-3-11-2-15 1z" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <ToothIcon className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-bold text-foreground">
          {SITE.name}
        </span>
        <span className="block text-[11px] text-muted">{SITE.tagline}</span>
      </span>
    </Link>
  );
}