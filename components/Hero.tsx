import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-auto lg:min-h-[calc(100vh-78px)]">
      <h1 className="sr-only">Land to Landmark</h1>
      <Image
        src="/images/1920x1080 Website.webp"
        alt="MD Developers — Land to Landmark"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
    </section>
  );
}
