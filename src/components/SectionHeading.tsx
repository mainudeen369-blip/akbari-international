export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div
      data-reveal
      className={`max-w-3xl ${align === "left" ? "text-left" : "mx-auto text-center"}`}
    >
      <p
        className={`label-glow text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-gold-300" : "text-gold-600"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`heading-glow mt-3 font-display text-4xl sm:text-5xl ${
          light ? "heading-glow-light text-white" : "text-green-900"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-8 ${light ? "text-white/80" : "text-muted"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
