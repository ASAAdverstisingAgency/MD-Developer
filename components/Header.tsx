"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SocialIcons from "@/components/SocialIcons";
import { navLinks } from "@/lib/site";

const headerLinks = navLinks;
const leftLinks = headerLinks.slice(0, 2);
const rightLinks = headerLinks.slice(2);

const linkClass =
  "font-display text-[0.9rem] font-semibold tracking-[0.14em] whitespace-nowrap text-charcoal/80 uppercase transition hover:text-gold lg:text-[0.95rem] xl:text-[1.05rem] xl:tracking-[0.16em]";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <header className="sticky top-0 z-50 border-y border-charcoal/15 bg-white text-charcoal">
      <div className="relative mx-auto flex h-[78px] w-full items-center justify-end px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-normal lg:px-8">
        <nav className="hidden items-center justify-end gap-10 lg:flex xl:gap-14" aria-label="Primary left">
          {leftLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`${linkClass} ${pathname === link.href ? "text-gold" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/home-page"
          aria-label="MD Developers home"
          className="absolute top-1/2 left-5 -translate-y-1/2 sm:left-8 lg:static lg:translate-y-0 lg:justify-self-center lg:px-12 xl:px-16"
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

        <nav className="hidden items-center justify-start gap-10 lg:flex xl:gap-14" aria-label="Primary right">
          {rightLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`${linkClass} ${pathname === link.href ? "text-gold" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-[#8b5e3c] text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`}
        style={{ transition: open ? "visibility 0s" : "visibility 0s linear 0.3s" }}
        inert={!open}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-charcoal/45 transition-opacity duration-300 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
          onClick={closeMenu}
        />
        <div
          ref={drawerRef}
          id="mobile-nav"
          role="dialog"
          aria-modal={open ? true : undefined}
          aria-label="Navigation menu"
          className={`absolute top-0 right-0 flex h-dvh w-[82%] max-w-[340px] flex-col overflow-y-auto bg-white shadow-xl transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-[78px] shrink-0 items-center justify-between border-b border-charcoal/10 px-5">
            <a
              href="/home-page"
              aria-label="MD Developers home"
              onClick={() => {
                document.body.style.overflow = "";
                setOpen(false);
              }}
            >
              <Image
                src="/images/MD Logo.png"
                alt="MD Developers"
                width={2474}
                height={1401}
                className="h-12 w-auto"
              />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-charcoal"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {headerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`${linkClass} border-b border-charcoal/10 py-3 last:border-b-0 ${pathname === link.href ? "text-gold" : ""}`}
                onClick={() => {
                  document.body.style.overflow = "";
                  setOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto shrink-0 px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <SocialIcons light />
          </div>
        </div>
      </div>
    </header>
  );
}
