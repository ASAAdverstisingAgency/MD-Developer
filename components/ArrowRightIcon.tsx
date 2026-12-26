"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { byPrefixAndName } from "@/lib/icons";

export default function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <FontAwesomeIcon
      icon={byPrefixAndName.fas["arrow-right"]}
      className={className}
      aria-hidden
    />
  );
}
