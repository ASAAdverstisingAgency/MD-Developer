type LogoProps = {
  tone?: "light" | "dark";
  compact?: boolean;
};

export default function Logo({ tone = "light", compact = false }: LogoProps) {
  const mark = tone === "light" ? "text-gold" : "text-charcoal";
  const sub = tone === "light" ? "text-gold-soft" : "text-gold";

  return (
    <span className={`inline-flex flex-col leading-none ${mark}`}>
      <span
        className={`font-display font-extrabold tracking-[0.08em] ${
          compact ? "text-[1.45rem]" : "text-[1.7rem]"
        }`}
      >
        MD
      </span>
      <span
        className={`mt-1 font-display text-[0.58rem] font-bold tracking-[0.22em] uppercase ${sub}`}
      >
        Developers
      </span>
    </span>
  );
}
