import Link from "next/link";
import { navLinks, site, whatsappUrl } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-green-950 text-cream">
      <div className="gold-line" />
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-sm leading-7 text-cream/80">
            {site.promise} {site.tagline}. Serving pilgrims from Mandya,
            Bengaluru and Mysuru.
          </p>
          <p className="text-sm text-gold-300">{site.motto}</p>
        </div>
        <div>
          <h2 className="heading-glow heading-glow-light font-display text-2xl text-gold-300">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="footer-link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="footer-link">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="heading-glow heading-glow-light font-display text-2xl text-gold-300">Packages</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/hajj/akbari-golden-hajj-2027" className="footer-link">
                Akbari Golden Hajj 2027
              </Link>
            </li>
            <li>
              <Link href="/hajj/akbari-platinum-hajj-2027" className="footer-link">
                Akbari Platinum Hajj 2027
              </Link>
            </li>
            <li>
              <Link href="/umrah/classic-umrah" className="footer-link">
                Classic Umrah
              </Link>
            </li>
            <li>
              <Link href="/umrah/family-umrah" className="footer-link">
                Family Umrah
              </Link>
            </li>
            <li>
              <Link href="/umrah/ramadan-umrah-2027" className="footer-link">
                Ramadan Umrah 2027
              </Link>
            </li>
            <li>
              <Link href="/ziyarat" className="footer-link">
                Makkah, Taif and Madinah Ziyarat
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="heading-glow heading-glow-light font-display text-2xl text-gold-300">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/85">
            <li>
              <a href={`tel:${site.phones[0].tel}`} className="footer-link">
                {site.phones[0].display}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl("Assalamu alaikum, I would like to enquire.")}
                className="footer-link"
              >
                WhatsApp {site.phones[1].display}
              </a>
            </li>
            {site.offices.map((office) => (
              <li key={office.id}>
                <strong className="text-gold-300">{office.role}:</strong>{" "}
                {office.address}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Patience · Sincerity · Trust</p>
        </div>
      </div>
    </footer>
  );
}
