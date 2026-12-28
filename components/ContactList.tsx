"use client";

import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { site } from "@/lib/site";

const contacts = [
  { label: "Phone", icon: faPhone, text: site.phone, href: site.phoneHref, external: false },
  { label: "Email", icon: faEnvelope, text: site.email, href: `mailto:${site.email}`, external: false },
  { label: "Address", icon: faLocationDot, text: site.address, href: site.mapsUrl, external: true },
] as const;

export default function ContactList() {
  return (
    <ul className="type-body mt-4 space-y-3 text-white/75">
      {contacts.map(({ label, icon, text, href, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex items-start gap-3 transition hover:text-gold-soft"
          >
            <span className="flex h-[1.6em] w-5 shrink-0 items-center justify-center text-gold">
              <FontAwesomeIcon icon={icon} className="text-[0.95em]" aria-hidden />
            </span>
            <span className="sr-only">{label}: </span>
            <span className="min-w-0 wrap-break-word">
              {label === "Email" ? (
                <>
                  {text.split("@")[0]}@<wbr />
                  {text.split("@")[1]}
                </>
              ) : (
                text
              )}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
