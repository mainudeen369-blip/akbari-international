import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Akbari International Tours and Travels handles enquiry details shared by phone, WhatsApp or this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text="We collect only what we need to respond to your Hajj or Umrah enquiry."
        image="/images/hero-madinah.jpg"
        alt="Madinah"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/privacy", label: "Privacy Policy" },
        ]}
      />
      <article className="container-page max-w-3xl space-y-5 py-16 text-base leading-8 text-muted">
        <p>
          {site.name} uses the details you share — name, phone number, city,
          travel dates and package interest — to reply to your enquiry and to
          prepare a booking if you choose to proceed.
        </p>
        <p>
          Enquiry forms on this website open WhatsApp with your message. WhatsApp
          and your phone carrier process that message under their own policies.
        </p>
        <p>
          We do not sell personal information. We share details with airlines,
          hotels, visa processors and Saudi authorities only when needed to
          arrange your journey.
        </p>
        <p>
          To update or delete enquiry details, call {site.phones[0].display} or
          WhatsApp {site.phones[1].display}.
        </p>
      </article>
    </>
  );
}
