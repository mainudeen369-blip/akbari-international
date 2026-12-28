import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#07261a",
    icons: [
      {
        src: "/images/logo-mark.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
