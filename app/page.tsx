import Image, { getImageProps } from "next/image";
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

function LandingBackground() {
  const common = { alt: "", fill: true, sizes: "100vw", loading: "eager" } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/cream_gold_background_1600x1080.png" });
  const {
    props: { srcSet: tablet },
  } = getImageProps({ ...common, src: "/images/md_landing_bg_tab_version.png" });
  const { props: mobile } = getImageProps({
    ...common,
    src: "/images/md_landing_bg_mobile_version.png",
  });

  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={desktop} sizes="100vw" />
      <source media="(min-width: 640px)" srcSet={tablet} sizes="100vw" />
      <img
        {...mobile}
        alt=""
        fetchPriority="high"
        className="pointer-events-none object-cover select-none landscape:object-fill"
      />
    </picture>
  );
}

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#fdf6eb] px-3 pt-12 pb-[12vh] sm:px-5 [@media(max-height:500px)]:pt-6 [@media(max-height:500px)]:pb-[22vh]">
      <LandingBackground />
      <h1 className="sr-only">MD Developers / Crown Business Centre</h1>
      <div className="relative flex w-full max-w-5xl flex-row items-start justify-center gap-2.5 sm:gap-6 md:gap-10 lg:gap-16">
        <BrandBlock brand={brands[0]} />
        <span
          aria-hidden="true"
          className="mt-[6vw] shrink-0 font-display text-3xl leading-none font-semibold text-charcoal/30 sm:text-5xl md:mt-10 md:text-6xl lg:text-7xl [@media(max-height:500px)]:md:mt-4"
        >
          /
        </span>
        <BrandBlock brand={brands[1]} />
      </div>
    </main>
  );
}
