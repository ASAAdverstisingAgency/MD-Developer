import Image from "next/image";
import ArrowRightIcon from "@/components/ArrowRightIcon";
import { site } from "@/lib/site";

export default function Overview() {
  return (
    <section id="overview" className="relative scroll-mt-24 overflow-hidden bg-[#fdf6eb]">
      <div className="grid lg:min-h-[560px] lg:grid-cols-2">
        <div className="flex items-center bg-[#fdf6eb]">
          <div className="w-full py-16 pr-5 pl-[var(--content-inset)] sm:pr-10 lg:py-24 lg:pr-20">
            <p className="type-label">Overview</p>
            <h2 className="type-section mt-4 max-w-md">More Than A Destination.</h2>
            <p className="type-body mt-5 max-w-md text-charcoal/75">
              A vision by MD Developers, {site.projectName} brings together
              retail, modern offices and lifestyle experiences in a dynamic
              destination for business and urban living in Raipur.
            </p>
            <a
              href={site.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-btn mt-8 inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-white transition hover:bg-charcoal/90"
            >
              Know More
              <ArrowRightIcon className="text-[0.8rem]" />
            </a>
          </div>
        </div>

        <div className="relative min-h-[320px] bg-[#e4dccf] sm:min-h-[420px] lg:min-h-full">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/MN-RAIPUR-MAIN.jpg"
              alt="Crown Business Centre"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute top-0 left-1/2 z-10 h-[8.25rem] w-[8.25rem] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:left-0">
            <Image
              src="/images/ICON.png"
              alt="MD Developers"
              width={496}
              height={496}
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
