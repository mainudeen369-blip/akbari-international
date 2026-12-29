import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Makkah, Taif and Madinah Ziyarat",
  description:
    "Guided ziyarat of Makkah, Taif and Madinah with Akbari International, included in Hajj 2027 packages and available with Umrah journeys.",
  path: "/ziyarat",
  image: "/images/ziyarat-quba.jpg",
});

const places = [
  {
    title: "Makkah",
    image: "/images/ziyarat-makkah.jpg",
    alt: "Mountains around Makkah",
    text: "Visit historic places around the Haram with a briefing before each stop.",
  },
  {
    title: "Taif",
    image: "/images/taif-ziyarat.jpg",
    alt: "Taif highlands",
    text: "Taif ziyarat is included in our published Hajj 2027 packages.",
  },
  {
    title: "Madinah",
    image: "/images/ziyarat-quba.jpg",
    alt: "Masjid Quba in Madinah",
    text: "Masjid Quba, Uhud and other blessed sites, guided with care and time for prayer.",
  },
];

export default function ZiyaratPage() {
  return (
    <>
      <PageHero
        eyebrow="Ziyarat"
        title="Walk the blessed places with guidance"
        text="Makkah, Taif and Madinah ziyarat are part of our Hajj packages, and can be included in your Umrah plan."
        image="/images/ziyarat-makkah.jpg"
        alt="Historic landscape around Makkah"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/ziyarat", label: "Ziyarat" },
        ]}
      />
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Sacred visits"
          title="Three cities, one guided journey"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {places.map((place) => (
            <article key={place.title} data-reveal className="card-lift overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="image-zoom relative h-52">
                <Image src={place.image} alt={place.alt} fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-5">
                <h2 className="heading-glow font-display text-3xl text-green-900">{place.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted">{place.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-page max-w-xl">
          <QuoteForm defaultPackage="makkah-madinah-ziyarat" />
        </div>
      </section>
    </>
  );
}
