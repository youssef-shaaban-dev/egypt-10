interface SectionHeadingProps {
  kicker?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  lead,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      {kicker && (
        <div
          className={`mb-4 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
        >
          <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            {kicker}
          </span>
          {isCenter && (
            <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
          )}
        </div>
      )}

      <h2
        className={`font-serif text-3xl font-light leading-[1.12] tracking-[-0.01em] sm:text-4xl lg:text-[2.85rem] ${
          isLight ? "text-ivory" : "text-nile"
        }`}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={`mt-5 text-base font-light leading-relaxed sm:text-[17px] ${
            isLight ? "text-ivory/80" : "text-muted"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
