"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { teamMembers } from "@/lib/about";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type TeamMember = (typeof teamMembers)[number];

function headerOffset() {
  return Math.round(document.querySelector("header")?.getBoundingClientRect().height ?? 0);
}

function TeamPanel({ member, index }: { member: TeamMember; index: number }) {
  const imageRight = "imageRight" in member && member.imageRight;

  return (
    <article
      data-team-panel
      className={`relative min-h-[100svh] bg-[#f7f4ee] text-charcoal ${
        index % 2 === 1 ? "sm:bg-offwhite" : ""
      }`}
      style={{ zIndex: index + 1 }}
    >
      <div
        className={`grid min-h-[100svh] w-full grid-cols-1 ${
          imageRight
            ? "lg:grid-cols-[1fr_minmax(280px,40%)]"
            : "lg:grid-cols-[minmax(280px,40%)_1fr]"
        }`}
      >
        <div
          className={`relative h-[42svh] max-h-[460px] min-h-[240px] w-full overflow-hidden bg-[#efe8de] md:portrait:max-lg:h-[52svh] md:portrait:max-lg:max-h-[580px] md:portrait:max-lg:min-h-[420px] lg:h-auto lg:max-h-none lg:min-h-[100svh] ${
            imageRight ? "lg:order-2" : ""
          }`}
        >
          <div
            data-team-image
            className="absolute inset-x-0 top-0 h-[calc(100%+80px)] origin-center will-change-transform lg:bottom-0 lg:h-auto"
          >
            <Image
              src={member.src}
              alt={member.name}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover object-top md:portrait:max-lg:origin-top md:portrait:max-lg:scale-[1.12]"
            />
          </div>
        </div>

        <div
          className={`flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:min-h-[100svh] lg:px-12 lg:py-24 ${
            imageRight ? "lg:order-1" : ""
          }`}
        >
          <div className="lg:my-auto">
            <p className="type-label text-gold">MD Developers</p>
            <h3 className="mt-3 font-display text-[1.65rem] leading-tight font-semibold tracking-[-0.02em] text-charcoal sm:text-[2rem] lg:text-4xl">
              {member.name}
            </h3>
            <p className="mt-2 font-display text-[0.72rem] font-semibold tracking-[0.12em] text-gold uppercase sm:mt-3 sm:text-[0.78rem]">
              {member.role}
            </p>
            <span className="mt-4 block h-px w-10 bg-gold sm:mt-5" aria-hidden />
            <div className="mt-4 space-y-3 font-sans text-[0.95rem] leading-6 text-charcoal/70 sm:mt-5 sm:text-base sm:leading-7 lg:text-[0.92rem] lg:leading-[1.5]">
              {member.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AboutTeam() {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const media = window.matchMedia("(max-width: 767px)");
    const stacked = window.matchMedia("(max-width: 1023px)");
    let frame = 0;
    let cancelled = false;

    const syncSticky = () => {
      stack.querySelectorAll<HTMLElement>("[data-team-slot]").forEach((slot) => {
        if (!stacked.matches) {
          slot.style.top = "";
          return;
        }
        slot.style.top = `${Math.min(0, window.innerHeight - slot.offsetHeight)}px`;
      });
    };

    const update = () => {
      frame = 0;
      syncSticky();
      const header = headerOffset() || 80;
      const mobile = media.matches;

      stack.querySelectorAll<HTMLElement>("[data-team-image]").forEach((image) => {
        if (!mobile) {
          image.style.transform = "";
          return;
        }

        const slot = image.closest<HTMLElement>("[data-team-slot]");
        const top = slot?.getBoundingClientRect().top ?? header;
        const shift = Math.min(header, Math.max(0, header - top));
        image.style.transform = shift ? `translate3d(0, ${shift}px, 0)` : "";
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    document.fonts?.ready.then(() => {
      if (!cancelled) onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.visualViewport?.addEventListener("resize", onScroll);
    media.addEventListener("change", onScroll);
    stacked.addEventListener("change", onScroll);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.visualViewport?.removeEventListener("resize", onScroll);
      media.removeEventListener("change", onScroll);
      stacked.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useGSAP(
    () => {
      const stack = stackRef.current;
      if (!stack) return;

      ScrollTrigger.config({ ignoreMobileResize: true });
      const refresh = () => ScrollTrigger.refresh();
      const images = [...stack.querySelectorAll("img")];
      images.forEach((image) => {
        if (!image.complete) image.addEventListener("load", refresh);
      });

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const slots = gsap.utils.toArray<HTMLElement>("[data-team-slot]", stack);

        slots.forEach((slot, index) => {
          const panel = slot.querySelector<HTMLElement>("[data-team-panel]");
          const nextSlot = slots[index + 1];
          const nextPanel = nextSlot?.querySelector<HTMLElement>("[data-team-panel]");
          const image = panel?.querySelector<HTMLElement>("[data-team-image]");
          if (!panel) return;

          if (nextSlot && nextPanel) {
            ScrollTrigger.create({
              trigger: slot,
              start: () => {
                const header = headerOffset();
                return slot.offsetHeight > window.innerHeight - header + 2
                  ? "bottom bottom"
                  : "top top";
              },
              endTrigger: nextSlot,
              end: "top top",
              pin: panel,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });

            if (image) {
              gsap.fromTo(
                image,
                { scale: 1 },
                {
                  scale: () => (window.innerWidth < 1024 ? 1.04 : 1.08),
                  ease: "none",
                  scrollTrigger: {
                    trigger: nextSlot,
                    start: "top bottom",
                    end: "top top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }

            gsap.set(nextPanel, { zIndex: index + 2 });
          }
        });
      });

      return () => {
        images.forEach((image) => image.removeEventListener("load", refresh));
        media.revert();
      };
    },
    { scope: stackRef },
  );

  return (
    <section className="bg-white">
      <div className="site-shell pt-12 text-center sm:pt-16 lg:pt-20">
        <p className="type-label text-gold">Leadership</p>
        <h2 className="type-section mt-3 sm:mt-4">The People Behind MD Developers</h2>
      </div>

      <div ref={stackRef} className="team-stack relative mt-8 sm:mt-10 lg:mt-12">
        {teamMembers.map((member, index) => (
          <div
            key={member.name}
            data-team-slot
            className="relative max-lg:sticky"
            style={{ zIndex: index + 1 }}
          >
            <TeamPanel member={member} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
