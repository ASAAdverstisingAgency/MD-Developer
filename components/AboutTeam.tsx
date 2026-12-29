import Image from "next/image";
import { teamMembers } from "@/lib/about";

export default function AboutTeam() {
  return (
    <section className="bg-white">
      <div className="site-shell pt-16 text-center sm:pt-20">
        <p className="type-label text-gold">Leadership</p>
        <h2 className="type-section mt-4">The People Behind MD Developers</h2>
      </div>

      {teamMembers.map((member, index) => {
        const imageRight = "imageRight" in member && member.imageRight;
        return (
          <div key={member.name} className={index % 2 === 1 ? "bg-offwhite" : "bg-white"}>
          <article className="site-shell grid items-start gap-8 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
            <div
              className={`relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden bg-[#efe8de] lg:sticky lg:top-28 ${
                imageRight ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={member.src}
                alt={member.name}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>

            <div className={imageRight ? "lg:order-1" : ""}>
              <p className="type-label text-gold">MD Developers</p>
              <h3 className="mt-3 font-display text-[1.85rem] leading-tight font-semibold tracking-[-0.02em] text-charcoal sm:text-4xl">
                {member.name}
              </h3>
              <p className="mt-3 font-display text-[0.78rem] font-semibold tracking-[0.12em] text-gold uppercase">
                {member.role}
              </p>
              <span className="mt-5 block h-px w-10 bg-gold" aria-hidden />
              <div className="type-body mt-5 space-y-4 text-charcoal/70">
                {member.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
          </div>
        );
      })}
    </section>
  );
}
