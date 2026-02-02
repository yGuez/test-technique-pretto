import { fetchWpPosts } from "@/lib/wordpress";

export const revalidate = 3600;
export async function GET() {
  const posts = await fetchWpPosts(); // mis en cache par next.js
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${siteUrl}</loc>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
      </url>
      <url>
        <loc>${siteUrl}/actualites</loc>
        <changefreq>daily</changefreq>
        <priority>0.8</priority>
      </url>
      ${posts
        .map(
          (post) => `
        <url>
          <loc>${siteUrl}/actualites/${post.slug}</loc>
          <lastmod>${new Date(post.modified).toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.7</priority>
        </url>
      `,
        )
        .join("")}
    </urlset>
  `;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
