import Image from "next/image";
import ContactList from "@/components/ContactList";
import SocialIcons from "@/components/SocialIcons";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-charcoal text-white">
      <div className="site-shell grid gap-10 py-14 md:grid-cols-[auto_auto_minmax(0,1fr)] md:gap-10 lg:grid-cols-[1fr_0.7fr_1.3fr] lg:gap-10 xl:grid-cols-3">
        <div>
          <a href="/home-page" aria-label="MD Developers home">
            <Image
              src="/images/MD Logo.png"
              alt="MD Developers"
              width={2474}
              height={1401}
              className="h-16 w-auto"
            />
          </a>
          <SocialIcons />
        </div>

        <div>
          <p className="type-label">Company</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="type-body text-white/75 transition hover:text-gold-soft">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="type-label">Get in Touch</p>
          <ContactList />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="site-shell type-body flex flex-col gap-2 py-5 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MD Developers. All rights reserved.</p>
          <p>RERA {site.rera}</p>
        </div>
      </div>
    </footer>
  );
}
