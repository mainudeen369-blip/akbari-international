import { PackageCard } from "@/components/PackageCard";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { umrahPackages } from "@/data/packages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Umrah Packages",
  description:
    "Classic, family and Ramadan Umrah packages from Karnataka with Akbari International. Ask for current dates, hotels and a personal quote.",
  path: "/umrah",
  image: "/images/hero-kaaba.jpg",
  keywords: ["Umrah packages from Bangalore", "Ramadan Umrah 2027"],
});

export default function UmrahPage() {
  return (
    <>
      <PageHero
        eyebrow="Umrah"
        title="Makkah and Madinah, arranged with care"
        text="Tell us your dates, group size and hotel preference. We will confirm a clear Umrah plan from our Karnataka offices."
        image="/images/hero-kaaba.jpg"
        alt="The Kaaba and Masjid al-Haram"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/umrah", label: "Umrah" },
        ]}
      />
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Umrah options"
          title="Choose the journey that fits your family"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {umrahPackages.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Custom Umrah"
              title="Every family travels differently"
              text="Share passport timelines, elder care needs and preferred walking distance to the Haram. We will shape the stay around those details."
            />
          </div>
          <QuoteForm defaultPackage="classic-umrah" />
        </div>
      </section>
    </>
  );
}
