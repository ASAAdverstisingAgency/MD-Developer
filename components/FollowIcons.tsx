"use client";

import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { SocialLinks } from "@/lib/site";

export default function FollowIcons({ brand, links }: { brand: string; links: SocialLinks }) {
  const followIcons = [
    { label: "Instagram", icon: faInstagram, href: links.instagram, ariaLabel: `${brand} on Instagram` },
    { label: "Facebook", icon: faFacebookF, href: links.facebook, ariaLabel: `${brand} on Facebook` },
    { label: "LinkedIn", icon: faLinkedinIn, href: links.linkedin, ariaLabel: `${brand} on LinkedIn` },
    { label: "Website", icon: faGlobe, href: links.website, ariaLabel: `${brand} website` },
  ];

  return (
    <ul className="mt-2.5 flex w-full items-center justify-center gap-1.5 sm:mt-3 sm:gap-2.5 md:mt-4 md:gap-3">
      {followIcons.map(({ label, icon, href, ariaLabel }) => (
        <li key={label} title={label} className="w-[22%] max-w-8 sm:max-w-10 md:max-w-11">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className="flex aspect-square w-full items-center justify-center rounded-full border border-gold/60 text-charcoal transition-colors duration-200 hover:border-[#b8862f] hover:bg-gold hover:text-white focus-visible:border-[#b8862f] focus-visible:bg-gold focus-visible:text-white"
          >
            <FontAwesomeIcon icon={icon} className="text-xs sm:text-base md:text-lg" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
