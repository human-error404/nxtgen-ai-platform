"use client";

import SvgIcon from "@/components/ui/SvgIcon";

const FOOTER_LINKS = [
  { label: "Contact", href: "#contact" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Templates", href: "#templates" },
  { label: "Booking", href: "#booking" },
  { label: "About", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="relative bg-noir px-6 py-16 lg:px-8">
      <button
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-forsythia shadow-lg transition-transform duration-hover ease-out-hover hover:-translate-y-0.5"
      >
        <SvgIcon name="chevron-up-solid.svg" alt="" size={18} className="text-noir" />
      </button>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 border-b border-arctic/10 pb-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="font-mono text-lg font-bold text-arctic">
              stream<span className="text-forsythia">line</span>
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-arctic/60">
              Data automation that disappears into the background, so your team can focus on
              what it means, not where it came from.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-3 md:flex md:gap-10">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 font-sans text-sm text-arctic/70 transition-colors duration-hover hover:text-forsythia"
                  >
                    {link.label}
                    <SvgIcon
                      name="link.svg"
                      alt=""
                      size={13}
                      className="opacity-0 transition-opacity duration-hover group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 font-sans text-xs text-arctic/40">
          © {new Date().getFullYear()} Streamline. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
