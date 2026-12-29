import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { formatInr, siteUrl } from "@/data/site";
import { getPackage, hajjPackages } from "@/data/packages";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return hajjPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getPackage(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.name,
    description: item.summary,
    path: `/hajj/${item.slug}`,
    image: item.image,
  });
}

export default async function HajjDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getPackage(slug);
  if (!item || item.kind !== "hajj") notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Hajj 2027", path: "/hajj" },
          { name: item.name, path: `/hajj/${item.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: item.name,
          description: item.summary,
          image: `${siteUrl}${item.image}`,
          brand: "Akbari International Tours and Travels",
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: item.price,
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/hajj/${item.slug}`,
          },
        }}
      />
      <PageHero
        eyebrow={item.eyebrow}
        title={item.name}
        text={item.summary}
        image={item.image}
        alt={item.imageAlt}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/hajj", label: "Hajj 2027" },
          { href: `/hajj/${item.slug}`, label: item.shortName },
        ]}
      />
      <section className="container-page grid gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-gold-600">{item.priceNote}</p>
          <p className="heading-glow font-display text-5xl text-green-900">
            {item.price ? formatInr(item.price) : "Enquire"}
          </p>
          <p className="mt-2 text-muted">Departure: {item.departure}</p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">
            Hurry up! Limited slots
          </p>
          {item.hotels ? (
            <p className="mt-3 text-sm leading-7 text-muted">
              Hotels: {item.hotels.join(" · ")}
            </p>
          ) : null}
          <h2 className="heading-glow mt-10 font-display text-4xl text-green-900">Itinerary</h2>
          <ol className="mt-6 space-y-4">
            {item.itinerary.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-gold-500/20 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-600">
                  Step {index + 1}
                </p>
                <h3 className="heading-glow mt-1 text-lg font-semibold text-green-900 sm:text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
          <h2 className="heading-glow mt-10 font-display text-4xl text-green-900">Package includes</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {item.includes.map((include) => (
              <li key={include} className="rounded-xl bg-cream px-4 py-3 text-sm text-green-900">
                {include}
              </li>
            ))}
          </ul>
        </div>
        <QuoteForm defaultPackage={item.slug} />
      </section>
    </>
  );
}
