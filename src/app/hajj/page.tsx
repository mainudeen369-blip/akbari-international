import { PackageCard } from "@/components/PackageCard";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { hajjPackages, sharedHajjIncludes } from "@/data/packages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hajj Packages 2027",
  description:
    "Hajj 2027 bookings are open. Compare Akbari Golden at ₹6,85,000 and Akbari Platinum at ₹7,49,000, both shifting packages from Bengaluru.",
  path: "/hajj",
  image: "/images/hero-hajj.jpg",
  keywords: ["Hajj 2027 from Bangalore", "shifting Hajj package"],
});

export default function HajjPage() {
  return (
    <>
      <PageHero
        eyebrow="Hajj 2027"
        title="Bookings are now open"
        text="Choose Akbari Golden or Akbari Platinum. Both are shifting packages with return flights from Bengaluru, ziyarat, meals and experienced moulvis. Hurry up! Limited slots."
        image="/images/hero-hajj.jpg"
        alt="Pilgrims on the plains of Arafat"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/hajj", label: "Hajj 2027" },
        ]}
      />
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Compare packages"
          title="Golden and Platinum Hajj 2027"
          text="The sacred itinerary is shared. The difference is the hotel standard in Makkah and Madinah."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {hajjPackages.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Inclusions"
              title="Shared Hajj package includes"
            />
            <ul className="mt-8 grid gap-3">
              {sharedHajjIncludes.map((item) => (
                <li key={item} className="soft-card rounded-2xl bg-white px-5 py-4 text-green-900">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm defaultPackage="akbari-golden-hajj-2027" />
        </div>
      </section>
    </>
  );
}
