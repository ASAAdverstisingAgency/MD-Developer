"use client";

import { useEffect } from "react";

const LANDMARK_LEFT = 168;

export default function ContentAlign() {
  useEffect(() => {
    const updateInset = () => {
      const hero = document.getElementById("hero");
      const fallback = window.innerWidth >= 640 ? 32 : 20;

      if (!hero) {
        document.documentElement.style.setProperty("--content-inset", `${fallback}px`);
        return;
      }

      const width = hero.clientWidth;
      const height = hero.clientHeight;
      const scale = Math.max(width / 1920, height / 1080);
      const offsetX = (width - 1920 * scale) / 2;
      const landmarkLeft = offsetX + LANDMARK_LEFT * scale;
      const inset = Math.round(Math.max(fallback, landmarkLeft));
      document.documentElement.style.setProperty("--content-inset", `${inset}px`);
    };

    updateInset();
    window.addEventListener("resize", updateInset);
    return () => window.removeEventListener("resize", updateInset);
  }, []);

  return null;
}
