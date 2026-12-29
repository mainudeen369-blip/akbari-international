import Image from "next/image";
import Link from "next/link";
import { formatInr } from "@/data/site";
import type { TravelPackage } from "@/data/packages";

export function PackageCard({ item }: { item: TravelPackage }) {
  const href =
    item.kind === "hajj"
      ? `/hajj/${item.slug}`
      : item.kind === "ziyarat"
        ? "/ziyarat"
        : `/umrah/${item.slug}`;

  return (
    <article
      data-reveal="scale"
      className="card-lift group overflow-hidden rounded-[1.5rem] border border-gold-500/20 bg-white shadow-sm"
    >
      <div className="image-zoom relative h-56">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-green-950/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300 transition group-hover:bg-gold-500 group-hover:text-green-950">
          {item.eyebrow}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="heading-glow font-display text-3xl text-green-900">{item.shortName}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
        </div>
        <ul className="space-y-1 text-sm text-green-900">
          {item.highlights.slice(0, 3).map((highlight) => (
            <li key={highlight}>• {highlight}</li>
          ))}
        </ul>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">{item.priceNote}</p>
            <p className="font-display text-3xl text-green-800">
              {item.price ? formatInr(item.price) : "Enquire"}
            </p>
          </div>
          <Link href={href} className="btn-gold">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
