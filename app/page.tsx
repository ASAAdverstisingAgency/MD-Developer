import Image from "next/image";
import FollowIcons from "@/components/FollowIcons";
import { socialLinks } from "@/lib/site";

const brands = [
  {
    src: "/images/MD Logo.png",
    alt: "MD Developers",
    width: 2474,
    height: 1401,
    logoClass: "w-[80%] max-w-[220px] md:w-full",
    links: socialLinks.md,
  },
  {
    src: "/images/Crown logo.webp",
    alt: "Crown Business Centre",
    width: 2533,
    height: 1201,
    logoClass: "w-[94%] max-w-[280px] md:w-full",
    links: socialLinks.crown,
  },
] as const;

function BrandBlock({ brand }: { brand: (typeof brands)[number] }) {
  return (
    <section className="flex min-w-0 flex-1 flex-col items-center text-center md:max-w-sm">
      <div className="flex aspect-[2/1] w-full items-center justify-center md:aspect-auto md:h-[140px] [@media(max-height:500px)]:md:h-[90px]">
        <Image
          src={brand.src}
          alt={brand.alt}
          width={brand.width}
          height={brand.height}
          loading="eager"
          sizes="(max-width: 640px) 45vw, 280px"
          className={`h-auto max-h-full object-contain ${brand.logoClass}`}
        />
      </div>
      <p className="mt-3 font-display text-[0.62rem] font-bold tracking-[0.1em] whitespace-nowrap text-gold uppercase min-[400px]:text-[0.7rem] sm:mt-5 sm:text-sm sm:tracking-[0.16em] md:mt-6 md:text-lg [@media(max-height:500px)]:mt-3">
        Follow us on
      </p>
      <FollowIcons brand={brand.alt} links={brand.links} />
    </section>
  );
}

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#fdf6eb] px-3 py-12 sm:px-5 [@media(max-height:500px)]:py-6">
      <h1 className="sr-only">MD Developers / Crown Business Centre</h1>
      <div className="relative flex w-full max-w-5xl flex-row items-start justify-center gap-2.5 sm:gap-6 md:gap-10 lg:gap-16">
        <BrandBlock brand={brands[0]} />
        <span
          aria-hidden="true"
          className="mt-3 h-14 w-0.5 shrink-0 bg-charcoal/50 sm:mt-4 sm:h-16 md:mt-5 md:h-24 md:w-[3px] lg:mt-6 lg:h-28 [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:h-12"
        />
        <BrandBlock brand={brands[1]} />
      </div>
    </main>
  );
}
