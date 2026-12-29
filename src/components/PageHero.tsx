import Image from "next/image";
import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  alt,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-green-950 py-24 text-white">
      <Image
        src={image}
        alt={alt}
        fill
        className="hero-kenburns object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/80 via-green-950/55 to-green-950/35" />
      <div className="container-page relative max-w-3xl">
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/75">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  {index === crumbs.length - 1 ? (
                    <span className="text-gold-300">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href} className="transition hover:text-gold-300">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <p className="label-glow text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
          {eyebrow}
        </p>
        <h1 className="heading-glow heading-glow-light hero-copy mt-4 font-display text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-white/85">{text}</p>
      </div>
    </section>
  );
}
