import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Moments from the Haram, Madinah, Hajj camps and the Akbari International community of pilgrims.",
  path: "/gallery",
  image: "/images/hero-kaaba.jpg",
});

const photos = [
  { src: "/images/hero-kaaba.jpg", alt: "Masjid al-Haram at sunset" },
  { src: "/images/hero-madinah.jpg", alt: "Masjid an-Nabawi in Madinah" },
  { src: "/images/hero-hajj.jpg", alt: "Hajj gathering at Arafat" },
  { src: "/images/ramadan-haram.jpg", alt: "Ramadan lights at the Haram" },
  { src: "/images/mina-tents.jpg", alt: "Mina tents during Hajj" },
  { src: "/images/pilgrims-group.jpg", alt: "Pilgrims walking together" },
  { src: "/images/hotel-makkah.jpg", alt: "Hotel stay with a Haram view" },
  { src: "/images/hotel-madinah.jpg", alt: "Hotel near the Prophet's Mosque" },
  { src: "/images/ziyarat-quba.jpg", alt: "Masjid Quba" },
  { src: "/images/taif-ziyarat.jpg", alt: "Taif landscape" },
  { src: "/images/food-buffet.jpg", alt: "Pilgrim buffet meals" },
  { src: "/images/hajj-kit.jpg", alt: "Hajj kit and Zamzam" },
  { src: "/images/hajj-2027-flyer.jpg", alt: "Akbari International Hajj 2027 announcement" },
  { src: "/images/instagram-community.jpg", alt: "A moment from the Akbari International community" },
  { src: "/images/instagram-group.jpg", alt: "Akbari International group travel" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A glimpse of the journey"
        text="Sacred places, group care and the details that make a pilgrimage feel held."
        image="/images/mina-tents.jpg"
        alt="Mina tents during Hajj"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/gallery", label: "Gallery" },
        ]}
      />
      <section className="container-page grid gap-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.src} data-reveal="scale" className="image-zoom overflow-hidden rounded-2xl bg-green-950">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={900}
              height={700}
              className="h-64 w-full object-cover"
            />
            <figcaption className="sr-only">{photo.alt}</figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
