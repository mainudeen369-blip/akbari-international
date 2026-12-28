import type { Metadata } from "next";
import { site, siteUrl } from "@/data/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export function pageMetadata({
  title,
  description,
  path,
  image = "/og.jpg",
  keywords = [],
}: PageSeo): Metadata {
  const url = `${siteUrl}${path}`;
  const socialTitle =
    path === "/"
      ? `${site.shortName} | Hajj and Umrah Packages from Karnataka`
      : `${title} | ${site.shortName}`;

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    keywords: [
      "Hajj packages 2027",
      "Umrah packages from Bangalore",
      "Hajj packages Mandya",
      "Umrah packages Mysore",
      "Akbari International",
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo-mark.jpg`,
    image: `${siteUrl}/og.jpg`,
    description: `${site.tagline}. Hajj and Umrah packages from Mandya, Bengaluru and Mysuru.`,
    telephone: site.phones.map((phone) => phone.tel),
    sameAs: [site.instagram],
    areaServed: ["Mandya", "Bengaluru", "Mysuru", "Karnataka", "India"],
    address: site.offices.map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: "Karnataka",
      addressCountry: "IN",
    })),
    contactPoint: site.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "kn", "ur", "hi"],
    })),
  };
}
