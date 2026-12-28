"use client";

import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const followIcons = [
  { label: "Instagram", icon: faInstagram },
  { label: "Facebook", icon: faFacebookF },
  { label: "LinkedIn", icon: faLinkedinIn },
  { label: "Website", icon: faGlobe },
] as const;

export default function FollowIcons() {
  return (
    <ul className="mt-2.5 flex w-full items-center justify-center gap-1.5 sm:mt-3 sm:gap-2.5 md:mt-4 md:gap-3">
      {followIcons.map(({ label, icon }) => (
        <li
          key={label}
          title={label}
          className="flex aspect-square w-[22%] max-w-8 items-center justify-center rounded-full border border-gold/60 text-charcoal transition-colors duration-200 hover:border-[#b8862f] hover:bg-gold hover:text-white sm:max-w-10 md:max-w-11"
        >
          <FontAwesomeIcon icon={icon} className="text-xs sm:text-base md:text-lg" aria-hidden />
          <span className="sr-only">{label}</span>
        </li>
      ))}
    </ul>
  );
}
