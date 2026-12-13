import { areas, areaSlug } from "./data/areas";
import { serviceSlugs } from "./data/services";

const baseUrl = "https://www.shivampackers.com";

export default function sitemap() {
  const staticRoutes = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/house-shifting`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/office-relocation`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/packing-services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/domestic-moving`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/bike-transportation`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/car-transportation`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/sharing-loading`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gallery`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const areaRoutes = [];
  for (const slug of serviceSlugs) {
    if (slug === "sharing-loading") continue;

    for (const area of areas) {
      areaRoutes.push({
        url: `${baseUrl}/${slug}/${areaSlug(area)}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return [...staticRoutes, ...areaRoutes];
}
