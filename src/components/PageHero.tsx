import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  alt,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-green-950 py-24 text-white">
      <Image src={image} alt={alt} fill className="object-cover" priority sizes="100vw" />
      <div className="absolute inset-0 bg-green-950/70" />
      <div className="container-page relative max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-white/85">{text}</p>
      </div>
    </section>
  );
}
