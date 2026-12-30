"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const LANDMARK_LEFT = 168;

function heroSize() {
  const hero = document.getElementById("hero");
  if (hero) return { width: hero.clientWidth, height: hero.clientHeight };

  const width = window.innerWidth;
  const height = width >= 1024 ? Math.max(0, window.innerHeight - 78) : (width * 9) / 16;
  return { width, height };
}

export default function ContentAlign() {
  const pathname = usePathname();

  useEffect(() => {
    const updateInset = () => {
      const { width, height } = heroSize();
      const fallback = window.innerWidth >= 640 ? 32 : 20;
      const scale = Math.max(width / 1920, height / 1080);
      const offsetX = (width - 1920 * scale) / 2;
      const landmarkLeft = offsetX + LANDMARK_LEFT * scale;
      const inset = Math.round(Math.max(fallback, landmarkLeft));
      document.documentElement.style.setProperty("--content-inset", `${inset}px`);
    };

    updateInset();
    window.addEventListener("resize", updateInset);
    return () => window.removeEventListener("resize", updateInset);
  }, [pathname]);

  return null;
}
