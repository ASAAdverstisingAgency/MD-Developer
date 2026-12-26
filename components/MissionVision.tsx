import ArrowRightIcon from "@/components/ArrowRightIcon";
import { site } from "@/lib/site";

export default function MissionVision() {
  return (
    <section id="mission" className="relative scroll-mt-24 overflow-hidden bg-[#f7f7f7]">
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center sm:px-8 sm:py-24">
        <p className="font-display text-[0.7rem] font-semibold tracking-[0.28em] text-charcoal/40 uppercase">
          Introducing
        </p>
        <h2 className="mt-5 font-display text-[2.35rem] leading-tight font-semibold tracking-[-0.02em] text-charcoal sm:text-5xl">
          {site.projectName}
        </h2>
        <p className="type-body mt-5 max-w-xl text-charcoal/55">
          A thoughtfully envisioned commercial destination bringing together
          retail, contemporary workspaces and lifestyle experiences under one
          address.
        </p>
        <p className="mt-6 font-sans text-[1.05rem] text-charcoal italic">
          A new landmark by MD Developers.
        </p>
        <a
          href={site.aboutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="type-btn mt-8 inline-flex items-center gap-2 bg-[#1b2430] px-6 py-3 text-[0.72rem] tracking-[0.16em] text-white uppercase transition hover:bg-[#1b2430]/90"
        >
          Explore About Us
          <ArrowRightIcon className="text-[0.7rem]" />
        </a>
      </div>
    </section>
  );
}
