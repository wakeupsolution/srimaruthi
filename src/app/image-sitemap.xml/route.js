import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://srimaruthitrades.com";

const IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif",
  ".svg",
];

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };

    return entities[character];
  });
}

function getPublicImages(directory, publicDirectory) {
  if (!fs.existsSync(directory)) return [];

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  let images = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      images = images.concat(
        getPublicImages(fullPath, publicDirectory)
      );
    } else {
      const extension = path.extname(entry.name).toLowerCase();

      if (IMAGE_EXTENSIONS.includes(extension)) {
        const relativePath = path
          .relative(publicDirectory, fullPath)
          .split(path.sep)
          .map(encodeURIComponent)
          .join("/");

        images.push(`${SITE_URL}/${relativePath}`);
      }
    }
  }

  return images;
}

export async function GET() {
  const publicDirectory = path.join(process.cwd(), "public");

  const images = getPublicImages(
    publicDirectory,
    publicDirectory
  );

  const imageEntries = images
    .map((image) => {
      return `
        <url>
          <loc>${SITE_URL}/</loc>
          <image:image>
            <image:loc>${escapeXml(image)}</image:loc>
          </image:image>
        </url>
      `;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${imageEntries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}