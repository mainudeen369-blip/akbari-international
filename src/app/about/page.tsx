import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Akbari International Tours and Travels serves Hajj and Umrah pilgrims from Mandya, Bengaluru and Mysuru with patience, sincerity and trust.",
  path: "/about",
  image: "/images/pilgrims-group.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Akbari International"
        title="Your trust, our commitment"
        text="Alhamdulillah, we serve the guests of Allah with love, care and responsibility from our offices in Mandya, Bengaluru and Mysuru."
        image="/images/pilgrims-group.jpg"
        alt="Pilgrims with a group leader near the Kaaba"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
      />
      <section className="container-page grid items-center gap-10 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Our promise"
            title={site.tagline}
            text={site.promise}
          />
          <p className="mt-6 text-base leading-8 text-muted">
            Akbari International Tours and Travels is a Karnataka Hajj and Umrah
            team. We plan the practical details of the journey so pilgrims can
            keep their attention on worship: flights, visas, hotels, meals,
            ziyarat and on-ground guidance.
          </p>
          <p className="mt-4 text-base leading-8 text-muted">
            Families meet us in person at the Mandya head office, the Bengaluru
            office in Jayanagar, or the Mysuru office in Udayagiri. WhatsApp
            support is available on +91 80731 99525.
          </p>
        </div>
        <div data-reveal="right" className="image-zoom relative min-h-[380px] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/hero-madinah.jpg"
            alt="The Prophet's Mosque in Madinah"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {site.values.map((value) => (
            <article key={value} data-reveal className="soft-card rounded-[1.5rem] bg-white p-8 text-center">
              <h2 className="heading-glow font-display text-4xl text-green-900">{value}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {value === "Patience"
                  ? "We take time to explain the itinerary, documents and daily rhythm of the journey."
                  : value === "Sincerity"
                    ? "Package details, hotel names and inclusions are shared clearly before you book."
                    : "From the first call to the return flight, we treat every pilgrim as a guest of Allah."}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
