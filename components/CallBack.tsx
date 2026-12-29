import Image from "next/image";
import ArrowRightIcon from "@/components/ArrowRightIcon";
import { site } from "@/lib/site";

const reraRows = [
  { label: "RERA No.", value: site.rera },
  { label: "Project", value: site.projectName },
  { label: "Developer", value: site.name },
  { label: "GST No.", value: site.gst },
];

export default function CallBack() {
  return (
    <section id="callback" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="site-shell">
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          <div className="flex h-full flex-col rounded-2xl bg-offwhite px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-1 flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[1.7rem] font-semibold tracking-[-0.02em] text-charcoal sm:text-[1.9rem]">
                  RERA Details
                </h2>
                <dl className="mt-5">
                  {reraRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-4 border-b border-charcoal/10 py-3.5 last:border-b-0 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                    >
                      <dt className="type-btn text-charcoal">{row.label}</dt>
                      <dd className="type-body break-words text-charcoal/50">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex shrink-0 flex-col items-center">
                <Image
                  src="/images/rera-qr.png"
                  alt="QR code for Chhattisgarh RERA"
                  width={151}
                  height={148}
                  className="h-auto w-[168px] bg-white p-2"
                />
                <p className="mt-3 font-display text-[0.72rem] font-bold tracking-[0.18em] text-charcoal/70 uppercase">
                  Scan QR
                </p>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-charcoal/10 bg-cream lg:min-h-full">
            <iframe
              src={site.mapsEmbedUrl}
              title="Crown Business Centre on Google Maps"
              className="block h-full min-h-[320px] w-full border-0 lg:min-h-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <aside className="mt-4 flex min-h-[220px] flex-col gap-8 rounded-2xl border border-charcoal/10 bg-cream p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex min-h-[156px] flex-col justify-between">
            <div>
              <p className="type-label">Location</p>
              <h3 className="type-card mt-3">{site.projectName}</h3>
              <p className="type-body mt-3 max-w-2xl text-charcoal/75">{site.address}</p>
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-btn mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-charcoal px-4 py-2 text-white transition hover:bg-charcoal/90"
            >
              Open in Maps
              <ArrowRightIcon className="text-[0.75rem]" />
            </a>
          </div>
          <Image
            src="/images/Crown logo.webp"
            alt="Crown Business Centre"
            width={2533}
            height={1201}
            sizes="(max-width: 640px) 200px, 240px"
            className="h-auto w-[200px] shrink-0 self-center sm:mr-2 sm:w-[240px]"
          />
        </aside>
      </div>
    </section>
  );
}
