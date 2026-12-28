"use client";

import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  { label: "Instagram", icon: faInstagram },
  { label: "Facebook", icon: faFacebookF },
  { label: "LinkedIn", icon: faLinkedinIn },
] as const;

export default function SocialIcons() {
  return (
    <ul aria-label="Social media" className="mt-6 flex items-center gap-3 md:gap-2 lg:gap-3">
      {socialIcons.map(({ label, icon }) => (
        <li
          key={label}
          title={label}
          className="flex h-10 w-10 items-center md:h-8 md:w-8 lg:h-10 lg:w-10 justify-center rounded-full border border-gold/60 text-gold transition-colors duration-200 hover:border-[#b8862f] hover:bg-gold hover:text-white"
        >
          <FontAwesomeIcon icon={icon} className="text-base md:text-sm lg:text-base" aria-hidden />
          <span className="sr-only">{label}</span>
        </li>
      ))}
    </ul>
  );
}
