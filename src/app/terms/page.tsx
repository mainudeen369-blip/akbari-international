import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Booking terms for Hajj and Umrah packages offered by Akbari International Tours and Travels.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text="Package prices, hotels and seats are confirmed in writing at the time of booking."
        image="/images/hero-hajj.jpg"
        alt="Hajj"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/terms", label: "Terms of Service" },
        ]}
      />
      <article className="container-page max-w-3xl space-y-5 py-16 text-base leading-8 text-muted">
        <p>
          Information on this website describes current Hajj 2027 packages and
          Umrah options offered by {site.name}. Hotel names listed as “or
          similar” may be substituted with a property of comparable standard if
          inventory changes.
        </p>
        <p>
          A booking is confirmed only after our team accepts it and the agreed
          amount is received. Airline, visa and hotel rules apply in addition to
          our own terms, and will be explained before you pay.
        </p>
        <p>
          Published prices are per person unless we state otherwise. Final cost
          can change with room type, departure city, visa fees and government
          charges.
        </p>
        <p>
          For cancellation, refund or date-change questions, contact us on{" "}
          {site.phones[0].display} or WhatsApp {site.phones[1].display} before
          you travel.
        </p>
      </article>
    </>
  );
}
