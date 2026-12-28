export type PackageKind = "hajj" | "umrah" | "ramadan" | "ziyarat";

export type TravelPackage = {
  slug: string;
  kind: PackageKind;
  name: string;
  shortName: string;
  eyebrow: string;
  summary: string;
  duration: string;
  departure: string;
  price?: number;
  priceNote: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  highlights: string[];
  itinerary: { title: string; detail: string }[];
  includes: string[];
  hotels?: string[];
};

export const sharedHajjIncludes = [
  "Return ticket Bengaluru to Jeddah to Bengaluru",
  "Hajj visa",
  "Experienced moulvis throughout the journey",
  "Makkah, Taif and Madinah ziyarat",
  "5 litre Zamzam",
  "Buffet meals three times a day, Bengaluru-style food",
  "Laundry",
  "Hajj kit",
];

export const packages: TravelPackage[] = [
  {
    slug: "akbari-golden-hajj-2027",
    kind: "hajj",
    name: "Akbari Golden Hajj Package 2027",
    shortName: "Akbari Golden",
    eyebrow: "Hajj 2027 · Shifting",
    summary:
      "A complete shifting Hajj 2027 journey from Bengaluru with guided rites, ziyarat, Bengaluru-style meals and carefully chosen stays in Makkah and Madinah.",
    duration: "Full Hajj season itinerary",
    departure: "Bengaluru (BLR)",
    price: 685000,
    priceNote: "per person",
    featured: true,
    image: "/images/hero-hajj.jpg",
    imageAlt: "Pilgrims gathered on the plains of Arafat during Hajj",
    highlights: [
      "Shifting Hajj package",
      "JW Marriott or similar in Makkah",
      "Diyar Salam or similar in Madinah",
      "Return flights from Bengaluru",
    ],
    itinerary: [
      {
        title: "4 nights / 5 days — Aziziyah / Batha Quraish",
        detail: "Arrival stay in Makkah before the Hajj days begin.",
      },
      {
        title: "5 days Hajj — C Category Zone 5 Mina",
        detail: "The sacred days of Hajj with group guidance and support.",
      },
      {
        title: "4 nights / 5 days — Aziziyah / Batha Quraish",
        detail: "Return to Makkah after the Hajj rites.",
      },
      {
        title: "12 nights — JW Marriott or similar",
        detail: "Comfortable Makkah stay for worship and rest.",
      },
      {
        title: "9 nights / 10 days Madinah — Diyar Salam or similar",
        detail: "Time in Madinah with ziyarat and prayers at Masjid an-Nabawi.",
      },
    ],
    includes: sharedHajjIncludes,
    hotels: ["JW Marriott or similar", "Diyar Salam or similar"],
  },
  {
    slug: "akbari-platinum-hajj-2027",
    kind: "hajj",
    name: "Akbari Platinum Hajj Package 2027",
    shortName: "Akbari Platinum",
    eyebrow: "Hajj 2027 · Shifting",
    summary:
      "Our premium shifting Hajj 2027 package with elevated hotel stays, including Mövenpick or similar with Hilton, and Pullman Zamzam in Madinah.",
    duration: "Full Hajj season itinerary",
    departure: "Bengaluru (BLR)",
    price: 749000,
    priceNote: "per person",
    featured: true,
    image: "/images/hotel-makkah.jpg",
    imageAlt: "Luxury hotel room with a view towards Masjid al-Haram",
    highlights: [
      "Shifting Hajj package",
      "Mövenpick or similar, with Hilton",
      "Pullman Zamzam in Madinah",
      "Return flights from Bengaluru",
    ],
    itinerary: [
      {
        title: "4 nights / 5 days — Aziziyah / Batha Quraish",
        detail: "Arrival stay in Makkah before the Hajj days begin.",
      },
      {
        title: "5 days Hajj — C Category Zone 5 Mina",
        detail: "The sacred days of Hajj with group guidance and support.",
      },
      {
        title: "4 nights / 5 days — Aziziyah / Batha Quraish",
        detail: "Return to Makkah after the Hajj rites.",
      },
      {
        title: "12 nights — Mövenpick or similar, with Hilton",
        detail: "Premium Makkah stay for a more restful pilgrimage.",
      },
      {
        title: "9 nights / 10 days Madinah — Pullman Zamzam",
        detail: "Madinah stay close to the Prophet's Mosque.",
      },
    ],
    includes: sharedHajjIncludes,
    hotels: ["Mövenpick or similar + Hilton", "Pullman Zamzam"],
  },
  {
    slug: "classic-umrah",
    kind: "umrah",
    name: "Classic Umrah Package",
    shortName: "Classic Umrah",
    eyebrow: "Umrah · Year round",
    summary:
      "A guided Umrah from Karnataka with visa support, Makkah and Madinah stays, ziyarat and a group leader. Dates and hotel category are confirmed with you.",
    duration: "Typically 10 to 15 days",
    departure: "Bengaluru / Karnataka",
    priceNote: "Price on request",
    image: "/images/hero-kaaba.jpg",
    imageAlt: "Masjid al-Haram and the Kaaba at golden hour",
    highlights: [
      "Umrah visa assistance",
      "Makkah and Madinah stays",
      "Group moulvi guidance",
      "Ziyarat in both holy cities",
    ],
    itinerary: [
      {
        title: "Departure from Karnataka",
        detail: "Travel briefing, documents and group coordination before you fly.",
      },
      {
        title: "Makkah stay and Umrah",
        detail: "Perform Umrah with guidance, then worship at Masjid al-Haram.",
      },
      {
        title: "Madinah stay",
        detail: "Prayers at Masjid an-Nabawi and ziyarat of blessed sites.",
      },
    ],
    includes: [
      "Umrah visa assistance",
      "Hotel stay in Makkah and Madinah",
      "Airport and intercity transfers",
      "Experienced group guidance",
      "Makkah and Madinah ziyarat",
      "Support from our Mandya, Bengaluru and Mysuru offices",
    ],
  },
  {
    slug: "family-umrah",
    kind: "umrah",
    name: "Family Umrah Package",
    shortName: "Family Umrah",
    eyebrow: "Umrah · Families",
    summary:
      "A calmer Umrah plan for parents, elders and children, with rooming, pacing and on-ground care arranged around your family.",
    duration: "Flexible, typically 12 to 16 days",
    departure: "Bengaluru / Karnataka",
    priceNote: "Price on request",
    image: "/images/family-umrah.jpg",
    imageAlt: "A family preparing together for an Umrah journey",
    highlights: [
      "Family rooming options",
      "Elder-friendly pacing",
      "Dedicated WhatsApp support",
      "Custom dates",
    ],
    itinerary: [
      {
        title: "Family consultation",
        detail: "We plan rooms, walking distances and daily rhythm around your family.",
      },
      {
        title: "Makkah with care",
        detail: "Umrah guidance with extra support for elders and children.",
      },
      {
        title: "Madinah together",
        detail: "A quieter stay for prayer, rest and ziyarat as a family.",
      },
    ],
    includes: [
      "Umrah visa assistance",
      "Family hotel arrangements",
      "Private or group transfers as required",
      "Guidance for first-time pilgrims",
      "Ziyarat in Makkah and Madinah",
    ],
  },
  {
    slug: "ramadan-umrah-2027",
    kind: "ramadan",
    name: "Ramadan Umrah Package 2027",
    shortName: "Ramadan Umrah",
    eyebrow: "Ramadan 2027",
    summary:
      "Spend the blessed nights of Ramadan in Makkah and Madinah. Choose first half, second half, or a longer stay, and we will confirm the current plan with you.",
    duration: "First half, second half or full month",
    departure: "Bengaluru / Karnataka",
    priceNote: "Price on request",
    featured: true,
    image: "/images/ramadan-haram.jpg",
    imageAlt: "Masjid al-Haram illuminated during Ramadan",
    highlights: [
      "Ramadan worship in the Haram",
      "Suhoor and iftar planning",
      "Flexible stay lengths",
      "Group guidance",
    ],
    itinerary: [
      {
        title: "Arrive in Makkah",
        detail: "Settle in, perform Umrah and begin Ramadan prayers.",
      },
      {
        title: "Nights of worship",
        detail: "Taraweeh, iftar and rest arranged around the Haram schedule.",
      },
      {
        title: "Madinah stay",
        detail: "Close the journey with prayers and ziyarat in Madinah.",
      },
    ],
    includes: [
      "Umrah visa assistance",
      "Hotel stay in Makkah and Madinah",
      "Meal planning for suhoor and iftar",
      "Group guidance",
      "Ziyarat",
    ],
  },
  {
    slug: "makkah-madinah-ziyarat",
    kind: "ziyarat",
    name: "Makkah, Taif and Madinah Ziyarat",
    shortName: "Ziyarat Tour",
    eyebrow: "Ziyarat",
    summary:
      "Visit the blessed places of Makkah, Taif and Madinah with a knowledgeable guide, included with our Hajj packages and available with Umrah journeys.",
    duration: "As part of Hajj or Umrah",
    departure: "Makkah and Madinah",
    priceNote: "Included with Hajj packages",
    image: "/images/ziyarat-quba.jpg",
    imageAlt: "Masjid Quba in Madinah",
    highlights: [
      "Makkah ziyarat",
      "Taif visit",
      "Madinah ziyarat",
      "Guided by experienced moulvis",
    ],
    itinerary: [
      {
        title: "Makkah",
        detail: "Historic sites around the Haram, including Jabal al-Nour surroundings.",
      },
      {
        title: "Taif",
        detail: "A visit to Taif as listed in our Hajj package inclusions.",
      },
      {
        title: "Madinah",
        detail: "Masjid Quba, Uhud and other blessed places with guidance.",
      },
    ],
    includes: [
      "Guided ziyarat",
      "Transport during the tour",
      "Spiritual briefing before each visit",
    ],
  },
];

export const hajjPackages = packages.filter((item) => item.kind === "hajj");
export const umrahPackages = packages.filter(
  (item) => item.kind === "umrah" || item.kind === "ramadan",
);

export function getPackage(slug: string) {
  return packages.find((item) => item.slug === slug);
}

export const packageOptions = packages.map((item) => ({
  value: item.slug,
  label: item.name,
}));
