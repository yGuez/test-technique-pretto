import { fetchWpPosts } from "@/lib/wordpress";

export const revalidate = 3600; // 1 heure // temps à convenir avec l'équipe
export async function GET() {
  const posts = await fetchWpPosts(20);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
      <channel>
        <title>Pretto Blog</title>
        <description>Dernières actualités de Pretto</description>
        <link>${siteUrl}</link>
        <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
        ${posts
          .map(
            (post) => `
          <item>
            <title>${post.title.rendered}</title>
            <description>${post.excerpt.rendered.replace(/<[^>]*>/g, "")}</description>
            <pubDate>${new Date(post.date).toUTCString()}</pubDate>
            <link>${siteUrl}/actualites/${post.slug}</link>
            <guid isPermaLink="true">${siteUrl}/actualites/${post.slug}</guid>
            <category>${post.categories?.nodes[0]?.name || "Actualités"}</category>
          </item>
        `,
          )
          .join("")}
      </channel>
    </rss>
  `;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
