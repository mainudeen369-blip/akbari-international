import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={site.name}>
      <Image
        src="/images/logo-mark.jpg"
        alt=""
        width={52}
        height={52}
        className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-500/70"
        priority
      />
      <span className="leading-tight">
        <span
          className={`block font-display text-xl tracking-wide ${light ? "text-white" : "text-green-900"}`}
        >
          Akbari International
        </span>
        <span
          className={`block text-[11px] uppercase tracking-[0.18em] ${light ? "text-gold-300" : "text-gold-600"}`}
        >
          Tours and Travels
        </span>
      </span>
    </Link>
  );
}
