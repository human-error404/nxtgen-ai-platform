"use client";

import { useState } from "react";
import SvgIcon from "@/components/ui/SvgIcon";
import Button from "@/components/ui/Button";
import MobileMenu from "@/components/layout/MobileMenu";

const NAV_LINKS = [
  { label: "Product", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-noir/95 backdrop-blur-sm">
      <nav
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-8"
        aria-label="Primary"
      >
        <a href="#top" className="font-mono text-lg font-bold tracking-tight text-arctic">
          stream<span className="text-forsythia">line</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-sm font-medium text-arctic/80 transition-colors duration-hover ease-out-hover hover:text-forsythia"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <label className="relative flex items-center">
            <span className="sr-only">Search</span>
            <SvgIcon
              name="search.svg"
              alt=""
              size={16}
              className="pointer-events-none absolute left-3 text-arctic/50"
            />
            <input
              type="search"
              placeholder="Search docs..."
              className="w-44 rounded-full border border-arctic/15 bg-arctic/5 py-2 pl-9 pr-3 font-sans text-sm text-arctic placeholder:text-arctic/40 outline-none transition-colors duration-hover focus:border-forsythia/60"
            />
          </label>
          <Button variant="primary">Get started</Button>
        </div>

        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-arctic md:hidden"
        >
          {menuOpen ? (
            <SvgIcon name="x-mark.svg" alt="" size={22} />
          ) : (
            <div className="flex flex-col gap-1.5" aria-hidden="true">
              <span className="block h-0.5 w-6 bg-arctic" />
              <span className="block h-0.5 w-6 bg-arctic" />
              <span className="block h-0.5 w-4 bg-arctic" />
            </div>
          )}
        </button>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={NAV_LINKS} />
    </header>
  );
}
