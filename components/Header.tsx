"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";

const headerLinks = [...navLinks, { label: "Contact Us", href: "#callback" }] as const;
const leftLinks = headerLinks.slice(0, 3);
const rightLinks = headerLinks.slice(3);

const linkClass =
  "font-display text-[0.8rem] font-semibold tracking-[0.14em] text-charcoal/80 uppercase transition hover:text-gold xl:text-[0.86rem] xl:tracking-[0.16em]";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-y border-charcoal/15 bg-white text-charcoal">
      <div className="relative mx-auto flex h-[78px] w-full items-center justify-end px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-normal lg:px-8">
        <nav className="hidden items-center justify-end gap-6 lg:flex xl:gap-9" aria-label="Primary left">
          {leftLinks.map((link) => (
            <a key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#hero"
          aria-label="MD Developers home"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:static lg:translate-x-0 lg:translate-y-0 lg:justify-self-center lg:px-8 xl:px-10"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/MD Logo.png"
            alt="MD Developers"
            width={2474}
            height={1401}
            loading="eager"
            className="h-12 w-auto sm:h-[3.35rem]"
          />
        </a>

        <nav className="hidden items-center justify-start gap-6 lg:flex xl:gap-9" aria-label="Primary right">
          {rightLinks.map((link) => (
            <a key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-charcoal/10 bg-white lg:hidden ${open ? "block" : "hidden"}`}
      >
        <nav className="flex flex-col px-5 py-4 sm:px-8" aria-label="Mobile">
          {headerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${linkClass} border-b border-charcoal/10 py-3 last:border-b-0`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
