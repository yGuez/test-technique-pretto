import { WpPost } from "./types";

const WP_GRAPHQL_URL = process.env.WP_GRAPHQL_URL!;

export async function fetchWpPosts(limit = 1000): Promise<WpPost[]> {
  try {
    const query = `
      query GetPosts($first: Int) {
        posts(first: $first) {
          nodes {
            id
            slug
            title {
              rendered
            }
            content {
              rendered
            }
            excerpt {
              rendered
            }
            date
            modified
            categories {
              nodes {
                name
                slug
              }
            }
            seo {
              title
              metaDesc
              canonical
              opengraphImage {
                sourceUrl
              }
              opengraphType
              opengraphModifiedTime
            }
          }
        }
      }
    `;

    const res = await fetch(WP_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { first: limit } }),
      next: { revalidate: 3600 }, // ISR: revalidation toutes les heures
    });

    if (!res.ok) throw new Error("Failed to fetch WordPress posts");

    const { data } = await res.json();
    return data.posts.nodes;
  } catch (error) {
    console.error("WordPress API error:", error);
    const fallback = await import("@/data/fallback-posts.json");
    return fallback.default as WpPost[];
  }
}

export async function fetchWpPost(slug: string): Promise<WpPost | null> {
  try {
    const query = `
      query GetPost($slug: ID!) {
        post(id: $slug, idType: SLUG) {
          id
          slug
          title {
            rendered
          }
          content {
            rendered
          }
          excerpt {
            rendered
          }
          date
          modified
          categories {
            nodes {
              name
              slug
            }
          }
          seo {
            title
            metaDesc
            canonical
            opengraphImage {
              sourceUrl
            }
            opengraphType
            opengraphModifiedTime
          }
        }
      }
    `;

    const res = await fetch(WP_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { slug } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error("Failed to fetch WordPress post");

    const { data } = await res.json();
    return data.post || null;
  } catch (error) {
    console.error("WordPress API error:", error);
    const fallback = await import("@/data/fallback-posts.json");
    const fallbackPosts = fallback.default as WpPost[];
    return fallbackPosts.find((p) => p.slug === slug) || null;
  }
}
