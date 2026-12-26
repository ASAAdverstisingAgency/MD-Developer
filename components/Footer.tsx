import Image from "next/image";
import { site } from "@/lib/site";

const companyLinks = [
  { label: "Mission & Vision", href: "#mission" },
  { label: "Overview", href: "#overview" },
  { label: "Contact Us", href: "#callback" },
] as const;

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-charcoal text-white">
      <div className="site-shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <a href="#hero" aria-label="MD Developers home">
            <Image
              src="/images/MD Logo.png"
              alt="MD Developers"
              width={2474}
              height={1401}
              className="h-16 w-auto"
            />
          </a>
        </div>

        <div>
          <p className="type-label">Company</p>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="type-body text-white/75 transition hover:text-gold-soft">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="type-label">Get in Touch</p>
          <ul className="type-body mt-4 space-y-3 text-white/75">
            <li>
              <a href={site.phoneHref} className="hover:text-gold-soft">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold-soft">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft">
                {site.address}
              </a>
            </li>
          </ul>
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
