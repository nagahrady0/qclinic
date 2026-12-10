"use client";

import { useState } from "react";
import {  Menu, X } from "lucide-react";
import ThemeToggle from "@/ui/ThemeToggle";
import BookButton from "@/ui/BookButton";
import TopBar from "./TopBar";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <TopBar />

      <div className="border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Logo />
          <DesktopNav />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <BookButton className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="القائمة"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <MobileMenu
            onClose={() => setOpen(false)}
          />
        )}
      </div>
    </header>
  );
}
