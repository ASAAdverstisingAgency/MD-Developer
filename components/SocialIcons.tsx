"use client";

import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialLinks } from "@/lib/site";

const socialIcons = [
  { label: "Instagram", icon: faInstagram, href: socialLinks.md.instagram },
  { label: "Facebook", icon: faFacebookF, href: socialLinks.md.facebook },
  { label: "LinkedIn", icon: faLinkedinIn, href: socialLinks.md.linkedin },
] as const;

export default function SocialIcons({ light = false }: { light?: boolean }) {
  return (
    <ul
      aria-label="Social media"
      className={`flex items-center gap-3 ${light ? "" : "mt-6 md:gap-2 lg:gap-3"}`}
    >
      {socialIcons.map(({ label, icon, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            aria-label={`MD Developers on ${label}`}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 transition-colors duration-200 hover:border-[#b8862f] hover:bg-gold hover:text-white focus-visible:border-[#b8862f] focus-visible:bg-gold focus-visible:text-white ${light ? "text-charcoal" : "text-gold md:h-8 md:w-8 lg:h-10 lg:w-10"}`}
          >
            <FontAwesomeIcon
              icon={icon}
              className={light ? "text-base" : "text-base md:text-sm lg:text-base"}
              aria-hidden
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
