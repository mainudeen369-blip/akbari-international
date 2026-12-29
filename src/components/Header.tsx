"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site, whatsappUrl } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-[70] isolate bg-cream-50">
      <div className="bg-green-950 text-cream">
        <div className="container-page flex items-center justify-between gap-2 py-2 text-xs sm:text-sm">
          <div className="flex items-center gap-x-3 sm:gap-x-4">
            <a href={`tel:${site.phones[0].tel}`} className="header-chip">
              {site.phones[0].display}
            </a>
            <a
              href={whatsappUrl("Assalamu alaikum, I would like to enquire about Hajj or Umrah.")}
              className="header-chip"
            >
              <span className="sm:hidden">{site.phones[1].display}</span>
              <span className="hidden sm:inline">WhatsApp {site.phones[1].display}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="label-glow hidden text-gold-300 sm:inline-flex">{site.tagline}</span>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="header-chip hidden sm:inline"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="header-main border-b border-gold-500/20 bg-cream-50">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <Logo />
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link whitespace-nowrap text-sm font-semibold tracking-wide ${
                    active ? "is-active text-gold-600" : "text-green-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-gold hidden whitespace-nowrap md:inline-flex">
              Book Now
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-green-800/20 transition hover:border-gold-500 hover:bg-cream xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">Toggle menu</span>
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 bg-green-900" />
                <span className="block h-0.5 w-5 bg-green-900" />
                <span className="block h-0.5 w-5 bg-green-900" />
              </span>
            </button>
          </div>
        </div>
        {open ? (
          <nav
            id="mobile-nav"
            className="container-page grid gap-2 border-t border-gold-500/20 py-4 xl:hidden"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-link rounded-xl px-3 py-2 font-semibold text-green-900"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-gold mt-2" onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
