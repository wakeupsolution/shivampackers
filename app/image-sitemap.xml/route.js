import { readdir } from "node:fs/promises";
import path from "node:path";
import { areas, areaSlug } from "../data/areas";
import { getGalleryImages } from "../lib/gallery";

export const dynamic = "force-dynamic";

const baseUrl = "https://www.shivampackers.com";
const imageExtensions = new Set([".webp", ".jpeg", ".webp", ".webp", ".avif", ".gif", ".svg"]);

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function pageForImage(filename) {
  if (filename.startsWith("house-shifting")) {
    return ["/", "/services/house-shifting"];
  }
  if (filename.startsWith("office-relocation")) {
    return ["/", "/services/office-relocation"];
  }
  if (filename.startsWith("packing-services")) {
    return ["/", "/services/packing-services"];
  }
  if (filename.startsWith("domestic-moving")) {
    return ["/", "/services/domestic-moving"];
  }
  if (filename.startsWith("bike-transportation")) {
    return ["/", "/services/bike-transportation"];
  }
  if (filename.startsWith("car-transportation")) {
    return ["/", "/services/car-transportation"];
  }
  if (filename.startsWith("sharing-loading")) {
    return ["/", "/services/sharing-loading"];
  }
  if (filename === "aboutimage.webp" || filename === "alterimage.webp") {
    return ["/about", "/gallery"];
  }
  if (filename === "shivamlogo.webp" || filename === "favicon.webp") {
    return ["/"];
  }
  return ["/", "/gallery"];
}

export async function GET() {
  const publicDir = path.join(process.cwd(), "public");
  const files = await readdir(publicDir);

  const entries = new Map();

  for (const filename of files) {
    if (!imageExtensions.has(path.extname(filename).toLowerCase())) continue;

    for (const route of pageForImage(filename)) {
      const loc = `${baseUrl}${route}`;
      const list = entries.get(loc) || [];
      list.push(`${baseUrl}/${encodeURIComponent(filename)}`);
      entries.set(loc, list);
    }
  }

  for (const area of areas) {
    const slug = areaSlug(area);
    for (const service of ["house-shifting", "office-relocation", "packing-services", "domestic-moving", "bike-transportation", "car-transportation"]) {
      const route = `/${service}/${slug}`;
      const loc = `${baseUrl}${route}`;
      const imageName = `${service}-1.webp`;
      entries.set(loc, [`${baseUrl}/${imageName}`]);
    }
  }

  let galleryImages = [];
  if (process.env.MEDIA_API_URL) {
    galleryImages = await getGalleryImages();
  }

  if (galleryImages.length > 0) {
    entries.set(`${baseUrl}/gallery`, [
      ...(entries.get(`${baseUrl}/gallery`) || []),
      ...galleryImages.map((image) => image.url),
    ]);
  }

  const urlXml = Array.from(entries.entries())
    .map(([loc, images]) => {
      const imageXml = images
        .map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`)
        .join("");
      return `<url><loc>${escapeXml(loc)}</loc>${imageXml}</url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urlXml}</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
