import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { PackageCard } from "@/components/PackageCard";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/faqs";
import { hajjPackages, umrahPackages } from "@/data/packages";
import { mapsUrl, site, whatsappUrl } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hajj and Umrah Packages",
  description:
    "Book Hajj 2027 with Akbari International. Golden package ₹6,85,000 and Platinum package ₹7,49,000 from Bengaluru, with offices in Mandya, Bengaluru and Mysuru.",
  path: "/",
});

const reasons = [
  {
    title: "Experienced moulvis",
    text: "Spiritual guidance stays with the group from departure through the rites and ziyarat.",
  },
  {
    title: "Bengaluru-style meals",
    text: "Buffet food three times a day, prepared in a familiar style for our pilgrims.",
  },
  {
    title: "Three Karnataka offices",
    text: "Meet us in Mandya, Jayanagar Bengaluru or Udayagiri Mysuru before you travel.",
  },
  {
    title: "WhatsApp support",
    text: "Call 81972 37901 or WhatsApp 80731 99525 for booking questions and updates.",
  },
];

const includes = [
  "Return ticket BLR–JED–BLR",
  "Hajj visa",
  "Experienced moulvis",
  "Makkah / Taif / Madinah ziyarat",
  "5 litre Zamzam",
  "Buffet 3 times, Bengaluru-style food",
  "Laundry",
  "Hajj kit",
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.slice(0, 6).map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Hero />

      <section className="border-y border-gold-500/20 bg-green-900 py-6 text-cream">
        <div className="container-page grid gap-4 text-center sm:grid-cols-3">
          {site.values.map((value) => (
            <p key={value} className="value-pill font-display text-2xl text-gold-300">
              {value}
            </p>
          ))}
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Hajj 2027"
          title="Bookings are now open"
          text="Two shifting Hajj packages from Bengaluru, with the itinerary, hotels and inclusions published for this season. Hurry up! Limited slots."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {hajjPackages.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Umrah"
            title="Journeys for every family"
            text="Umrah dates and hotel categories change through the year. Tell us your window and we will prepare a clear plan."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {umrahPackages.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-20 lg:grid-cols-2">
        <div data-reveal="left" className="image-zoom relative min-h-[420px] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/pilgrims-group.jpg"
            alt="Pilgrims walking together near Masjid al-Haram"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why Akbari"
            title="Every Hajj is our responsibility"
            text="We don't just arrange journeys, we serve dreams. Patience, sincerity and trust guide every booking, briefing and day on the ground."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} data-reveal className="soft-card rounded-2xl border border-gold-500/20 bg-white p-5">
                <h3 className="heading-glow font-display text-2xl text-green-900">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-950 py-20 text-white">
        <div className="container-page">
          <SectionHeading
            light
            eyebrow="Package includes"
            title="What your Hajj journey covers"
            text="The published Hajj 2027 packages include the essentials pilgrims ask for first: flights, visa, guidance, ziyarat, meals and a Hajj kit."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {includes.map((item) => (
              <div
                key={item}
                data-reveal
                className="soft-card rounded-2xl border border-gold-500/25 bg-white/5 px-5 py-6 text-center hover:bg-white/10"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Our offices"
          title="Meet us in Mandya, Bengaluru or Mysuru"
          text="Visit the office closest to you, or start the conversation on WhatsApp."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.offices.map((office) => (
            <article key={office.id} data-reveal className="soft-card rounded-[1.5rem] border border-gold-500/20 bg-white p-6">
              <p className="label-glow text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                {office.role}
              </p>
              <h3 className="heading-glow mt-2 font-display text-3xl text-green-900">{office.city}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{office.address}</p>
              <a
                href={mapsUrl(office.mapsQuery)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex font-semibold text-green-800 transition hover:text-gold-600"
              >
                Open in Google Maps
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Questions"
              title="Clear answers before you book"
              text="If you need a detail that is not listed here, send it on WhatsApp and we will confirm it for your group."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/faqs" className="btn-outline">
                Read all FAQs
              </Link>
              <a
                href={whatsappUrl("Assalamu alaikum, I have a question about Hajj or Umrah.")}
                className="btn-gold"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <FaqList limit={5} />
        </div>
      </section>
    </>
  );
}
