"use client";

import SvgIcon from "@/components/ui/SvgIcon";
import Button from "@/components/ui/Button";

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}

export default function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 top-[76px] z-40 bg-noir transition-transform duration-layout ease-layout md:hidden ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
      aria-hidden={!open}
    >
      <div className="flex h-full flex-col px-6 py-10">
        <ul className="flex flex-col gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="font-mono text-2xl font-medium text-arctic transition-colors duration-hover hover:text-forsythia"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex items-center gap-2 rounded-full border border-arctic/15 bg-arctic/5 px-3 py-2.5">
          <SvgIcon name="search.svg" alt="" size={16} className="text-arctic opacity-50" />
          <input
            type="search"
            placeholder="Search docs..."
            className="w-full bg-transparent font-sans text-sm text-arctic placeholder:text-arctic/40 outline-none"
          />
        </div>

        <Button variant="primary" className="mt-6 w-full" onClick={onClose}>
          Get started
        </Button>
      </div>
    </div>
  );
}
