function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "Akbari International Tours and Travels",
  shortName: "Akbari International",
  legalName: "Akbari International Tours and Travels",
  tagline: "Every Hajj Is Our Responsibility",
  promise: "We don't just arrange journeys, we serve dreams.",
  values: ["Patience", "Sincerity", "Trust"] as const,
  motto: "Your Trust, Our Commitment.",
  limitedSlots: "Hurry up! Limited slots",
  blessing:
    "Alhamdulillah, serving the guests of Allah with love, care and responsibility.",
  instagram: "https://www.instagram.com/akbariinternational/",
  instagramHandle: "@akbariinternational",
  phones: [
    {
      label: "Call",
      display: "+91 81972 37901",
      tel: "+918197237901",
      whatsapp: false,
    },
    {
      label: "WhatsApp",
      display: "+91 80731 99525",
      tel: "+918073199525",
      whatsapp: true,
    },
  ],
  whatsappNumber: "918073199525",
  primaryPhone: "+918197237901",
  offices: [
    {
      id: "mandya",
      city: "Mandya",
      role: "Head Office",
      address:
        "VV Layout Main Road, Yattagadahalli, Gautham Badavane, Mandya, Karnataka",
      mapsQuery:
        "VV Layout Main Road Yattagadahalli Gautham Badavane Mandya Karnataka",
    },
    {
      id: "bangalore",
      city: "Bengaluru",
      role: "Bangalore Office",
      address:
        "Al Fittiah Mandi Majlis, 2nd Floor, 30th Cross Road, Tilak Nagar Main Road, 4th F Block East, Jayanagar, Bengaluru, Karnataka",
      mapsQuery:
        "Al Fittiah Mandi Majlis 30th Cross Road Tilak Nagar Jayanagar Bengaluru",
    },
    {
      id: "mysore",
      city: "Mysuru",
      role: "Mysore Office",
      address:
        "Udaan Academy, Mahadevapura Main Road, Shantinagara North, Udayagiri, Mysuru, Karnataka",
      mapsQuery:
        "Udaan Academy Mahadevapura Main Road Shantinagara North Udayagiri Mysuru",
    },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/hajj", label: "Hajj 2027" },
  { href: "/umrah", label: "Umrah" },
  { href: "/ziyarat", label: "Ziyarat" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
