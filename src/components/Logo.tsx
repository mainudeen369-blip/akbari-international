import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="logo-lockup flex items-center gap-3" aria-label={site.name}>
      <Image
        src="/images/logo-mark.jpg"
        alt=""
        width={56}
        height={56}
        className="logo-mark h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-gold-500/70 sm:h-14 sm:w-14"
        priority
      />
      <span className="min-w-0 leading-tight">
        <span
          className={`logo-title block whitespace-nowrap font-display text-base leading-none tracking-wide transition-colors sm:text-xl ${light ? "text-white" : "text-green-900"}`}
        >
          Akbari International
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[10px] uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.18em] ${light ? "text-gold-300" : "text-gold-600"}`}
        >
          Tours and Travels
        </span>
      </span>
    </Link>
  );
}
