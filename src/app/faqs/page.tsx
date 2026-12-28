import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQs",
  description:
    "Answers about Akbari International Hajj 2027 packages, Umrah bookings, offices in Mandya, Bengaluru and Mysuru, and how to request a quote.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQs"
        title="Questions pilgrims ask us first"
        text="Clear answers on packages, inclusions, offices and booking. For anything personal to your family, call or WhatsApp us."
        image="/images/hero-madinah.jpg"
        alt="Masjid an-Nabawi"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/faqs", label: "FAQs" },
        ]}
      />
      <section className="container-page max-w-3xl py-16">
        <FaqList />
      </section>
    </>
  );
}
