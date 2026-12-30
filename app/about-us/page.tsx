import type { Metadata } from "next";
import AboutTeam from "@/components/AboutTeam";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { aboutIntro, whyPoints } from "@/lib/about";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About MD Developers | Land to Landmark",
  description: site.description,
};

const whyIcons = [
  <svg key="vision" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.4" />
  </svg>,
  <svg key="plan" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M4 19V9.5L12 5l8 4.5V19" stroke="currentColor" strokeWidth="1.4" />
    <path d="M9 19v-6h6v6" stroke="currentColor" strokeWidth="1.4" />
  </svg>,
  <svg key="quality" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 3.5 19 6.2v5.3c0 4.3-2.9 7.3-7 8.5-4.1-1.2-7-4.2-7-8.5V6.2L12 3.5Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path d="m8.8 12 2.1 2.1 4.3-4.4" stroke="currentColor" strokeWidth="1.4" />
  </svg>,
  <svg key="growth" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M4 16.5 9.2 11l3.3 3.2L20 7" stroke="currentColor" strokeWidth="1.4" />
    <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.4" />
  </svg>,
];

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#f7f7f7]">
          <div className="site-shell py-16 text-center sm:py-20">
            <h1 className="sr-only">About MD Developers</h1>
            <p className="type-label text-gold">About MD Developers</p>
            <h2 className="type-section mx-auto mt-4 max-w-3xl">
              Recognising Potential. Creating Possibilities.
            </h2>
            <span className="mx-auto mt-5 block h-px w-10 bg-gold" aria-hidden />
            <div className="type-body mx-auto mt-8 max-w-5xl space-y-4 text-charcoal/70">
              {aboutIntro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-charcoal text-white">
          <div className="site-shell py-16 sm:py-20">
            <div className="text-center">
              <p className="type-label text-gold">Our Direction</p>
              <h2 className="mt-4 font-display text-[2rem] leading-tight font-semibold tracking-[-0.02em] sm:text-4xl">
                Vision &amp; Mission
              </h2>
            </div>

            <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-2 lg:gap-6">
              <article className="border border-gold/30 bg-white/5 px-6 py-8 sm:px-8 sm:py-10">
                <p className="type-label text-gold">Our Vision</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">Shaping What Comes Next.</h3>
                <p className="type-body mt-4 text-white/75">
                  We envision contributing to the future of real estate through developments that
                  reflect changing aspirations, evolving urban needs and new possibilities. Our goal
                  is to establish MD Developers as a name associated with thoughtful development,
                  meaningful destinations and enduring value.
                </p>
              </article>

              <article className="bg-gold px-6 py-8 text-charcoal sm:px-8 sm:py-10">
                <p className="font-display text-[0.75rem] font-bold tracking-[0.16em] text-charcoal uppercase">
                  Our Mission
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">
                  Creating Spaces With Purpose.
                </h3>
                <p className="type-body mt-4 text-charcoal/80">
                  Our mission is to transform the potential of land into thoughtfully planned
                  developments that respond to evolving needs. We strive to bring together purposeful
                  design, functional planning and a commitment to quality, creating spaces that offer
                  lasting value to individuals, businesses and the communities around them.
                </p>
              </article>
            </div>
          </div>
        </section>

        <AboutTeam />

        <section className="bg-[#fbf8f2]">
          <div className="site-shell py-16 sm:py-20">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-gold/70 sm:w-12" aria-hidden />
                <p className="type-label text-gold">Why MD Developers</p>
                <span className="h-px w-8 bg-gold/70 sm:w-12" aria-hidden />
              </div>
              <h2 className="type-section mx-auto mt-4 max-w-4xl">
                Beyond Building. Focused on{" "}
                <span className="font-semibold italic text-gold">Possibilities.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {whyPoints.map((point, index) => (
                <article
                  key={point.title}
                  className="flex min-h-[280px] flex-col rounded-[22px] border border-charcoal/8 bg-white px-5 py-6 shadow-[0_10px_30px_rgba(27,23,20,0.04)] sm:px-6 sm:py-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6ead4] text-gold">
                    {whyIcons[index]}
                  </div>
                  <h3 className="type-card mt-6 max-w-[12rem]">{point.title}</h3>
                  <span className="mt-4 block h-px w-8 bg-gold" aria-hidden />
                  <p className="type-body mt-4 text-charcoal/65">{point.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
