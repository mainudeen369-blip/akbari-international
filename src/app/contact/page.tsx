import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { mapsUrl, site, whatsappUrl } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Akbari International Tours and Travels in Mandya, Bengaluru or Mysuru. Call +91 81972 37901 or WhatsApp +91 80731 99525.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak with our team"
        text="Call, WhatsApp or visit the office closest to you. Hajj 2027 bookings are open."
        image="/images/flight-journey.jpg"
        alt="Sunrise above the clouds on a journey"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
      />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div data-reveal className="soft-card rounded-[1.5rem] bg-white p-6">
            <h2 className="heading-glow font-display text-3xl text-green-900">Phone and WhatsApp</h2>
            <p className="mt-3">
              <a href={`tel:${site.phones[0].tel}`} className="font-semibold text-green-800">
                {site.phones[0].display}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={whatsappUrl("Assalamu alaikum, I would like to enquire.")}
                className="font-semibold text-green-800"
              >
                WhatsApp {site.phones[1].display}
              </a>
            </p>
            <p className="mt-4 text-sm text-muted">
              Instagram:{" "}
              <a href={site.instagram} target="_blank" rel="noreferrer">
                {site.instagramHandle}
              </a>
            </p>
          </div>
          {site.offices.map((office) => (
            <article key={office.id} data-reveal className="soft-card rounded-[1.5rem] bg-white p-6">
              <p className="label-glow text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                {office.role}
              </p>
              <h2 className="heading-glow mt-2 font-display text-3xl text-green-900">{office.city}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{office.address}</p>
              <a
                href={mapsUrl(office.mapsQuery)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex font-semibold text-green-800"
              >
                Open in Google Maps
              </a>
            </article>
          ))}
        </div>
        <QuoteForm />
      </section>
    </>
  );
}
